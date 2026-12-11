/**
 * The labels an answer IMAGE prints and its CNXML alt does not quote, as the
 * parent read them off the image, by unit id. The keys gate holds a word or
 * label text-in on a unit whose answer is only that image to the label of
 * the species and the kind its closing names (`judgeImageLabel`,
 * tools/verify/verify-source-keys.mjs); the geometry lint lets a field accept
 * the second name a label prints beside its key (`printedSecondNames`,
 * tools/lint/chemistry-ch18b.mjs). Each label lists every name the image
 * prints for it ("nonlinear or bent" is two). An entry nothing reads is
 * stale: the test holds every entry to its module's image-only unit.
 *
 * 20.4's printed 57 (pyridine and the pyridinium ion), read December 11,
 * 2026, from static/media/chemistry/CNX_Chem_20_04_pyridinium_img-626.webp:
 * the alt says "trigonal planar and is labeled s p superscript 2" and never
 * prints the molecular geometry.
 */
export const IMAGE_LABELS = Object.freeze({
  'fs-idm49015296': {
    module: 'm68849',
    image: 'CNX_Chem_20_04_pyridinium_img',
    species: [
      { name: 'pyridine', labels: { 'electron domain geometry': ['trigonal planar'], hybridization: ['sp²'], 'molecular geometry': ['nonlinear', 'bent'] } },
      { name: 'pyridinium ion', labels: { 'electron domain geometry': ['trigonal planar'], hybridization: ['sp²'], 'molecular geometry': ['trigonal planar'] } },
    ],
  },
});

/** The other names an answer image prints beside `name` in one label (lower case). */
export function printedSecondNames(name) {
  const lower = String(name ?? '').trim().toLowerCase();
  const found = new Set();
  for (const entry of Object.values(IMAGE_LABELS)) {
    for (const species of entry.species) {
      for (const names of Object.values(species.labels)) {
        if (names.includes(lower)) for (const other of names) if (other !== lower) found.add(other);
      }
    }
  }
  return found;
}
