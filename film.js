/* Le film du trajet : petites scènes, fonctions pures du temps t (secondes), en unités de la carte. Les textes viennent du contenu chiffré. */
function creer(X) {
  const b = (x, a = 0, c = 1) => Math.max(a, Math.min(c, x)), e = (x) => { x = b(x); return x * x * (3 - 2 * x); }, k = (t, a, d) => b((t - a) / d);
  const rebond = (x) => { x = b(x); return x === 0 ? 0 : x === 1 ? 1 : 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2); };
  const G = (tr, d, o = 1) => o <= 0 ? '' : `<g transform="${tr}"${o < 1 ? ` opacity="${o}"` : ''}>${d}</g>`;
  const L = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, P = (d, c) => `<path d="${d}" fill="${c}"/>`, C = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`, E = (x, y, a, r, c, o = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${r}" fill="${c}" opacity="${o}"/>`;
  const PEAU = '#d8a57a', PEAU2 = '#c48f64', BLANC = '#fffef9', PLI = '#d9d2bf', TRAIT = 1.3;
  const LUI = [{ t: '#141414', veste: '#1f5f8b', col: '#174a6d', echarpe: '#d9a94a', bonnet: '#c26e4c' }, { t: '#141414', veste: '#8a3f35', col: '#6d2f27', echarpe: '#4d9a7a', bonnet: '#1f5f5b' }, { t: '#141414', veste: '#5f6b65', col: '#26302c', echarpe: '#d9a94a', bonnet: '#d9a94a' }];
  const J = (n, a, z) => [n * Math.sin(a), n * Math.cos(a), n * Math.sin(a) + n * Math.sin(a - z), n * Math.cos(a) + n * Math.cos(a - z)];
  function homme(i, o = {}) {
    const c = LUI[i], ih = o.tenue === 'blanc', v = o.veste || 0, W = TRAIT, A = o.assis ? 12 : 0, m = o.main || 0;
    let bras = { bas: [[-5, -24, -6.6, -17], [5, -24, 6.6, -17]], leve: [[-11.5, -22.5, -7, -30.6], [11.5, -22.5, 7, -30.6]], froid: [[-6.4, -24, 3.4, -25.6], [6.4, -24, -3.4, -21.6]], salut: [[-5, -24, -6.6, -17], [8, -33, 10.5 + m, -43]], joie: [[-7, -34, -9.5 - m, -44], [7, -34, 9.5 + m, -44]], mange: [[-5, -24, -6.6, -17], [7.5, -25 + m, 4 + (o.loin || 0) * 7, -36 + (o.loin || 0) * 15]], tend: [[5, -28, 12, -29 + m], [5.5, -25, 12.5, -25 - m]], check: [[-5, -24, -6.6, -17], [8 - (o.recul || 0) * .3, -28 + m * .45, 15 - (o.recul || 0), -28 + m]], freine: [[-7, -33, -13, -36], [7, -33, 12, -37]], porte: [[-5, -24, -6.6, -17], [6, -33, 5, -44]], charge: [[4, -24, 9.6, -20], [5, -22.4, 10.6, -19]] }[o.bras || 'bas'];
    let jb = [[-2.6, -8, -4.2, 0], [2.6, -8, 4.2, 0]];
    if (o.pas) { const s = Math.sin(o.pas * 13); jb = [s, -s].map((x) => { const [a, b1, d, f] = J(8, x * .95, .35 + Math.max(0, -x) * 1.2); return [a, -16 + b1, d, -16 + f]; }); if (!o.bras) bras = [-s, s].map((x) => { const [a, b1, d, f] = J(6.6, x * 1.05, -1.2); return [a, -29 + b1, d, -29 + f]; }); }
    if (o.bras === 'joie' && o.saut) jb = [[-5, -10, -9, -4], [5, -10, 9, -4]];
    if (o.bras === 'freine') jb = [[4, -9, 9, 0], [6, -11, 13, -1]];
    if (o.assis) jb = [[8, -22, 13, -13], [7, -19, 16, -13]];
    const seg = (x0, y0, [a, b1, d, f], k1, w) => L(`M${x0} ${y0}L${a} ${b1}L${d} ${f}`, k1, w), HB = -30;
    let s = o.sansOmbre ? '' : E(0, .8, 9, 1.8, '#1b3a30', .18);
    let q = jb.map((j) => seg(0, -16, j, c.t, W)).join('') + L(`M0 -33V-16`, c.t, W);
    if (ih) q += P('M-6.6 -20H6.6L8.6 -4.6Q0 -2.6 -8.6 -4.6Z', BLANC) + L('M-6.6 -20L-8.6 -4.6Q0 -2.6 8.6 -4.6L6.6 -20M-2 -18L-3 -4M3 -18L4 -4', '#cbbf9f', .8);
    const devant = ['leve', 'froid', 'mange'].includes(o.bras), dB = bras.map((b1) => seg(0, HB, b1, c.t, W)).join('');
    if (!devant || !ih) q += v > .5 ? '' : dB;
    if (ih) { q += P('M-2.6 -33.6Q-8.6 -33 -9.4 -27.6L-8.4 -15.6Q0 -13.4 8.4 -15.6L9.4 -27.6Q8.6 -33 2.6 -33.6Q0 -31 -2.6 -33.6Z', BLANC) + L('M-2.6 -33.6Q-8.6 -33 -9.4 -27.6L-8.4 -15.6Q0 -13.4 8.4 -15.6L9.4 -27.6Q8.6 -33 2.6 -33.6M8 -30.6Q1 -24 -8.8 -20.6M9 -26Q3 -20 -5 -15.4', '#cbbf9f', .8); if (devant) q += bras.map(([a, b1, d, f]) => L(`M${a} ${b1}L${d} ${f}`, c.t, W) + (o.bras === 'leve' ? C(d, f, 1.4, c.t) : '')).join(''); }
    if (v > 0) q += G(`translate(0 ${-14 * (1 - v)}) translate(0 -24) scale(${.7 + .3 * v}) translate(0 24)`, P('M-3.4 -34.4Q-8.8 -33.6 -9.2 -28L-8.6 -12.6Q0 -11 8.6 -12.6L9.2 -28Q8.8 -33.6 3.4 -34.4Z', c.veste) + L('M0 -32V-12M-8.4 -24.6H-1.4M1.4 -24.6H8.4M-8.2 -18.6H-1.4M1.4 -18.6H8.2', c.col, .9), b(v * 2));
    if (v > .5) q += bras.map(([a, b1, d, f], j) => L(`M${j ? 6 : -6} -30.4L${a + (j ? 2 : -2)} ${b1}L${d} ${f}`, c.veste, 3.8) + C(d, f, 1.6, c.t)).join('');
    q += `<circle cx="0" cy="-40.4" r="7" fill="#fffaf0" stroke="${c.t}" stroke-width="${W}"/>`;
    const e1 = o.echarpe || 0, w = Math.sin((o.vent || 0) * 7 + i) * 2.4;
    if (e1 > 0) q += G(`translate(0 ${-9 * (1 - e1)}) scale(${.6 + .4 * e1} 1)`, P('M-6.6 -35.6Q0 -32 6.6 -35.6L7.4 -30.8Q0 -27 -7.4 -30.8Z', c.echarpe) + P(`M3 -31L7.4 -32Q${13 + w} ${-29 + w * .5} ${16 + w} ${-23 - w}L${11.5 + w} ${-20.4 - w}Q${9 + w * .6} -25 3 -27.4Z`, c.echarpe) + L('M-4.6 -33.2v3.2M-1 -32.4v3.2M2.8 -32.6v3', '#ffffff', .8), b(e1 * 2));
    const n = o.bonnet || 0;
    if (n > 0) q += G(`translate(0 ${-12 * (1 - n)})`, P('M-8.4 -42.6C-8.4 -51.4 -3.6 -52.6 0 -52.6C3.6 -52.6 8.4 -51.4 8.4 -42.6Z', c.bonnet) + `<rect x="-9" y="-45" width="18" height="4" rx="2" fill="${c.echarpe}"/>` + C(0, -53.6, 2.4, c.echarpe), b(n * 2));
    return s + G(`translate(0 ${A})`, q);
  }
  function drape(i, q) {
    if (q <= 0) return homme(i); if (q >= 1) return homme(i, { tenue: 'blanc' });
    const m = e(q / .34), f = 1 - e((q - .66) / .34), h = 37 * m, ph = q * 26, l = 12.4 + Math.sin(ph) * .9;
    let s = homme(i, { tenue: q < .5 ? 'ville' : 'blanc' });
    s += `<g opacity="${f}">` + P(`M${-l} 0Q0 3 ${l} 0L${l * .92} ${-h * .8}Q${l * .8} ${-h} 0 ${-h}Q${-l * .8} ${-h} ${-l * .92} ${-h * .8}Z`, BLANC) + [0, 1, 2, 3].map((a) => { const y = -h * ((a + (ph / 6.28) % 1) / 4), d = Math.sin(ph + a * 1.7) * 4; return L(`M${-l} ${y}Q${d} ${y + 5} ${l} ${y - 3}`, PLI, 1); }).join('') + '</g>';
    if (q > .2 && q < .72) { const y = -h * .55, x = Math.cos(ph) * 17; s += L(`M${-x * .7} ${y + 5}Q0 ${y + 9} ${x} ${y - 2}`, BLANC, 4.6) + L(`M${-x * .7} ${y + 5}Q0 ${y + 9} ${x} ${y - 2}`, PLI, .7); }
    for (let a = 0; a < 6; a++) { const z = k(q, .45 + a * .05, .4); if (z > 0 && z < 1) { const r = 15 + z * 9, an = a * 1.05 + .4; s += G(`translate(${Math.cos(an) * r} ${-24 + Math.sin(an) * r}) scale(${Math.sin(z * 3.14)})`, P('M0 -4L1 -1L4 0L1 1L0 4L-1 1L-4 0L-1 -1Z', '#d9a94a')); } }
    return s;
  }
  /* Le retour à contrecœur : dos rond et bras ballants, puis à plat ventre, puis assis. Tourné vers la droite. */
  const tete = (i, x, y, a = 0) => G(`translate(${x} ${y}) rotate(${a})`, `<circle r="7" fill="#fffaf0" stroke="${LUI[i].t}" stroke-width="${TRAIT}"/>` + P('M-8.4 -2.2C-8.4 -11 -3.6 -12.2 0 -12.2C3.6 -12.2 8.4 -11 8.4 -2.2Z', LUI[i].bonnet) + `<rect x="-9" y="-4.6" width="18" height="4" rx="2" fill="${LUI[i].echarpe}"/>` + C(0, -13.2, 2.4, LUI[i].echarpe));
  function abattu(i, t, marche, tombe) {
    const c = LUI[i], s = marche ? Math.sin(t * 6) : .25, bal = Math.sin(t * 3) * 4;
    const jambes = [s, -s].map((x) => { const [a, b1, d, f] = J(8, x * .6, .25 + Math.max(0, -x) * .7); return L(`M0 -16L${a} ${-16 + b1}L${d} ${-16 + f}`, c.t, TRAIT); }).join('');
    const bras = [0, 1].map((j) => { const z = bal * (j ? 1 : -.8); return L(`M${8 + j} -27L${9 + j * 2 + z * .5} -17L${10 + j * 2 + z} -6`, c.t, TRAIT); });
    return (tombe ? '' : E(3, .8, 11, 1.8, '#1b3a30', .18)) + G(`rotate(${Math.sin(t * 3) * 5})`, jambes + bras[0] + L('M0 -17Q-4 -27 7 -28.5', c.veste, 8) + L('M8 -29L12 -29', c.echarpe, 5) + bras[1] + tete(i, 16, -27 + Math.sin(t * 6) * .8, 38));
  }
  /* À plat ventre, le nez par terre, tête à gauche ; pied : petit sursaut. Puis assis, tête basse, les bras autour des genoux. */
  const surLeNez = (i, pied) => { const c = LUI[i]; return E(-2, .8, 27, 1.8, '#1b3a30', .18) + L('M-8 -4L-17 -1L-31 -.6', c.t, TRAIT) + L(`M8 -5L16 -2L25 -1M8 -5L16 ${-3 - pied * 3}L${24 - pied * 4} ${-1.4 - pied * 9}`, c.t, TRAIT) + L('M-9 -4.6Q0 -8 8 -5.4', c.veste, 8) + L('M-13 -5L-11 -5', c.echarpe, 5) + tete(i, -20, -7, -100) + L('M-6 -5L-1 -1L6 -.6', c.t, TRAIT); };
  const assisTriste = (i, t, l = 1) => { const c = LUI[i], z = Math.sin(t * 2.2), g = 3 + 10 * l; return E(-5, .8, 16, 1.8, '#1b3a30', .18) + L(`M0 -3L-9 ${-g}L${-20 + 6 * l} -.4M1 -3L-6 ${1 - g}L${-16 + 6 * l} -.4`, c.t, TRAIT) + G(`translate(0 -4) rotate(${-62 * (1 - l)}) translate(0 4)`, L(`M1 -5Q6 -14 -1 ${-20 - z * .5}`, c.veste, 8) + L(`M-3 ${-22 - z * .5}L-6 ${-22 - z * .5}`, c.echarpe, 5) + tete(i, -11, -23 + z * .7, -38 + z * 2) + L(`M-1 ${-18 - z * .4}L-5 -9L-14 -8`, c.t, TRAIT)); };
  const casquette = P('M-7.4 -42C-7.4 -49.6 -3 -50 0 -50C3 -50 7.4 -49.6 7.4 -42Z', '#1f8a5b') + L('M5 -42.2H13', '#14604a', 2);
  const VC = ['#14604a', '#d9a94a', '#c26e4c'], valise = (i) => [0, 1, 2].map(() => '').join('') + L('M-2.6 -16.4V-20.4H2.6V-16.4', '#5f6b65', 1.3) + `<rect x="-6" y="-16.6" width="12" height="15" rx="2.4" fill="${VC[i]}"/>` + L('M-2.6 -14V-4M2.6 -14V-4', '#ffffff66', 1.1) + C(-3.6, -1, 1.2, '#26302c') + C(3.6, -1, 1.2, '#26302c');
  function valises(t, [px, py], lieux, y, retour = 0) {
    return lieux.map((x, i) => { const q = k(t, i * .34, .72); if (q <= 0) return ''; const u = t - i * .34 - .72, r = e(retour);
      let X = px + (x - px) * q, Y = py + (y - py) * q - 88 * q * (1 - q), a = (1 - q) * -400, sx = 1, sy = 1;
      if (u > 0) { const h = u < .26 ? 8 * Math.sin(u / .26 * 3.14) : u < .42 ? 3 * Math.sin((u - .26) / .16 * 3.14) : 0, z = Math.exp(-u * 9) * Math.cos(u * 30) * .22; Y = y - h; a = 0; sx = 1 + z; sy = 1 - z; }
      X += (px - X) * r; Y += (py - Y) * r - 40 * r * (1 - r);
      const p = u > 0 && u < .4 ? [-1, 1].map((d) => E(x + d * (5 + u * 18), y - 1 - u * 5, 2.4 + u * 5, 1.6 + u * 3, '#fff8e6', (1 - u / .4) * .8)).join('') : '';
      return p + (u > 0 && !r ? E(x, y + .6, 7, 1.4, '#1b3a30', .18) : '') + G(`translate(${X} ${Y}) scale(${(.45 + .55 * b(q * 3)) * (1 - .7 * r)}) translate(0 -8) rotate(${a}) translate(0 8) scale(${sx} ${sy})`, valise(i), 1 - k(r, .8, .2)); }).join('');
  }
  const quai = (x, y, w, o) => G(`translate(${x} ${y})`, `<rect x="${-w / 2}" y="0" width="${w}" height="5" rx="2" fill="#c3ae86"/><rect x="${-w / 2}" y="0" width="${w}" height="2" rx="1" fill="#f4ead4"/>`, o);
  const venir = (px, py, x, y, q, r, dessin) => { const z = q * (1 - r), ch = 1 - z; if (z <= .02) return ''; return G(`translate(${px + (x - px) * z} ${py + (y - py) * z - 12 * z * ch}) scale(${.35 + .65 * b(z * 1.6)})`, dessin, b(z * 4)); };
  const saute = (t, d, n = 3) => [...Array(n).keys()].reduce((s, i) => { const u = t - d - i * .34; return s + (u > 0 && u < .22 ? Math.sin(u / .22 * 3.14) : 0); }, 0);
  const bulle = (x, y, txt, o = 1, w = 9 + txt.length * 5) => G(`translate(${x} ${y})`, `<rect x="${-w / 2}" y="-9" width="${w}" height="13" rx="6.5" fill="#fffaf0" stroke="#0b3b2e" stroke-width="1.1"/><path d="M-3 3.4L0 8L3 3.4Z" fill="#fffaf0"/><text y="1" text-anchor="middle" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-weight="800" font-size="7.6" fill="#0b3b2e">${txt}</text>`, o);
  const pop = (t, a, d) => { const x = Math.min(k(t, a, .22), 1 - k(t, a + d, .18)); return x <= 0 ? 0 : rebond(x); };
  const crie = (x, y, txt, s) => s <= 0 ? '' : G(`translate(${x} ${y}) scale(${s})`, bulle(0, 0, txt));
  const poussiere = (x, y, u) => u > 0 && u < 1 ? [0, 1, 2].map((i) => E(x + i * 6 * u, y - 1 - i * 2 * u, 2 + u * 4, 1.5 + u * 3, '#fff8e6', (1 - u) * .85)).join('') : '';
  const flip = (x, y, d, s = 1) => G(`translate(${x} ${y}) scale(${s} 1)`, d);
  const tirer = (i, sens) => G(`translate(${-sens * 13} 0) rotate(${-sens * 16})`, valise(i));
  const chameau = (t, marche) => { const s = marche ? Math.sin(t * 7) * 4 : 0, B = '#b98a52', N = '#8f6536', h = Math.sin(t * (marche ? 7 : 2)) * 1; return E(0, 1, 24, 3, '#1b3a30', .18) + [[-13, s], [-8, -s], [10, -s], [15, s]].map(([x, d], i) => L(`M${x} -20L${x + d * .5} -10L${x + d} 0`, i % 2 ? N : B, 3.6)).join('') + P('M-20 -22C-20 -32 -12 -33 -7 -34C-4 -46 6 -46 9 -34C15 -33 19 -30 19 -23C19 -15 -20 -15 -20 -22Z', B) + L('M-20 -26q-5 5 -3 11', N, 1.8) + L(`M17 -26Q27 -22 ${27 + h} -42`, B, 6) + E(31 + h, -44, 7.4, 4.4, B) + P(`M${25 + h} -47l-1 -5 4 3Z`, N) + C(31 + h, -46, 1, '#26302c') + L(`M${33 + h} -42.4q2.4 ${1.4 + Math.sin(t * 12) * .8} 4.6 0`, N, 1.1) + P('M-7 -35Q1 -30 10 -35L12 -24Q1 -20 -9 -24Z', '#a33f33') + L('M-8 -27Q1 -23 11 -27', '#d9a94a', 1.4); };
  const nuitSur = (x, y, o) => o <= 0 ? '' : `<rect x="${x - 400}" y="${y - 700}" width="800" height="1400" fill="#0a1d3a" opacity="${.62 * o}"/>`;
  const tut = (t, a) => t > a && t < a + .5 ? Math.abs(Math.sin((t - a) * 25)) : 0;
  return { homme, saute, tut,
    s1: { d: 6, cam: [222, 428, 2], legende: (t) => t < 2.3 ? X.s1[0] : t < 4.4 ? X.s1[1] : X.s1[2], secoue: (t) => tut(t, 2.7) + tut(t, 3.7),
      f(t) { const y = 482, bx = 206, by = 402; let s = '';
        const xa = 330 - 112 * e(k(t, .2, 1.7)), ra = e(k(t, 2, .5)); s += venir(bx, by, xa, y, 1, ra, flip(0, 0, tirer(1, 1) + homme(0, { pas: t }), -1));
        const oubli = t < 3.35; if (oubli) s += G(`translate(296 ${y}) rotate(${t > 1 && t < 2 ? Math.sin(t * 20) * 3 : 0})`, valise(2));
        let x, sens = -1, o = { pas: t }, avec = false;
        if (t < 2) x = 350 - 112 * e(k(t, .35, 1.65)); else if (t < 2.65) { x = 238 - 7 * e(k(t, 2, .3)); o = { bras: 'freine' }; } else if (t < 3.35) { x = 231 + 54 * e(k(t, 2.65, .7)); sens = 1; } else { x = 285 - 60 * e(k(t, 3.35, .9)); avec = true; }
        s += poussiere(x - 8, y, k(t, 2, .6)) + venir(bx, by, x, y, 1, e(k(t, 4.4, .5)), flip(0, 0, (avec ? tirer(2, 1) : '') + homme(1, o), sens));
        s += crie(x, y - 58, '!', pop(t, 2.05, .45)) + crie(196, 366, 'TUT TUT', Math.max(pop(t, 2.7, .5), pop(t, 3.7, .5))); return s; } },
    s2: { d: 5.2, cam: [240, 292, 2], legende: (t) => t < 2.1 ? X.s2[0] : X.s2[1],
      f(t) { const y = 322, o = Math.min(e(k(t, 0, .4)), 1 - e(k(t, 4.7, .4))), v = 40, fin = 268, av = [318, 266]; let s = G('', [168, 214, 260].map((x) => L(`M${x} ${y + 4}V${y + 14}`, '#7c8a84', 2.6)).join('') + `<rect x="152" y="${y}" width="122" height="7" rx="3.5" fill="#26302c"/>` + [...Array(12).keys()].map((i) => { const x = 156 + ((i * 10.2 + v * t) % 114); return L(`M${x} ${y + 1.6}v3.6`, '#6f7f78', 1.2); }).join('') + C(156, y + 3.5, 2, '#a8b5ae') + C(270, y + 3.5, 2, '#a8b5ae'), o);
        const place = (dep, dessin, tourne) => { const x = 158 + v * (t - dep); if (t < dep) return ''; if (x < fin) return G(`translate(${x} ${y})`, dessin, k(t, dep, .2)); const q = b((x - fin) / 26); return q >= 1 ? '' : G(`translate(${fin + (av[0] - fin) * q} ${y + (av[1] - y) * q - 70 * q * (1 - q)}) scale(${1 - .65 * q}) translate(0 -8) rotate(${tourne * q}) translate(0 8)`, dessin); };
        s += place(-.9, valise(0), 360) + place(-.35, valise(1), 360) + place(.2, valise(2), 360);
        const xb = 158 + v * (t - 1.05); s += place(1.05, homme(1, { assis: 1, bras: t > 2.2 ? 'joie' : 'salut', main: Math.sin(t * 16) * 2, sansOmbre: 1 }), -360);
        const xa = Math.min(xb - 27, 252), r = e(k(t, 4.25, .45)); if (t > 1.7) s += venir(av[0], av[1], 128 + (xa - 128) * e(k(t, 1.7, .7)), y + 16, 1, r, homme(0, { pas: t, bras: 'tend', main: Math.sin(t * 20) * 2 }));
        return s + crie(xa + 2, y - 42, 'HÉ !', pop(t, 2.2, .6)) + crie(Math.min(xb, 262), y - 52, 'YOUHOU', pop(t, 3, .6)); } },
    s3: { d: 5.4, cam: [138, 1296, 2], legende: (t) => t < 3.3 ? X.s3[0] : X.s3[1],
      f(t) { const o = Math.min(e(k(t, 0, .7)), 1 - e(k(t, 4.8, .5))), R = 43, cx = 186, cy = 1262, z = rebond(k(t, .6, .4)) * (1 - e(k(t, 4.8, .35))), dr = t > 3.3 && t < 4.6; let s = nuitSur(138, 1296, o);
        for (let i = 0; i < 26; i++) s += C(44 + (Math.abs(Math.sin(i * 12.99) * 4375.5) % 1) * 190, 1136 + (Math.abs(Math.sin(i * 78.2) * 4375.5) % 1) * 100, .6 + (i % 3) * .35, '#fff3cf').replace('/>', ` opacity="${o * (.55 + .45 * Math.sin(t * 4 + i))}"/>`);
        s += G(`translate(84 ${1226 - 14 * e(k(t, 0, 1.2))})`, P('M6 9A11 11 0 1 1 -3 -11A9 9 0 0 0 6 9Z', '#fff3cf'), o);
        if (z <= 0) return s;
        const lit = (i, x, y) => { const h = Math.sin(t * 3.4 + i * 2), up = dr ? e(k(t, 3.35, .18)) : 0, Y = y - 9 - up * 13 - (dr ? Math.abs(Math.sin((t - 3.5) * 9)) * 3 : 0); const corps = dr ? G(`translate(${x + (i ? 11 : -11)} ${Y + (i ? 12 : 21)}) scale(.62)`, homme(i, { bras: 'joie', saut: 1, main: Math.sin(t * 30), sansOmbre: 1 })) : L(`M${x - 9} ${y - 7}H${x + 17}`, LUI[i].t, .9) + `<circle cx="${x - 14}" cy="${y - 8.4}" r="6" fill="#fffaf0" stroke="${LUI[i].t}" stroke-width=".9"/>`;
          const drap = dr ? 0 : 4 + h * (i ? 4.4 : 1.6); return `<rect x="${x - 24}" y="${y - 3}" width="46" height="5" rx="1.6" fill="#8d5a37"/>` + L(`M${x - 23} ${y - 12}V${y + 5}M${x + 21} ${y - 7}V${y + 5}`, '#8d5a37', 2.4) + `<rect x="${x - 21}" y="${y - 7}" width="12" height="5" rx="2.4" fill="#fffaf0"/>` + corps + P(`M${x - 7} ${y - 2}V${y - 9}Q${x + 6} ${y - 10 - drap} ${x + 20} ${y - 9}V${y - 2}Z`, i ? '#c26e4c' : '#2f8f86'); };
        let d = `<rect x="-60" y="-60" width="120" height="120" fill="#f3dfb3"/><rect x="-60" y="26" width="120" height="40" fill="#c9a36b"/>` + lit(0, 1, 2) + lit(1, 1, 29);
        const ry = dr ? Math.sin(t * 60) * 1.6 : 0; d += G(`translate(${31 + ry} -12)`, C(0, 0, 6, '#c26e4c') + C(0, 0, 4.4, '#fffaf0') + L('M0 0V-3M0 0L2.2 1', '#26302c', 1) + C(-4, -5.6, 2.2, '#d9a94a') + C(4, -5.6, 2.2, '#d9a94a') + L('M-3.4 5.4l-1.6 2M3.4 5.4l1.6 2', '#26302c', 1.2));
        if (!dr) d += [0, 1, 2].map((i) => { const u = (t * .55 + i / 3) % 1; return `<text x="${-18 + u * 16 + Math.sin(u * 9) * 2}" y="${10 - u * 34}" font-family="Georgia" font-weight="700" font-size="${6 + u * 8}" fill="#0b3b2e" opacity="${Math.sin(u * 3.14)}">Z</text>`; }).join('');
        s += G(`translate(${cx} ${cy}) scale(${z})`, `<clipPath id="lune-${Math.round(t * 1000)}"><circle r="${R}"/></clipPath>` + C(-34, 42, 3.6, '#fffaf0') + C(-42, 50, 2.2, '#fffaf0') + `<g clip-path="url(#lune-${Math.round(t * 1000)})">${d}</g><circle r="${R}" fill="none" stroke="#d9a94a" stroke-width="2.6"/>`);
        return s + crie(cx + 26, cy - 34, 'DRING !', pop(t, 3.3, 1)); } },
    s4: { saut: 1, d: 11.4, cam: [284, 1094, 2.05], legende: (t) => t < 3.3 ? X.s4[0] : t < 6.3 ? X.s4[1] : X.s4[2],
      f(t) { const r = e(k(t, 10.2, .6)), P0 = [254, 1053], y = 1124, X = [290, 326], soir = Math.min(e(k(t, 3.1, .5)), 1 - e(k(t, 6, .5))); let s = soir > 0 ? `<rect x="-100" y="800" width="700" height="700" fill="#e07b39" opacity="${.24 * soir}"/>` : '';
        s += quai(285, y, 116, Math.min(e(k(t, 0, .4)), 1 - e(k(t, 10.8, .4)))) + valises(t - .6, P0, [236, 250, 264], y, r);
        const as = soir > .5; if (soir > 0) s += G(`translate(308 ${y})`, P('M-15 0L-11 -4H11L15 0Z', '#c26e4c') + L('M-12 -1.4H12', '#f3ddb0', .9) + E(-2, -4, 6, 1.8, '#fffaf0') + [[-5, -5], [-2, -5.4], [1, -5], [-3.4, -6.6], [-.6, -6.8]].map(([a, d]) => E(a, d, 1.7, 1.2, '#6b3f22')).join('') + `<rect x="6.4" y="-9.4" width="4" height="6" rx=".8" fill="#bfe3ea"/>`, soir);
        return s + [0, 1].map((i) => { const q = e(k(t, 2.1 + i * .3, .8)), h = k(t, 6.7 + i * .4, 2.3), bouche = (Math.sin(t * 4.4 + i * 1.7) + 1) / 2; return venir(...P0, X[i], y, q, r, flip(0, 0, q < 1 || r > 0 ? homme(i, { pas: t, tenue: r > 0 ? 'blanc' : 'ville' }) : as ? homme(i, { assis: 1, bras: 'mange', loin: bouche }) : drape(i, h), i && as ? -1 : 1)); }).join(''); } },
    /* Le train repart, les jours passent (la nuit), puis un taxi vient les chercher : ils ne remontent pas dans le train. bascule : véhicule du trajet suivant. */
    s5: { saut: 1, d: 8.6, cam: [326, 1600, 1.8], bascule: 4.8, legende: (t) => t < 2.6 ? X.s5[0] : t < 4.8 ? X.s5[1] : X.s5[2],
      mobile: (t) => t < 4.8 ? [110 * k(t, 3, 1.1) ** 2, 1 - k(t, 3.7, .4)] : [110 * (1 - e(k(t, 5.3, 1))), k(t, 5.3, .3)],
      f(t) { const r = e(k(t, 7.2, .6)), nuit = Math.min(e(k(t, 4.2, .5)), 1 - e(k(t, 4.9, .5))), apres = t > 4.8;
        return quai(340, 1654, 112, Math.min(e(k(t, 0, .4)), 1 - e(k(t, 8, .4)))) + valises(t - .6, [366, 1600], [360, 374, 388], 1654, e(k(t, 6.7, .6))) + [0, 1].map((i) => { const q = e(k(t, 1.8 + i * .25, .8)), va = q < 1 || r > 0; return venir(352, 1602, 300 + i * 26, 1654, q, r, homme(i, { tenue: apres ? 'ville' : 'blanc', pas: va ? t : 0, bras: va ? (apres ? '' : 'bas') : apres ? 'bas' : 'leve' })); }).join('') + nuitSur(326, 1600, nuit); } },
    s6: { d: 4.4, cam: [100, 1494, 2], legende: (t) => t < 3.2 ? X.s6[0] : X.s6[1], secoue: (t) => tut(t, 1.4) + tut(t, 2.2),
      f(t) { const q = t < 1.5 ? .5 * e(k(t, .1, 1.4)) : t < 2.9 ? .5 : .5 + .5 * e(k(t, 2.9, 1.3)), bouge = t < 1.5 || t > 2.9; return G(`translate(${146 - 88 * q} ${1474 + 6 * q}) scale(-1 1)`, chameau(t, bouge), Math.min(k(t, 0, .3), 1 - k(t, 4, .3))) + crie(136, 1532, 'TUT TUT', Math.max(pop(t, 1.4, .45), pop(t, 2.2, .45))) + crie(70, 1418, '…', pop(t, 1.85, .9)); } },
    s7: { d: 9.8, cam: [232, 286, 2.05], legende: (t) => t < 1.7 ? X.s7[0] : t < 3.3 ? X.s7[1] : t < 5.3 ? X.s7[2] : X.s7[3], secoue: (t) => t > 9.15 && t < 9.6 ? -1.6 * Math.sin((t - 9.15) / .45 * 3.14) : 0,
      f(t) { const r = e(k(t, 8.7, .6)), o = Math.min(e(k(t, 0, .5)), 1 - e(k(t, 9.2, .5))), y = 318; let s = E(222, y + 1.5, 52, 6, '#ffffff', .75 * o);
        const g = t > 1.8 && t < 3.35, gz = rebond(k(t, 1.8, .25)), bid = e(k(t, .4, .4)) * (1 - r);
        s += G(`translate(${170 + 92 * r} ${y - 50 * r}) scale(${1 - .6 * r})`, G('scale(1.35 1)', valise(1)) + L('M-8 -8Q0 -5 8 -8', '#8a6420', 1.4), bid); const bidon = `<rect x="-5.4" y="-13" width="10.8" height="13" rx="2" fill="#e4f5f9" stroke="#2b8fa8" stroke-width="1"/><rect x="-2" y="-16" width="4" height="3.4" rx="1" fill="#2b8fa8"/><rect x="-5.4" y="-9" width="10.8" height="4.8" fill="#2b8fa8"/><text y="-5.3" text-anchor="middle" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-weight="800" font-size="2.7" fill="#fff">${X.bidon}</text>`, tire = t > 5.45 && t < 6.05, tenu = t >= 6.05; if (!tenu) s += G(`translate(${187 + (tire ? Math.sin(t * 60) * .5 : 0)} ${y})`, bidon, bid);
        s += [0, 1].map((i) => { const q = e(k(t, .3 + i * .25, .6)), T = t - i * .22 - .9, fr = t > 1.1 && T < 2.5, glace = i === 1 && g, sh = fr && !glace ? Math.sin(t * 70) * .8 : glace ? Math.sin(t * 90) * .35 : 0;
          let d = homme(i, { pas: q < 1 || r > 0 ? t : 0, bras: r > 0 || q < 1 ? 'bas' : fr ? 'froid' : T > 4 && i === 0 ? 'salut' : 'bas', main: Math.sin(t * 14) * 2, veste: rebond(k(T, 2.45, .4)), echarpe: rebond(k(T, 3, .4)), bonnet: rebond(k(T, 3.5, .4)), vent: t });
          if (glace) d += G(`translate(0 0) scale(${gz})`, `<rect x="-13" y="-52" width="26" height="53" rx="4" fill="#bfe6f2" opacity=".62" stroke="#ffffff" stroke-width="1.4"/>` + L('M-9 -46V-34M-5.6 -46V-41M8 -10V-4', '#ffffff', 1.6));
          /* Le bidon est lourd : il tire, le soulève, puis avance penché en arrière, à petits pas. */
          let X0 = 212 + i * 29 + sh; if (i === 0 && t > 5) { const va = e(k(t, 5, .4)), pt = k(t, 6.35, 2.2), tourne = -Math.cos(k(t, 6.1, .25) * 3.14), marche = pt > 0 && r === 0; X0 = 212 - 14 * va + 19 * pt + (marche ? Math.sin(t * 5.2) * 2.6 : 0);
            const pench = tire ? -17 - Math.sin(t * 40) * 1.5 : tenu ? -13 + Math.sin(t * 5.2) * 7 : 0;
            d = homme(0, { pas: marche || (va < 1) || r > 0 ? t * .85 : 0, bras: tire || tenu ? 'charge' : 'bas', veste: 1, echarpe: 1, bonnet: 1, vent: t }) + (tenu ? G(`translate(10 ${-3 + Math.sin(t * 10.4) * .8}) rotate(${Math.sin(t * 5.2) * 6})`, bidon) : '');
            if (tire || (tenu && r === 0)) d += [0, 1, 2].map((n) => { const u = (t * 1.7 + n / 3) % 1; return C(-8 - u * 7 - n, -47 - Math.sin(u * 3.14) * 7 + u * 6, 1.1, '#4fa9c4'); }).join('');
            d = G(`scale(${(tourne < 0 ? -1 : 1) * Math.max(.45, Math.abs(tourne))} 1) rotate(${pench})`, d); }
          return venir(262, 268, X0, y, q, r, d); }).join('');
        const u = k(t, 3.35, .5); if (u > 0 && u < 1) for (let i = 0; i < 9; i++) { const a = i * .7; s += G(`translate(${241 + Math.cos(a) * 26 * u} ${y - 26 + Math.sin(a) * 26 * u + 22 * u * u}) rotate(${u * 300 + i * 40})`, P('M-3 -2L3 -3L2 3Z', '#d8f1f8'), 1 - u); }
        for (let i = 0; i < 54; i++) { const a = (i * 73.13) % 1 + (i * 37 % 200), v = 24 + (i * 17) % 22; s += C(132 + a + Math.sin(t * 1.6 + i) * 5, 190 + ((i * 53.7 + v * t) % 190), .9 + (i % 3) * .5, '#ffffff').replace('/>', ` opacity="${.92 * o}"/>`); }
        return s + crie(241, y - 62, 'GLAGLA', pop(t, 2.05, .9)) + crie(196, y - 62, 'HNNN !', pop(t, 5.5, .5)) + crie(246, y - 62, 'ALLEZ !', pop(t, 6.9, .9)); } },
    s8: { d: 16.8, cam: [168, 430, 1.95], legende: (t) => t < 8.5 ? X.s8[0] : X.s8[1], secoue: (t) => t > 8.5 && t < 8.8 ? Math.sin((t - 8.5) / .3 * 3.14) : 0,
      f(t) { const y = 484, q0 = [200, 402], hiver = { veste: 1, echarpe: 1, bonnet: 1, vent: t }; let s = G(`translate(252 ${y})`, valise(0), k(t, 1, .3)) + G(`translate(265 ${y})`, valise(2), k(t, 1.1, .3));
        const qa = e(k(t, .2, .7)); s += venir(...q0, 233, y, qa, 0, homme(1, { ...hiver, pas: qa < 1 ? t : 0, bras: 'bas' }));
        const q = e(k(t, .7, .7)); let x;
        /* Six secondes à traîner les pieds, dos courbé, avec un demi-tour ; il tombe raide sur le nez, puis s'assoit, déprimé. */
        if (t < 8.5) { x = 204 - 90 * k(t, 1.4, 3.6) + 40 * k(t, 5.1, 2.3); const c = k(t, 8.05, .45), sens = -Math.cos(k(t, 4.95, .3) * 3.14); s += venir(...q0, x, y, q, 0, flip(0, 0, G(`rotate(${60 * c * c})`, abattu(0, t, t < 7.4, c > 0)), (sens < 0 ? -1 : 1) * Math.max(.3, Math.abs(sens)))) + (c > 0 ? E(x + 14 * c, y + .8, 11 + 14 * c, 1.8, '#1b3a30', .18) : ''); }
        else { x = 172; s += poussiere(172, y, k(t, 8.5, .7)) + poussiere(188, y, k(t, 8.55, .7)); const l = e(k(t, 11.3, .7)); s += flip(x - 4 * l, y, t < 11.3 ? surLeNez(0, Math.sin(k(t, 9.9, .5) * 3.14)) : assisTriste(0, t, l), -1); }
        return s + crie(x, y - 56, 'PFFF…', Math.max(pop(t, 2.4, 1.3), pop(t, 6, 1.3))) + crie(233, y - 64, '…', Math.max(pop(t, 9.7, 1.4), pop(t, 13.4, 1.6))) + G(`translate(157 ${y - 50}) scale(1.25)`, crie(0, 0, "KHALOUNI N'MOUT !", pop(t, 8.95, 7.6))); } },
    /* L'ami au volant : on descend, un check, il repart ; l'avion arrive et on monte dedans, à l'opposé de La Mecque. */
    s9: { d: 7, cam: [108, 1438, 2], bascule: 4.4, legende: (t) => t < 4.4 ? X.s9[0] : X.s9[1],
      mobile: (t) => t < 4.4 ? [120 * k(t, 3.5, .9) ** 2, 1 - k(t, 4.05, .35), t > 3.4] : [110 * (1 - e(k(t, 4.4, 1))), k(t, 4.4, .3)],
      f(t) { const y = 1485, P0 = [104, 1400], AV = [66, 1396], coup = 1.95, va = t > 2.5, serre = t > 1.5 && t < 2.4, check = { bras: 'check', main: 0, recul: 7 * b(Math.abs(t - coup) / .25) }, salut = { bras: 'salut', main: Math.sin(t * 14) * 2 };
        const qb = e(k(t, .1, .7)), qa = e(k(t, .25, .7)), qc = e(k(t, .4, .7)), xb = 136 - 16 * e(k(t, .8, .6)), xa = 74 + 16 * e(k(t, .9, .55)) - 18 * e(k(t, 2.5, .9)), xc = 46 - 4 * e(k(t, 2.5, .9)), marche = va && t < 3.4, aurevoir = t > 3.4 && t < 4.5;
        const moi = (x, q, d, o) => { const r = e(k(t, d, .7)), p = r > 0 ? AV : P0; return venir(...p, x, y, q, r, flip(0, 0, homme(o.i, r > 0 || marche || q < 1 ? { pas: t } : aurevoir ? salut : o.pose), r > 0 ? 1 : marche ? -1 : 1)); };
        let s = moi(xc, qc, 5.9, { i: 1, pose: {} }) + venir(...P0, xb, y, qb, e(k(t, 2.9, .5)), flip(0, 0, homme(2, serre ? check : t < 1.4 || t > 2.9 ? { pas: t } : va ? salut : {}) + casquette, -1)) + moi(xa, qa, 5.6, { i: 0, pose: serre ? check : t < 1.45 ? { pas: t } : {} });
        const z = k(t, coup, .35); if (z > 0 && z < 1) for (let i = 0; i < 6; i++) { const an = i * 1.05 + .5, r1 = 3 + z * 3, r2 = 5 + z * 6; s += G('', L(`M${105 + Math.cos(an) * r1} ${y - 28 + Math.sin(an) * r1}L${105 + Math.cos(an) * r2} ${y - 28 + Math.sin(an) * r2}`, '#c26e4c', 1.3), 1 - z); }
        return s; } },
  };
}

/* Le film plein écran. o : { D, plan, poser, nom, types, fini } ; rend la fonction d'arrêt. */
export function cinema({ D, plan, poser, nom, types, croix, fini }) {
  const K = D.carte, X = K.film, L = K.trajets, Z = creer(X.textes), NS = 'http://www.w3.org/2000/svg', hote = plan.parentNode, mobile = plan.querySelector('#mobile');
  const div = (c, p, t = '') => { const n = document.createElement('div'); n.className = c; n.textContent = t; p.append(n); return n; }, adoucir = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  hote.style.height = hote.offsetHeight + 'px';
  const boite = div('cine', document.body), scene = div('cscene', boite), fond = div('cadre plan', scene), dessus = document.createElementNS(NS, 'svg'), couche = document.createElementNS(NS, 'g');
  boite.setAttribute('role', 'dialog'); boite.setAttribute('aria-label', 'Film du trajet');
  fond.append(plan); dessus.setAttribute('viewBox', `0 0 400 ${K.h}`); dessus.setAttribute('class', 'cadre'); dessus.setAttribute('aria-hidden', 'true'); dessus.append(mobile, couche); scene.append(dessus);
  /* Toujours les couleurs du jour : les bonshommes noirs restent lisibles. */
  for (const s of [plan, dessus]) for (const [k1, v] of Object.entries(K.couleurs)) s.style.setProperty('--c-' + k1, v[0]);
  const leg = div('cleg', scene), pan = div('cpan', scene), med = div('cmed', pan), txt = div('ctxt', pan), ar = div('car', txt), fr = div('cfr', txt), fin = div('cfin', scene, D.fin.titre); if (X.credit) div('ccred', fin, X.credit); ar.dir = 'rtl'; ar.lang = 'ar';
  const x = document.createElement('button'); x.className = 'cx'; x.dataset.film = ''; x.setAttribute('aria-label', 'Arrêter le film'); x.innerHTML = croix; boite.append(x);
  document.documentElement.classList.add('encine'); x.focus({ preventScroll: true });
  const past = [...plan.querySelectorAll('.past')];

  /* Déroulé : morceaux { d, f(q, t) }. */
  const M = [], met = (d, f, plus) => M.push({ d, f, ...plus }), joue = (id, o) => { const s = Z[id]; met(s.d, (q, t) => ({ ...o, ...(s.bascule && t >= s.bascule ? { n: o.n + 1, p: 0, route: false } : {}), sc: s, t, tx: s.legende(t), w: Math.min(adoucir(t / .6), adoucir((s.d - t) / .6)) })); };
  met(.7, () => ({ n: 0, p: 0, tx: X.debut })); joue(X.debutScene, { n: 0, p: 0 });
  L.forEach((t, n) => { const c = X.trajets[t.id], tx = `${t.jour} · ${types[t.type]} vers ${nom(t.a)}`, va = (d, a, b1) => met(d, (q) => ({ n, p: a + (b1 - a) * adoucir(q), route: true, tx }));
    if (c.avant) joue(c.avant, { n, p: 0 });
    if (c.voix) { const m = K.reperes[0].f, d = X.voix.d; va(1.4, 0, m); met(2, () => ({ n, p: m, route: true, tx: X.repere })); met(d, (q, t1) => ({ n, p: m + (1 - m) * adoucir(q), route: true, tx, tv: t1 - X.voix.avance, pan: Math.min(1, t1 / .35, (d - t1) / .35) }), { voix: true }); }
    else if (c.coupe) { va(c.s, 0, c.coupe); joue(c.pendant, { n, p: c.coupe, route: true }); va(c.s2, c.coupe, 1); } else va(c.s, 0, 1);
    if (c.apres) joue(c.apres, c.voix || c.reste ? { n, p: 1, route: true } : { n: n + 1, p: 0, route: false }); });
  met(1.4, (q) => ({ n: L.length, p: 0, tx: X.fin, leg: 1 - Math.min(1, q * 3), vue: adoucir(q) })); met(3.4, (q) => ({ n: L.length, p: 0, tx: X.fin, leg: 0, vue: 1, fin: Math.min(1, q * 5) }));
  let total = 0; for (const m of M) { m.a = total; total += m.d; } const VX = M.find((m) => m.voix);
  /* Les sons : doua du voyage à l'aller, talbiya seule au miqat, puis la suite de la doua et celle du retour jusqu'à la fin. */
  const U = X.douas, S = [{ a: VX.a, d: VX.d, son: X.voix.son }]; if (U) { const a2 = Math.min(VX.a + VX.d + 4.2, total - .8 - U.suite.d - U.retour.d); S.push({ ...U.aller, a: .3 }, { ...U.suite, a: a2 }, { ...U.retour, a: a2 + U.suite.d + .4 }); }

  /* Son : débloqué par l'appui sur le bouton ; sans son possible, le film continue. */
  let ctx = null, joue1 = null, attente = 0, muet = false, prets = 0;
  try { ctx = new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); if (navigator.audioSession) navigator.audioSession.type = 'playback';
    for (const c of S) ctx.decodeAudioData(Uint8Array.from(atob(c.son), (x1) => x1.charCodeAt(0)).buffer).then((b1) => { c.tampon = b1; prets++; }).catch(() => { muet = true; }); } catch { muet = true; }
  const taire = () => { try { joue1?.source.stop(); } catch { /* déjà fini */ } joue1 = null; };

  let ligne = -1; const dire = (t) => { const G1 = X.voix.lignes; let i = 0; G1.forEach((l, j) => { if (t >= l[0]) i = j; });
    if (i !== ligne) { ligne = i; ar.textContent = G1[i][1]; fr.textContent = G1[i][2]; for (const n of [ar, fr]) { n.style.transform = ''; const w = n.offsetWidth; n.style.transform = w > 222 ? `translateX(${(222 - w) / 2}px) scale(${222 / w})` : ''; } }
    txt.style.opacity = Math.max(0, Math.min(1, i ? (t - G1[i][0]) / .15 : 1, ((G1[i + 1]?.[0] ?? 99) - t) / .15)); };
  let y = null, avantN = '';
  const peins = (T, dt) => { const m = M.find((c) => T < c.a + c.d) || M.at(-1), t = Math.min(m.d, T - m.a), f = m.f(t / m.d, t), LW = scene.clientWidth, G1 = scene.clientHeight, u = LW / 400, H = K.h * u;
    const marge = parseFloat(getComputedStyle(leg).bottom) + 50, a = poser(f), but = Math.max(0, Math.min(H - G1 + marge, a.y * u - G1 * .47)); y = y === null ? but : y + (but - y) * (1 - Math.exp(-4.2 * dt));
    couche.innerHTML = f.sc ? f.sc.f(f.t) : ''; const w = f.w || 0, v = f.vue || 0; for (const n of past) n.style.opacity = 1 - w;
    const s = f.sc ? (f.sc.saut ? 2.6 * Z.saute(f.t, .6) : 0) + (f.sc.secoue ? 2.2 * f.sc.secoue(f.t) : 0) : 0; if (s) mobile.setAttribute('transform', mobile.getAttribute('transform') + ` translate(0 ${-s})`);
    const mb = f.sc?.mobile?.(f.t); if (mb) mobile.setAttribute('transform', `translate(${mb[0]} 0) ` + mobile.getAttribute('transform') + (mb[2] ? ' scale(-1 1)' : '')); mobile.style.opacity = mb ? mb[1] : '';
    let zz = 1, cx = LW / 2, cy = y + G1 / 2;
    if (f.sc) { const c = f.sc.cam; zz = 1 + (c[2] - 1) * w; cx = Math.max(LW / 2 / zz, Math.min(LW - LW / 2 / zz, cx + (c[0] * u - cx) * w)); cy = Math.min(cy + (c[1] * u - cy) * w, H - (G1 / 2 - marge) / zz); }
    let tx = LW / 2 - cx * zz, ty = G1 / 2 - cy * zz;
    if (v) { const z = Math.min(.6, (G1 - 150 - marge * .5) / H); zz = 1 + (z - 1) * v; tx = (LW - LW * zz) / 2; ty = -y * (1 - v) + 62 * v; }
    for (const n of [fond, dessus]) n.style.transform = `translate3d(${tx}px,${ty}px,0) scale(${zz})`; fond.style.borderRadius = 40 * v + 'px';
    if (f.tx !== avantN) { avantN = f.tx; leg.textContent = f.tx; } const pn = f.pan || 0; leg.style.opacity = (f.leg ?? 1) * (1 - pn); pan.style.opacity = pn; fin.style.opacity = f.fin || 0;
    if (pn) { dire(f.tv); med.innerHTML = `<svg viewBox="-32 -62 64 64" width="78" height="78">${[0, 1].map((j) => `<g transform="translate(${j ? 14 : -14} ${7 + Math.sin(T * 2.1 + j) * .9}) rotate(${Math.sin(T * 1.4 + j) * 1.6})">${Z.homme(j, { tenue: 'blanc', bras: 'leve' })}</g>`).join('')}</svg>`; } };

  let T = 0, avant = 0, vif = true, patience = 0;
  const pas = (ts) => { if (!vif) return; const dt = avant ? Math.min(.1, (ts - avant) / 1000) : 0; avant = ts; const c = S.find((x1) => T >= x1.a && T < x1.a + x1.d);
    /* On attend un peu que les sons soient prêts, pour ne pas couper le premier mot. */
    if (T === 0 && !muet && prets < S.length && (patience += dt) < 2) { peins(0, dt); requestAnimationFrame(pas); return; }
    if (joue1 && joue1.c !== c) taire();
    if (c && !muet && !joue1 && c.tampon && T - c.a < .5) { const source = ctx.createBufferSource(); source.buffer = c.tampon; source.connect(ctx.destination); joue1 = { c, source, depart: ctx.currentTime + .02 - (T - c.a) }; source.start(ctx.currentTime + .02, T - c.a); }
    /* Pendant un son, c'est lui qui donne l'heure ; s'il est coupé plus d'une seconde, on s'en passe. */
    if (joue1) { if (ctx.state === 'running') { attente = 0; T = Math.max(T, c.a + ctx.currentTime - joue1.depart); } else if ((attente += dt) > 1) { taire(); muet = true; } } else T += dt;
    if (T >= total) { fini(); return; } peins(T, dt); requestAnimationFrame(pas); };
  const vu = () => { avant = 0; if (document.hidden) ctx?.suspend(); else ctx?.resume(); }, touche = (e1) => { if (e1.key === 'Escape') fini(); else if (e1.key === 'Tab') { e1.preventDefault(); x.focus(); } };
  document.addEventListener('visibilitychange', vu); document.addEventListener('keydown', touche); requestAnimationFrame(pas);
  if (window.__essai) window.__essai({ M, total, VX, aller: (t) => { T = t; y = null; peins(t, 0); }, T: () => T, stop: () => { vif = false; }, sons: S, voix: () => ({ joue: joue1 && S.indexOf(joue1.c), muet, etat: ctx?.state, durees: S.map((c) => c.tampon?.duration) }) });
  return () => { vif = false; taire(); ctx?.close().catch(() => {}); if (navigator.audioSession) navigator.audioSession.type = 'auto'; document.removeEventListener('visibilitychange', vu); document.removeEventListener('keydown', touche);
    for (const n of past) n.style.opacity = ''; mobile.style.opacity = ''; plan.append(mobile); hote.append(plan); hote.style.height = ''; document.documentElement.classList.remove('encine'); boite.remove(); };
}
