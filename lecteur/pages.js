/* Affiche un PDF dans z, page par page. Seules les pages proches de l'écran sont dessinées, pour ménager la mémoire du téléphone. Rend la fonction qui ferme tout. */
import * as J from './pdf.js';
const ici = new URL('./', import.meta.url).href; J.GlobalWorkerOptions.workerSrc = ici + 'pdf-ouvrier.js';
export function afficher(data, z, F, echec, page = 1) {
  let vu, fermee = false; const tache = J.getDocument({ data, wasmUrl: ici, standardFontDataUrl: ici, useWorkerFetch: true, enableXfa: false });
  (async () => {
    const doc = await tache.promise, P = []; for (let n = 1; n <= doc.numPages; n++) { const p = await doc.getPage(n); if (fermee) return; P.push(p); }
    z.innerHTML = P.map((p, i) => `<button class="page" aria-label="Page ${i + 1} sur ${P.length}, agrandir ou réduire"></button>`).join(''); const B = [...z.children];
    const dessiner = async (b, p) => {
      if (b.dessin) return; const t = p.getViewport({ scale: 1 }), c = document.createElement('canvas');
      /* assez fin pour un QR code agrandi, sans dépasser ce qu'un iPhone accepte */
      const k = Math.min(Math.max(2, 2.2 * z.clientWidth * (devicePixelRatio || 1) / t.width), Math.sqrt(8e6 / (t.width * t.height))), vp = p.getViewport({ scale: k });
      c.width = Math.floor(vp.width); c.height = Math.floor(vp.height); const d = b.dessin = p.render({ canvas: c, viewport: vp });
      try { await d.promise; if (b.dessin === d) b.replaceChildren(c); } catch (e) { if (b.dessin === d && !fermee) { console.warn(e); b.textContent = 'Cette page ne peut pas être affichée.'; } }
    };
    const effacer = (b) => { b.dessin?.cancel(); b.dessin = null; const c = b.querySelector('canvas'); if (c) { c.width = c.height = 0; c.remove(); } };
    vu = new IntersectionObserver((L) => { for (const x of L) if (x.isIntersecting) dessiner(x.target, P[B.indexOf(x.target)]); else effacer(x.target); }, { root: F, rootMargin: '60% 0px' });
    B.forEach((b, i) => { const t = P[i].getViewport({ scale: 1 }); b.style.aspectRatio = `${t.width} / ${t.height}`; });
    if (page > 1) { z.style.paddingBottom = '50vh'; B[page - 1]?.scrollIntoView({ block: 'start' }); } /* un même PDF porte les billets des deux personnes */
    B.forEach((b) => { vu.observe(b);
      b.onclick = (e) => { /* l'endroit touché reste au milieu de l'écran ; au clavier, le centre de la page */
        const r = b.getBoundingClientRect(), x = e.detail ? (e.clientX - r.left) / r.width : 0.5, y = e.detail ? (e.clientY - r.top) / r.height : 0.5; z.classList.toggle('zoom');
        const n = b.getBoundingClientRect(); z.scrollLeft += n.left + x * n.width - innerWidth / 2; F.scrollTop += n.top + y * n.height - innerHeight / 2; }; });
  })().catch((e) => { if (!fermee) echec(e); });
  return () => { fermee = true; vu?.disconnect(); tache.destroy().catch(() => {}); };
}
