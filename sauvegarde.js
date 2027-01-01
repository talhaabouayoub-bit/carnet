/* Fichier de sauvegarde du voyage, au format commun des applis de voyage. Le contenu vient du coffre ; rien n'est écrit ici. */
const MAX = 200; /* longueur acceptée pour une ligne de liste */
function couper(t) {
  const R = []; while (t.length > MAX) { const i = t.lastIndexOf(' ', MAX - 2), n = i > 60 ? i : MAX - 2; R.push(t.slice(0, n).trim() + ' …'); t = '… ' + t.slice(n).trim(); }
  return [...R, t];
}
/* listes : { avant: lignes, soi: lignes } telles qu'affichées ; fait(id) : case cochée ou non. */
export function composer(D, listes, fait, maintenant) {
  const X = D.export, ligne = (s) => (a) => couper(a.d ? a.t + (/[?!.:]$/.test(a.t) ? ' ' : ' : ') + a.d : a.t).map((t, i) => ({ id: X.prefixe + a.id + (i ? '-' + (i + 1) : ''), t, fait: fait(a.id), s }));
  const liste = [...listes.avant.flatMap(ligne('avant')), ...listes.soi.flatMap(ligne('soi'))];
  const fichiers = X.fichiers.map(({ id, nom, cle }) => { const [tete, b] = D.fichiers[cle].split(','); return { id, nom, type: tete.slice(5, tete.indexOf(';')), b }; });
  return { app: 'mes-voyages', v: 1, sauvegarde: false, voyages: [{ ...X.voyage, maj: maintenant, liste }], fichiers };
}
