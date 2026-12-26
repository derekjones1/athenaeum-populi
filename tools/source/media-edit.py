#!/usr/bin/env python3
"""media-edit: apply a manifest entry's `edit` to one source image.

  media-edit.py <source.png> <out.png>      (the edit, as JSON, on stdin)

Called by vendor-media.mjs, which reads the source image out of the pinned
commit, so the same entry always gives the same file. Every coordinate is in
the SOURCE image's pixels; a point in added padding is negative, or past the
source's far edge. The steps run in this order, whatever order they are
written in:

  pad      [top, right, bottom, left]: margin added in the background color
           (`background`, or the color of the source's top left pixel).
  retouch  a list of marks. First everything is taken out, then everything is
           set, in the order written; what a mark sets is always read from the
           untouched source, so two marks can trade places.
    {"fill": [x, y, w, h], "with": …}          take out what is there
    {"fillLine": [x1, y1, x2, y2], "width": n} take out a thin line, each row
                                               (column) closed from both sides
    {"move": [x, y, w, h], "to": [x, y]}       cut out and set down there;
       "by": 1.4   set down larger or smaller (without `to`: about its center,
                   and `shift` [dx, dy] from there)
       "flip": "v" | "h"                       mirrored
       "copy": true                            the original stays
       "ink": true                             only the dark ink is set down
       "grid": {"x": […], "y": […], "size": [w, h]} in place of the
                                               rectangle: the same for each cell
    {"text": "H_2S", "at": [x, baseline], "size": n}   Arial, as the art's;
       `_` lowers and `^` raises the next character or {group}; `color`,
       `bold`, `italic`, `anchor` (left, center, right), `rotate` (degrees),
       `smaller` and `drop` (the lowered character's size and depth, of `size`)
    {"line": [x1, y1, …], "width": n}          a line through the points;
       `color`, `dash` [on, off]
    {"dot": [x, y], "radius": n}               a dot; `color`
    `with` (and a move's `leave`): a color, "rows" or "columns" (each row or
    column blended from its two ends), or "clear" (transparent, black ink
    kept); without it the median color of the rectangle's border.
  trim     [top, right, bottom, left]: pixels cut off the source's edges.
"""
import json
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont

FONTS = '/System/Library/Fonts/Supplemental/Arial%s.ttf'
OVER = 8


def color(value):
    value = value.lstrip('#')
    return tuple(int(value[i:i + 2], 16) for i in (0, 2, 4))


class Canvas:
    def __init__(self, image, pad, background):
        source = np.asarray(image.convert('RGB')).astype(float)
        self.top, right, bottom, self.left = pad
        self.height, self.width = source.shape[:2]
        base = color(background) if background else source[0, 0]
        self.pixels = np.empty((self.height + self.top + bottom, self.width + self.left + right, 3))
        self.pixels[:] = base
        self.pixels[self.top:self.top + self.height, self.left:self.left + self.width] = source
        self.alpha = np.full(self.pixels.shape[:2], 255.0)
        self.source = self.pixels.copy()

    def box(self, rect):
        x, y, w, h = (round(v) for v in rect)
        x, y = x + self.left, y + self.top
        rows, columns = self.pixels.shape[:2]
        if x < 0 or y < 0 or w < 1 or h < 1 or x + w > columns or y + h > rows:
            raise SystemExit(f'media-edit: rectangle {list(rect)} is outside the image and its padding')
        return x, y, w, h

    def fill(self, rect, how):
        x, y, w, h = self.box(rect)
        area = self.pixels[y:y + h, x:x + w]
        if how == 'clear':
            # White paper to nothing, black ink to black at the same strength.
            self.alpha[y:y + h, x:x + w] = 255 - self.source[y:y + h, x:x + w].min(axis=2)
            area[:] = 0
        elif how == 'rows':
            a = self.source[y:y + h, max(x - 1, 0)][:, None]
            b = self.source[y:y + h, min(x + w, self.pixels.shape[1] - 1)][:, None]
            t = ((np.arange(w) + 1) / (w + 1))[None, :, None]
            area[:] = a * (1 - t) + b * t
        elif how == 'columns':
            a = self.source[max(y - 1, 0), x:x + w][None]
            b = self.source[min(y + h, self.pixels.shape[0] - 1), x:x + w][None]
            t = ((np.arange(h) + 1) / (h + 1))[:, None, None]
            area[:] = a * (1 - t) + b * t
        elif how:
            area[:] = color(how)
        else:
            s = self.source[y:y + h, x:x + w]
            ring = np.concatenate([s[0], s[-1], s[:, 0], s[:, -1]])
            area[:] = np.median(ring, axis=0)

    def fill_line(self, line, width):
        x1, y1, x2, y2 = line
        steep = abs(y2 - y1) >= abs(x2 - x1)
        if not steep:
            x1, y1, x2, y2 = y1, x1, y2, x2
        if y1 > y2:
            x1, y1, x2, y2 = x2, y2, x1, y1
        pixels = self.pixels if steep else self.pixels.swapaxes(0, 1)
        source = self.source if steep else self.source.swapaxes(0, 1)
        dx, dy = (self.left, self.top) if steep else (self.top, self.left)
        for y in range(round(y1), round(y2) + 1):
            middle = x1 + (x2 - x1) * (y - y1) / ((y2 - y1) or 1)
            a, b = round(middle - width / 2) + dx, round(middle + width / 2) + dx
            t = ((np.arange(a, b + 1) - a) / (b - a))[:, None]
            pixels[y + dy, a:b + 1] = source[y + dy, a] * (1 - t) + source[y + dy, b] * t

    def blend(self, ink, cover):
        cover = cover[..., None]
        self.pixels = self.pixels * (1 - cover) + np.asarray(ink, float) * cover
        self.alpha = np.maximum(self.alpha, cover[..., 0] * 255)

    def place(self, rect, mark):
        x, y, w, h = self.box(rect)
        piece = Image.fromarray(np.clip(self.source[y:y + h, x:x + w] + 0.5, 0, 255).astype('uint8'))
        by = mark.get('by', 1)
        if by != 1:
            piece = piece.resize((round(w * by), round(h * by)), Image.LANCZOS)
        if mark.get('flip') == 'v':
            piece = piece.transpose(Image.FLIP_TOP_BOTTOM)
        elif mark.get('flip') == 'h':
            piece = piece.transpose(Image.FLIP_LEFT_RIGHT)
        dx, dy = mark.get('shift', [0, 0])
        to = mark.get('to') or [rect[0] + (w - piece.width) / 2 + dx, rect[1] + (h - piece.height) / 2 + dy]
        x, y, w, h = self.box([*to, piece.width, piece.height])
        piece = np.asarray(piece).astype(float)
        if mark.get('ink'):
            paper = np.median(np.concatenate([piece[0], piece[-1], piece[:, 0], piece[:, -1]]), axis=0)
            piece = self.pixels[y:y + h, x:x + w] * np.clip(piece / np.maximum(paper, 1), 0, 1)
        self.pixels[y:y + h, x:x + w] = piece

    def layer(self):
        rows, columns = self.pixels.shape[:2]
        image = Image.new('L', (columns, rows), 0)
        return image, ImageDraw.Draw(image)

    def text(self, mark):
        size, at = mark['size'], mark['at']
        style = ' '.join(name for name in ('bold', 'italic') if mark.get(name)).title()
        path = FONTS % (f' {style}' if style else '')
        runs, text, i = [], mark['text'], 0
        while i < len(text):
            shift = {'_': 1, '^': -1}.get(text[i], 0)
            if shift and i + 1 < len(text):
                end = text.index('}', i) if text[i + 1] == '{' else i + 1
                runs.append((text[i + 1:end + 1].strip('{}'), shift))
                i = end + 1
            else:
                runs.append((text[i], 0))
                i += 1
        fonts = {0: ImageFont.truetype(path, size * OVER)}
        fonts[1] = fonts[-1] = ImageFont.truetype(path, size * OVER * mark.get('smaller', 0.76))
        drop = {0: 0, 1: mark.get('drop', 0.34) * size * OVER, -1: -0.36 * size * OVER}
        # Joined where the height does not change, so kerning is the font's.
        joined = []
        for run, shift in runs:
            if joined and joined[-1][1] == shift:
                joined[-1][0] += run
            else:
                joined.append([run, shift])
        width = sum(fonts[s].getlength(r) for r, s in joined)
        margin = round(size * OVER)
        patch = Image.new('L', (round(width) + 2 * margin, 4 * margin), 0)
        draw, x = ImageDraw.Draw(patch), margin
        for run, shift in joined:
            draw.text((x, 2 * margin + drop[shift]), run, fill=255, font=fonts[shift], anchor='ls')
            x += fonts[shift].getlength(run)
        start = {'left': 0, 'center': width / 2, 'right': width}[mark.get('anchor', 'left')]
        origin = (margin + start, 2 * margin)
        rows, columns = self.pixels.shape[:2]
        turn = np.deg2rad(mark.get('rotate', 0))
        cos, sin = np.cos(turn), np.sin(turn)
        px, py = (at[0] + self.left) * OVER, (at[1] + self.top) * OVER
        # Counterclockwise by `rotate` about the anchor point on the baseline.
        big = patch.transform((columns * OVER, rows * OVER), Image.AFFINE, (
            cos, -sin, origin[0] - cos * px + sin * py,
            sin, cos, origin[1] - sin * px - cos * py), Image.BILINEAR)
        self.blend(color(mark.get('color', '#000000')), np.asarray(big.resize((columns, rows), Image.BOX)) / 255)

    def shapes(self, mark):
        rows, columns = self.pixels.shape[:2]
        big = Image.new('L', (columns * OVER, rows * OVER), 0)
        draw = ImageDraw.Draw(big)
        ox, oy = self.left, self.top
        if 'dot' in mark:
            (x, y), r = mark['dot'], mark['radius']
            draw.ellipse([(x + ox - r) * OVER, (y + oy - r) * OVER, (x + ox + r) * OVER, (y + oy + r) * OVER], fill=255)
        else:
            flat = mark['line']
            points = [(x + ox, y + oy) for x, y in zip(flat[::2], flat[1::2])]
            on, off = mark.get('dash', [None, 0])
            for a, b in zip(points, points[1:]):
                length = np.hypot(b[0] - a[0], b[1] - a[1])
                ux, uy = (b[0] - a[0]) / length, (b[1] - a[1]) / length
                half = mark['width'] / 2
                # A corner of a continuous line is squared off, not notched.
                ends = half if on is None and len(points) > 2 else 0
                s = -ends
                while s < length + ends:
                    e = length + ends if on is None else min(s + on, length)
                    corners = [(a[0] + ux * t - uy * side, a[1] + uy * t + ux * side)
                               for t, side in ((s, half), (e, half), (e, -half), (s, -half))]
                    draw.polygon([(cx * OVER, cy * OVER) for cx, cy in corners], fill=255)
                    s = e + off
                    if on is None:
                        break
        self.blend(color(mark.get('color', '#000000')), np.asarray(big.resize((columns, rows), Image.BOX)) / 255)


def cells(mark):
    if 'grid' in mark:
        grid = mark['grid']
        return [[x, y, *grid['size']] for y in grid['y'] for x in grid['x']]
    return [mark['move']]


def apply(image, edit):
    canvas = Canvas(image, edit.get('pad', [0, 0, 0, 0]), edit.get('background'))
    marks = edit.get('retouch', [])
    for mark in marks:
        if 'fill' in mark:
            canvas.fill(mark['fill'], mark.get('with'))
        elif 'fillLine' in mark:
            canvas.fill_line(mark['fillLine'], mark['width'])
        elif ('move' in mark or 'grid' in mark) and not mark.get('copy'):
            for rect in cells(mark):
                canvas.fill(rect, mark.get('leave'))
    for mark in marks:
        if 'move' in mark or 'grid' in mark:
            for rect in cells(mark):
                canvas.place(rect, mark)
        elif 'text' in mark:
            canvas.text(mark)
        elif 'line' in mark or 'dot' in mark:
            canvas.shapes(mark)
    pixels = np.clip(canvas.pixels + 0.5, 0, 255).astype('uint8')
    if canvas.alpha.min() < 255:
        pixels = np.dstack([pixels, np.clip(canvas.alpha + 0.5, 0, 255).astype('uint8')])
    out = Image.fromarray(pixels)
    top, right, bottom, left = edit.get('trim', [0, 0, 0, 0])
    return out.crop((left, top, out.width - right, out.height - bottom)) if any((top, right, bottom, left)) else out


if __name__ == '__main__':
    with Image.open(sys.argv[1]) as opened:
        apply(opened, json.load(sys.stdin)).save(sys.argv[2])
