export const MIN = 60000, H = 60 * MIN, J = 24 * H;
/* Prochaine étape : la première dont l'heure n'est pas passée. */
export function situer(etapes, now) {
  const i = etapes.findIndex((e) => Date.parse(e.t) > now);
  return { i, avant: i === 0, fini: i === -1, suivante: i < 0 ? null : etapes[i], actuelle: i > 0 ? etapes[i - 1] : i < 0 ? etapes.at(-1) : null };
}
export function reste(ms) {
  if (ms <= 0) return { n: '0', u: 'min' };
  if (ms >= 2 * J) return { n: String(Math.floor(ms / J)), u: 'jours' };
  const m = Math.ceil(ms / MIN);
  if (m < 60) return { n: String(m), u: 'min' };
  return { n: `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`, u: '' };
}
