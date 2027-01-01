import { dechiffrer, normaliser } from './coffre.js';
import { cinema } from './film.js';
import { situer, reste } from './temps.js';
import { composer } from './sauvegarde.js';

const $ = (s, r = document) => r.querySelector(s), app = $('#app'), barre = $('#barre'), feuille = $('#feuille');
const lire = (k) => { try { return localStorage.getItem('carnet.' + k); } catch { return null; } };
const ecrire = (k, v) => { try { localStorage.setItem('carnet.' + k, v); } catch { /* navigation privée */ } };
const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const T = {
  bus: '<rect x="4" y="4" width="16" height="13" rx="3"/><path d="M4 11h16M8 17v3M16 17v3M8 14h.01M16 14h.01"/>',
  avion: '<path d="M21 3 3 10.5l6 2.5 2.5 6L21 3ZM9 13l5-5"/>',
  train: '<rect x="5" y="3" width="14" height="14" rx="4"/><path d="M5 10h14M9 13.5h.01M15 13.5h.01M8 17l-2 4M16 17l2 4"/>',
  hotel: '<path d="M3 19V6M3 15h18v4M21 15v-2a4 4 0 0 0-4-4h-6v6"/><circle cx="7" cy="11" r="1.8"/>',
  taxi: '<path d="M4 16v-4l2-5h12l2 5v4zM4 12h16M7 16v2M17 16v2M10 7V4h4v3"/>',
  lune: '<path d="M20 14.5A8.5 8.5 0 1 1 10 4a7 7 0 0 0 10 10.5Z"/>',
  lieu: '<path d="M12 21s7-6 7-11.5a7 7 0 0 0-14 0C5 15 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.4"/>',
  tel: '<path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z"/>',
  billet: '<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4zM14 6v12"/>',
  copie: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a4 4 0 0 0 0-8H9a3 3 0 0 1 0-6h7"/>',
  boussole: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  carte: '<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>', lire: '<path d="M8 5v14l11-7z"/>', stop: '<path d="M7 7h10v10H7z"/>',
  liste: '<path d="m4 6 1.5 1.5L8 5M4 13l1.5 1.5L8 12M4 20l1.5 1.5L8 19M12 6h8M12 13h8M12 20h8"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', crayon: '<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>', corbeille: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',
  reglage: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', fermer: '<path d="M6 6l12 12M18 6 6 18"/>', envoi: '<path d="M12 15V3M7 8l5-5 5 5M5 13v7h14v-7"/>', pdf: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
};
const ic = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${T[n] || T.lieu}</svg>`;
let D, E, moi, onglet = 'now', code, prevenu = false;

function bulle(t, action, ms = action ? 0 : 2200) {
  const b = $('#bulle'); (feuille.open ? feuille : document.body).append(b); b.innerHTML = `<span>${h(t)}</span>${action ? `<button>${h(action.t)}</button>` : ''}`; b.className = 'vu';
  if (action) $('button', b).onclick = action.f;
  clearTimeout(bulle.m); if (ms) bulle.m = setTimeout(() => { b.className = ''; }, ms);
}
async function copier(v) { try { await navigator.clipboard.writeText(v); bulle('Copié'); } catch { bulle(v); } }
const autre = () => Object.keys(D.personnes).find((k) => k !== moi);
const etat = (e) => e.etat === 'ok' ? '<span class="puce ok">Réservé</span>' : e.etat ? `<span class="puce non">${h(e.etat)}</span>` : '';

function boutons(e) {
  let s = '';
  if (e.billet) s += `<button class="act fort" data-billet="${h(e.billet)}">${ic('billet')}Billet</button>`;
  if (e.gps) s += `<a class="act" target="_blank" rel="noopener" href="https://waze.com/ul?ll=${encodeURIComponent(e.gps)}&navigate=yes">${ic('route')}Y aller</a>`;
  if (e.carte) s += `<a class="act" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=${encodeURIComponent(e.carte)}">${ic('route')}À pied</a>`;
  if (e.montrer) s += `<button class="act fort" data-taxi="${h(e.montrer)}">${ic('lieu')}${h(D.taxis[e.montrer].bouton)}</button>`;
  if (e.taxi) s += `<button class="act" data-taxi="${h(e.taxi)}">${ic('taxi')}Au taxi</button>`;
  if (e.tel) s += `<a class="act" href="tel:${h(e.tel.replace(/\s/g, ''))}">${ic('tel')}Appeler</a>`;
  const ph = e.photo && D.fichiers[e.photo] ? `<p class="contact"><img alt="Photo du chauffeur" src="${D.fichiers[e.photo]}"><bdi>${h(e.contact)}</bdi></p>` : '';
  return ph + (s ? `<div class="acts">${s}</div>` : '');
}
const refs = (e) => !e.refs ? '' : `<div class="refs">${[...e.refs].sort((a, b) => (b.p === moi) - (a.p === moi)).map((r) =>
  `<button data-copie="${h(r.v)}" class="${r.p === moi ? 'moi' : ''}"><small>${h(r.p ? D.personnes[r.p] : r.l)}</small><b>${h(r.v)}</b>${ic('copie')}</button>`).join('')}</div>`;

function vueNow() {
  const s = situer(E, Date.now()), e = s.suivante;
  const afaire = liste('afaire').filter((a) => !coche(a.id)).length;
  if (s.fini) return `<section class="heros"><p class="sur">${h(D.titre)}</p><h1>${h(D.fin.titre)}</h1><p class="desc">${h(D.fin.texte)}</p></section>`;
  const r = reste(Date.parse(e.t) - Date.now());
  const suite = E.slice(s.i + 1).filter((x) => x.cle || x.etape).slice(0, 4);
  return `<section class="heros"><p class="sur">${s.avant ? 'Bismillah, le départ est dans' : 'Prochaine étape dans'}</p>
    <p class="cpt" id="cpt"><b>${r.n}</b> ${r.u}</p>
    <div class="rdv"><span class="gros">${h(e.h)}</span><span class="jr">${h(e.jour)}</span></div>
    <h1>${h(e.titre)}</h1>${e.note ? `<p class="desc">${h(e.note)}</p>` : ''}${boutons(e)}</section>
    ${s.actuelle ? `<p class="der">${ic(s.actuelle.type)}<span>Dernière étape : ${h(s.actuelle.titre)}, ${h(s.actuelle.h)}</span></p>` : ''}
    ${afaire && s.avant ? `<button class="rappel" data-onglet="faire">${ic('liste')}<span><b>${afaire} chose${afaire > 1 ? 's' : ''} à régler</b><small>Voir ma liste</small></span><i>›</i></button>` : ''}
    <h2>Ensuite</h2><div class="carte">${suite.map((x) => `<button class="lig" data-voir="${h(x.id)}"><span class="pic">${ic(x.type)}</span><span class="grow"><b>${h(x.titre)}</b><small>${h(x.jour)}</small></span><span class="heure">${h(x.h)}</span></button>`).join('')}</div>`;
}
function vueVoyage() {
  const s = situer(E, Date.now());
  return `<header class="tete"><p class="sur">${h(D.dates)}</p><h1>${h(D.titre)}</h1></header>` + D.jours.map((j) =>
    `<section class="jour"><div class="jt"><h2>${h(j.titre)}</h2><p>${h(j.sous)}</p></div><ol>${j.etapes.map((e) => {
      const n = E.findIndex((z) => z.id === e.id), c = s.fini || n < s.i ? 'passe' : n === s.i ? 'proch' : '';
      return `<li id="e-${h(e.id)}" class="${c} ${e.cle ? 'cle' : ''}"><span class="pic">${ic(e.type)}</span><div class="corps"><p class="hh">${h(e.h)}${c === 'proch' ? '<em>Prochaine</em>' : ''}${etat(e)}</p><h3>${h(e.titre)}</h3>${e.note ? `<p class="note">${h(e.note)}</p>` : ''}${refs(e)}${boutons(e)}</div></li>`;
    }).join('')}</ol></section>`).join('') + `<p class="pied">${h(D.avis)}</p>`;
}
function vueBillets() {
  return `<header class="tete"><p class="sur">Utilisables sans réseau</p><h1>Billets</h1></header>` + D.billets.map((b) =>
    `<button class="tk" data-billet="${h(b.id)}"><span class="tkh">${ic(b.type)}<span>${h(b.date)}</span><i>${b.qr ? 'QR code' : 'Références'}</i></span>
     <span class="tkb"><span><b>${h(b.hd)}</b><small>${h(b.de)}</small></span><span class="fl">→</span><span><b>${h(b.ha)}</b><small>${h(b.a)}</small></span></span></button>`).join('') +
    `<h2>Hôtels</h2>` + D.hotels.map((x) => `<div class="carte hot"><p class="hh">${h(x.dates)} ${etat(x)}</p><h3>${h(x.titre)}</h3><p class="note">${h(x.note)}</p>${refs(x)}${boutons(x)}</div>`).join('');
}
const coche = (id) => lire('ok.' + id) === '1';
/* Lignes ajoutées et lignes d'origine masquées : sur ce téléphone seulement. */
const LISTES = { afaire: 'Avant le départ', valise: 'À prendre avec soi' };
let modif = false;
function perso() { try { const p = JSON.parse(lire('perso')); return { plus: Array.isArray(p?.plus) ? p.plus : [], moins: Array.isArray(p?.moins) ? p.moins : [] }; } catch { return { plus: [], moins: [] }; } }
function garder(p) { const s = JSON.stringify(p); ecrire('perso', s); if (lire('perso') === s) return true; bulle('Impossible d\'enregistrer ici'); return false; }
const liste = (l) => { const p = perso(); return [...D[l].filter((a) => !p.moins.includes(a.id)), ...p.plus.filter((a) => a.l === l)]; };
const masquees = () => { const p = perso(); return [...D.afaire, ...D.valise].filter((a) => p.moins.includes(a.id)).length; };
function surPlace() { const y = scrollY; rendre(false); scrollTo(0, y); }
function vueFaire() {
  const miens = new Set(perso().plus.map((a) => a.id)), txt = (a) => `<span class="grow"><b>${h(a.t)}</b>${a.d ? `<small>${h(a.d)}</small>` : ''}</span>`;
  const ligne = (a) => !modif ? `<label class="cocher"><input type="checkbox" data-id="${h(a.id)}" ${coche(a.id) ? 'checked' : ''}><span class="case"></span>${txt(a)}</label>`
    : `<div class="cocher fixe">${txt(a)}${miens.has(a.id) ? `<button class="outil" data-corriger="${h(a.id)}" aria-label="Corriger : ${h(a.t)}">${ic('crayon')}</button>` : ''}<button class="outil oter" data-oter="${h(a.id)}" aria-label="Supprimer : ${h(a.t)}">${ic('corbeille')}</button></div>`;
  const g = (l) => { const x = liste(l); return `<h2>${LISTES[l]}</h2><div class="carte">${x.map(ligne).join('') || '<p class="vide">Cette liste est vide.</p>'}</div>`; };
  const tout = [...liste('afaire'), ...liste('valise')], n = tout.filter((a) => coche(a.id)).length, m = masquees();
  return `<header class="tete"><p class="sur">${n} sur ${tout.length} fait${n > 1 ? 's' : ''}</p><h1>À préparer</h1><div class="outils"><button class="act" data-ajouter>${ic('plus')}Ajouter</button><button class="act${modif ? ' fort' : ''}" data-modif>${modif ? 'Terminé' : `${ic('crayon')}Modifier`}</button></div><progress max="${tout.length || 1}" value="${n}"></progress></header>
    ${g('afaire')}${g('valise')}${modif && m ? `<button class="act remettre" data-remettre>${m > 1 ? `Remettre les ${m} lignes d'origine supprimées` : 'Remettre la ligne d\'origine supprimée'}</button>` : ''}<div class="carte info"><h3>Taille de la valise</h3><p>${h(D.bagages)}</p></div>
    <p class="pied">Les cases cochées, les ajouts et les suppressions restent sur ce téléphone.</p>`;
}
function saisir(id) {
  const a = id && perso().plus.find((z) => z.id === id); if (id && !a) return;
  ouvrir(`<h1>${a ? 'Corriger' : 'Ajouter'}</h1><form class="saisie"><div class="choix" role="radiogroup" aria-label="Dans quelle liste ?">${Object.entries(LISTES).map(([k, n]) => `<label><input type="radio" name="l" value="${k}"${k === (a?.l || 'afaire') ? ' checked' : ''}><span>${n}</span></label>`).join('')}</div><label>Quoi ?<input name="t" maxlength="120" required autocomplete="off" enterkeyhint="done" value="${h(a?.t)}"></label>
    <label>Détail (facultatif)<input name="d" maxlength="300" autocomplete="off" enterkeyhint="done" value="${h(a?.d)}"></label><button class="act fort">${a ? 'Enregistrer' : 'Ajouter'}</button></form>`, 'haut');
  const f = $('form', feuille); f.t.focus();
  f.onsubmit = (ev) => {
    ev.preventDefault(); const t = f.t.value.trim(), d = f.d.value.trim(), l = f.elements.l.value, n = id || 'perso-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), p = perso(); if (!t) { f.t.value = ''; return f.t.focus(); }
    if (a) p.plus = p.plus.map((z) => z.id === id ? { ...z, l, t, d } : z); else p.plus.push({ id: n, l, t, d });
    if (garder(p)) { feuille.close(); surPlace(); $(`[data-id="${n}"],[data-oter="${n}"]`)?.closest('.cocher').scrollIntoView({ block: 'center' }); bulle(a ? 'Corrigé' : 'Ajouté'); }
  };
}
function oter(id) {
  const avant = perso(), p = perso();
  if (p.plus.some((a) => a.id === id)) p.plus = p.plus.filter((a) => a.id !== id); else p.moins.push(id);
  if (garder(p)) { surPlace(); bulle('Supprimé', { t: 'Annuler', f: () => { if (garder(avant)) { surPlace(); bulle('Remis'); } } }, 6000); }
}
/* ---------- Carte ---------- */
const nuit = matchMedia('(prefers-color-scheme:dark)'), calme = matchMedia('(prefers-reduced-motion:reduce)');
const TYPES = { bus: 'Bus', avion: 'Avion', train: 'Train', taxi: 'Taxi' };
let film = 0;
const lieuDe = (id) => D.carte.lieux.find((l) => l.id === id), etapeDe = (id) => E.find((e) => e.id === id);
/* Où en est le voyage d'après l'horaire : trajet n (0 = premier), part faite p, en route ou à l'arrêt. */
function ouEnEst(now) {
  const L = D.carte.trajets, n = L.findIndex((t) => Date.parse(etapeDe(t.t1).t) > now);
  if (n < 0) return { n: L.length, p: 0, route: false };
  const a = Date.parse(etapeDe(L[n].t0).t), b = Date.parse(etapeDe(L[n].t1).t);
  return { n, p: Math.max(0, (now - a) / (b - a)), route: now >= a };
}
function vueCarte() {
  const K = D.carte;
  const lieux = K.lieux.map((l, i) => `<g class="lieu" role="button" tabindex="0" data-lieu="${h(l.id)}" aria-label="${h(l.nom)}, ${h(l.sur)}"><g transform="translate(${l.x} ${l.y}) scale(${l.s})">${l.dessin}</g>
    <g transform="translate(${l.x} ${l.y + 15})"><rect class="plaque" x="-57" width="114" height="42" rx="13"/><text class="nom" y="19">${h(l.nom)}</text><text class="quand" y="34">${h(l.court)}</text></g></g>`).join('');
  return `<header class="tete"><p class="sur" id="ou"></p><h1>Carte</h1></header>
    <div class="plan"><svg id="plan" viewBox="0 0 400 ${K.h}" role="group" aria-label="Carte du voyage"><g aria-hidden="true">${K.fond}</g>
    ${K.trajets.map((t) => `<g class="tr ${t.type}" aria-hidden="true"><path class="lit" d="${t.d}"/><path class="voie" d="${t.d}"/><path class="fait" id="f-${t.id}" d="${t.d}" pathLength="1"/></g>`).join('')}
    ${lieux}<g aria-hidden="true">${K.nuages}</g>
    ${K.trajets.map((t) => `<g class="past" id="p-${t.id}" role="button" tabindex="0" data-trajet="${t.id}" aria-label="${TYPES[t.type]}, ${h(lieuDe(t.de).nom)} vers ${h(lieuDe(t.a).nom)}, ${h(t.jour)}"><rect class="zone" x="-46" y="-22" width="92" height="44"/><rect class="fondp" x="-40" y="-14" width="80" height="28" rx="14"/><g transform="translate(-34 -9) scale(.76)">${T[t.type]}</g><text x="11" y="4.6">${h(t.jour)}</text></g>`).join('')}
    ${K.reperes.map((r, i) => `<g class="past rep" id="r-${i}" role="button" tabindex="0" data-repere="${i}" aria-label="${h(r.titre)}"><circle r="6.5"/><g transform="translate(${r.dx} ${r.dy})"><rect class="zone" x="-40" y="-20" width="80" height="42"/><rect class="fondp" x="-30" y="-13" width="60" height="26" rx="13"/><text y="4.6">${h(r.nom)}</text></g></g>`).join('')}
    ${K.lieux.map((l, i) => `<g class="num" id="n-${l.id}" transform="translate(${l.n[0]} ${l.n[1]})" aria-hidden="true"><circle class="halo" r="14"/><circle class="rondn" r="13"/><text y="5.2">${i + 1}</text></g>`).join('')}
    <g id="mobile" aria-hidden="true"></g></svg></div>
    <button class="film" data-film><span class="fi"></span><span class="ft" aria-live="polite"></span></button><p class="pied">Position calculée d'après l'horaire prévu, sans GPS. Touche un lieu ou un trajet pour le détail.</p>${K.film?.credit ? `<p class="pied"><a href="${h(K.film.creditLien)}" target="_blank" rel="noopener">${h(K.film.credit)}</a></p>` : ''}`;
}
const peindre = () => { const s = $('#plan'); if (s) for (const [k, v] of Object.entries(D.carte.couleurs)) s.style.setProperty('--c-' + k, v[nuit.matches ? 1 : 0]); };
/* Place le véhicule et dore le chemin ; rend sa position dans le dessin. */
function poser(o) {
  const L = D.carte.trajets, m = $('#mobile'), fin = o.n >= L.length, t = L[Math.min(o.n, L.length - 1)], p = fin ? 1 : o.p;
  L.forEach((x, i) => { const f = $('#f-' + x.id), v = i < o.n ? 1 : i === o.n ? p : 0; f.style.strokeDasharray = v >= 1 ? 'none' : `${v} 2`; f.style.visibility = v > 0 ? 'visible' : 'hidden'; });
  const ch = $('#f-' + t.id), l = ch.getTotalLength(), k0 = t.type === 'avion' ? 46 : 0, ou = k0 + (l - 2 * k0) * p, a = ch.getPointAtLength(ou), u = ch.getPointAtLength(Math.max(0, ou - 3)), w = ch.getPointAtLength(Math.min(l, ou + 3));
  const ang = Math.atan2(w.y - u.y, w.x - u.x) * 180 / Math.PI;
  if (m.dataset.type !== t.type) { m.innerHTML = D.carte.vehicules[t.type]; m.dataset.type = t.type; }
  if (t.type === 'avion') { const k = o.route ? 1 + .35 * Math.sin(Math.PI * p) : 1; m.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${ang}) scale(${k})`); }
  else {
    const dx = w.x - u.x; if (Math.abs(dx) > 1.6 || !m.dataset.sens) m.dataset.sens = dx < 0 ? -1 : 1;
    const g = +m.dataset.sens, max = t.type === 'train' ? 60 : 16, pente = Math.max(-max, Math.min(max, Math.atan2(w.y - u.y, Math.abs(dx) + 2) * 180 / Math.PI));
    /* Aux deux bouts, il se gare à côté du numéro pour ne rien cacher. */
    const q = Math.max(0, 1 - Math.min(p, 1 - p) / .1), [gx, gy] = lieuDe(p < .5 ? t.de : t.a).gare;
    m.setAttribute('transform', `translate(${a.x + gx * q} ${a.y - 13 * (1 - q) + gy * q}) rotate(${g * pente * (1 - q)}) scale(${g} 1)`);
  }
  m.classList.toggle('arret', !o.route);
  const ici = o.route ? null : fin ? t.a : t.de, vus = new Set(L.slice(0, o.n).flatMap((x) => [x.de, x.a])); if (o.route) vus.add(t.de);
  for (const x of D.carte.lieux) $('#n-' + x.id).setAttribute('class', `num${vus.has(x.id) ? ' vu' : ''}${ici === x.id ? ' ici' : ''}`);
  return a;
}
const hauteur = (y) => { const b = $('#plan').getBoundingClientRect(); return b.top + scrollY + y * b.width / 400 - innerHeight * .45; };
function direct(viser) {
  const o = ouEnEst(Date.now()), L = D.carte.trajets, t = L[o.n], pt = poser(o);
  $('#ou').textContent = !t ? 'Voyage terminé' : o.route ? `En route vers ${lieuDe(t.a).nom}, arrivée à ${etapeDe(t.t1).h}` : o.n === 0 ? `Départ : ${etapeDe(t.t0).jour}, ${etapeDe(t.t0).h}` : `À ${lieuDe(t.de).nom}. Prochain trajet : ${etapeDe(t.t0).jour}, ${etapeDe(t.t0).h}`;
  $('.film .fi').innerHTML = ic('lire'); $('.film .ft').textContent = 'Revoir le trajet';
  if (viser && o.n > 0 && t) scrollTo(0, hauteur(pt.y));
}
let cine = null;
function arreter() { film = 0; const c = cine; cine = null; c?.(); }
/* Le film complet, en plein écran ; version sobre si « Réduire les animations » est activé. */
function lancer() {
  if (calme.matches || !D.carte.film) return jouer();
  film = 1; cine = cinema({ D, plan: $('#plan'), poser, nom: (i) => lieuDe(i).nom, types: TYPES, croix: ic('fermer'), fini: finir });
}
function finir() { arreter(); peindre(); direct(false); $('button.film')?.focus({ preventScroll: true }); }
function jouer() {
  const moiF = film = Date.now() + Math.random(), L = D.carte.trajets, PAUSE = .45;
  let n = 0, s = 0, avant = 0, y = scrollY, suivre = true;
  const lache = () => { suivre = false; }; for (const k of ['wheel', 'touchmove']) addEventListener(k, lache, { once: true, passive: true });
  const legende = () => { const t = L[n]; $('.film .ft').textContent = `${t.jour} · ${TYPES[t.type]} vers ${lieuDe(t.a).nom}`; };
  $('.film .fi').innerHTML = ic('stop'); legende();
  const pas = (ts) => {
    if (film !== moiF || !$('#plan')) { removeEventListener('wheel', lache); removeEventListener('touchmove', lache); return; }
    const dt = avant ? Math.min(.05, (ts - avant) / 1000) : 0; avant = ts; s += dt;
    const t = L[n], q = Math.min(1, s / t.s), p = calme.matches ? 1 : q * q * (3 - 2 * q), pt = poser({ n, p, route: q < 1 });
    if (q >= 1) { for (const x of D.carte.lieux) $('#n-' + x.id).classList.toggle('ici', x.id === t.a); }
    if (suivre) { const but = hauteur(pt.y), max = document.documentElement.scrollHeight - innerHeight; y += (Math.max(0, Math.min(max, but)) - y) * (calme.matches ? 1 : 1 - Math.exp(-dt * 5)); scrollTo(0, y); }
    if (s >= t.s + PAUSE) { n++; s = 0; if (n >= L.length) { arreter(); direct(false); return; } legende(); }
    requestAnimationFrame(pas);
  };
  requestAnimationFrame(pas);
}
function brancherCarte(haut) {
  peindre();
  const place = (id, ch, f) => { const c = $('#f-' + ch), a = c.getPointAtLength(c.getTotalLength() * f); $(id).setAttribute('transform', `translate(${a.x} ${a.y})`); };
  for (const t of D.carte.trajets) place('#p-' + t.id, t.id, t.b);
  D.carte.reperes.forEach((r, i) => place('#r-' + i, r.trajet, r.f));
  direct(haut);
}
nuit.addEventListener('change', () => { if (D && !cine) peindre(); });
const ligneBillet = (id) => { const b = D.billets.find((y) => y.id === id); return `<button class="lig" data-billet="${h(id)}"><span class="pic">${ic(b.type)}</span><span class="grow"><b>${h(b.de)} → ${h(b.a)}</b><small>${h(b.date)}</small></span><span class="heure">${h(b.hd)}</span></button>`; };
const versEtapes = (id) => `<div class="acts"><button class="act fort" data-voir="${h(id)}">${ic('route')}Voir les étapes</button></div>`;
function lieu(id) {
  const l = lieuDe(id), x = D.hotels.find((y) => y.id === l.hotel);
  ouvrir(`<p class="sur">${h(l.sur)}</p><h1>${h(l.nom)}</h1><p class="note">${h(l.texte)}</p>${versEtapes(l.voir)}
    ${x ? `<h2>Hôtel</h2><div class="carte hot"><p class="hh">${h(x.dates)} ${etat(x)}</p><h3>${h(x.titre)}</h3><p class="note">${h(x.note)}</p>${refs(x)}${boutons(x)}</div>` : ''}
    <h2>${l.billets.length > 1 ? 'Billets au départ' : 'Billet au départ'}</h2><div class="carte">${l.billets.map(ligneBillet).join('')}</div>`);
}
function trajet(id) {
  const t = D.carte.trajets.find((y) => y.id === id); if (D.billets.some((b) => b.id === id)) return billet(id);
  const e = etapeDe(t.etape); ouvrir(`<p class="sur">${h(e.jour)}, ${h(e.h)}</p><h1>${h(e.titre)}</h1><p class="hh">${etat(e)}</p><p class="note">${h(e.note)}</p>${boutons(e)}${versEtapes(e.id)}`);
}
function repere(i) { const r = D.carte.reperes[i]; ouvrir(`<p class="sur">${h(r.sur)}</p><h1>${h(r.titre)}</h1><p class="note">${h(r.texte)}</p>${versEtapes(r.voir)}`); }

const VUES = { now: ['Maintenant', 'boussole', vueNow], voyage: ['Voyage', 'route', vueVoyage], carte: ['Carte', 'carte', vueCarte], billets: ['Billets', 'billet', vueBillets], faire: ['À préparer', 'liste', vueFaire] };
function rendre(haut = true) {
  arreter();
  app.innerHTML = `<button class="profil" data-profil aria-label="Profil et réglages">${ic('reglage')}<span>${h(D.personnes[moi])}</span></button>` + VUES[onglet][2]();
  app.className = 'v-' + onglet; barre.hidden = false;
  barre.innerHTML = Object.entries(VUES).map(([k, v]) => `<button data-onglet="${k}" ${k === onglet ? 'aria-current="page"' : ''}>${ic(v[1])}<span>${v[0]}</span></button>`).join('');
  if (haut) scrollTo(0, 0);
  if (onglet === 'carte') brancherCarte(haut);
}
function voir(id) { if (feuille.open) feuille.close(); onglet = 'voyage'; rendre(); const n = document.getElementById('e-' + id); n?.scrollIntoView({ block: 'center' }); n?.classList.add('flash'); }

const x = `<button class="x" data-fermer aria-label="Fermer">${ic('fermer')}</button>`;
let veille, dernier, retour = null, lecture = null; /* dernier billet vu ; où revenir ; PDF affiché */
const ranger = () => { lecture?.(); lecture = retour = null; };
function ouvrir(html, c = '') { ranger(); document.body.append($('#bulle')); feuille.className = c; feuille.innerHTML = x + html; if (!feuille.open) feuille.showModal(); feuille.scrollTop = 0; }
function billet(id, p = moi) {
  dernier = [id, p]; const b = D.billets.find((y) => y.id === id), v = b.par[p];
  ouvrir(`<div class="seg">${Object.entries(D.personnes).map(([k, n]) => `<button data-qui="${k}" data-pour="${h(id)}" aria-pressed="${k === p}">${h(n)}</button>`).join('')}</div>
    <p class="sur">${h(b.date)} · ${h(b.nom)}</p><h1>${h(b.de)} → ${h(b.a)}</h1><p class="hd">${h(b.hd)} <span>→ ${h(b.ha)}</span></p>
    ${v.qr ? `<img class="qr" alt="QR code de ${h(D.personnes[p])}" src="${D.fichiers[v.qr]}">` : ''}
    <dl>${v.champs.map(([l, c]) => `<div><dt>${h(l)}</dt><dd>${h(c)}</dd></div>`).join('')}</dl>
    ${b.note ? `<p class="avert">${h(b.note)}</p>` : ''}
    <div class="acts"><button class="act fort" data-copie="${h(v.code)}">${ic('copie')}Copier le numéro</button>${v.pdf ? `<button class="act" data-pdf="${h(v.pdf)}" data-page="${h(v.page)}">${ic('billet')}Billet original (PDF)</button>` : ''}</div>`, 'blanc');
  navigator.wakeLock?.request('screen').then((w) => { if (feuille.open) { veille?.release(); veille = w; } else w.release(); }).catch(() => {});
}
function taxi(id) {
  const t = D.taxis[id];
  ouvrir(`<p class="sur">${h(t.titre || 'À montrer au chauffeur')}</p><p class="ar" lang="ar" dir="rtl">${h(t.ar)}</p><p class="en">${h(t.en)}</p><p class="note">${h(t.fr)}</p>${t.tel ? `<div class="acts"><a class="act fort" href="tel:${h(t.tel.replace(/\s/g, ''))}">${ic('tel')}${h(t.tel)}</a></div>` : ''}`, 'taxi');
}
function profil() {
  ouvrir(`<h1>Je suis</h1><div class="seg">${Object.entries(D.personnes).map(([k, n]) => `<button data-moi="${k}" aria-pressed="${k === moi}">${h(n)}</button>`).join('')}</div>
    <h2>Sauvegarder ce voyage</h2><p class="note">Un fichier avec les étapes, les billets, les QR codes et ta liste « À préparer ». Il s'ouvre dans Rihla ou dans Mes Voyages.</p>
    <button class="act fort" data-sauver>${ic('pdf')}Sauvegarder ce voyage</button><p class="note">Ce fichier n'est pas protégé par le code : il contient tous les numéros de réservation et le code de la porte. Garde-le pour toi.</p>
    <h2>Garder l'appli sur l'écran d'accueil</h2><p class="note"><b>iPhone</b> : dans Safari, bouton Partager, puis « Sur l'écran d'accueil ».<br><b>Android</b> : dans Chrome, menu ⋮, puis « Ajouter à l'écran d'accueil ».</p>
    <p class="note">Si l'appli demande le code à la première ouverture, le voici :</p><button class="codeb" data-copie="${h(code)}">${h(code)}${ic('copie')}</button>
    <p class="note">Ce code ouvre tous les billets : ne le donne à personne d'autre.</p><p class="pied">Programme du ${h(D.version)}</p>`);
}
function sauver() {
  const o = composer(D, { avant: liste('afaire'), soi: liste('valise') }, coche, Date.now()), d = new Date(), deux = (n) => String(n).padStart(2, '0');
  /* .txt : Android refuse de partager un .json */
  const fi = new File([JSON.stringify(o)], `${D.titre} - ${d.getFullYear()}-${deux(d.getMonth() + 1)}-${deux(d.getDate())} ${deux(d.getHours())}h${deux(d.getMinutes())}.txt`, { type: 'text/plain' });
  return envoyer(fi, navigator.canShare?.({ files: [fi] }));
}
/* Le PDF s'ouvre ici ; l'envoi ne part que du bouton. Fermer ramène au billet. */
async function pdf(n, page) {
  const o = Uint8Array.from(atob(D.fichiers[n].split(',')[1]), (c) => c.charCodeAt(0)), fi = new File([o], n, { type: 'application/pdf' }), partage = navigator.canShare?.({ files: [fi] }), avant = dernier;
  ouvrir(`<h1>Billet original</h1><div class="pages"><p class="note" role="status">Ouverture du billet…</p></div><div class="envoi"><button class="act fort">${ic(partage ? 'envoi' : 'pdf')}${partage ? 'Envoyer' : 'Télécharger'}</button></div>`, 'blanc vue');
  retour = () => billet(...avant); const z = $('.pages', feuille); $('.envoi button', feuille).onclick = () => envoyer(fi, partage);
  const echec = (e) => { console.warn(e); z.innerHTML = '<p class="note" role="alert">Ce PDF ne peut pas être affiché ici. Avec le bouton du bas, ouvre-le dans une autre application de ton téléphone.</p>'; };
  try { const { afficher } = await import('./lecteur/pages.js'); if (z.isConnected && feuille.open) lecture = afficher(o, z, feuille, echec, page); } catch (e) { echec(e); }
}
async function envoyer(fi, partage) {
  if (partage) try { return await navigator.share({ files: [fi] }); } catch (e) { if (e.name === 'AbortError') return; }
  const u = URL.createObjectURL(fi), a = Object.assign(document.createElement('a'), { href: u, download: fi.name }); a.click(); setTimeout(() => URL.revokeObjectURL(u), 60000);
}
const fermer = () => { if (retour) retour(); else feuille.close(); };
document.addEventListener('click', (ev) => {
  const c = ev.target.closest('button,[role=button]'); if (ev.target === feuille) return retour || [...feuille.querySelectorAll('.saisie input')].some((i) => i.value !== i.defaultValue) ? undefined : feuille.close(); if (!c) return; const d = c.dataset;
  if ('film' in d) { if (film) finir(); else lancer(); } else if (d.lieu) lieu(d.lieu); else if (d.trajet) trajet(d.trajet); else if (d.repere) repere(d.repere); else if (d.onglet) { onglet = d.onglet; modif = false; rendre(); } else if (d.voir) voir(d.voir); else if (d.billet) billet(d.billet); else if (d.qui) billet(d.pour, d.qui);
  else if (d.taxi) taxi(d.taxi); else if (d.copie) copier(d.copie); else if ('fermer' in d) fermer(); else if ('profil' in d) profil(); else if ('sauver' in d) sauver(); else if (d.pdf) pdf(d.pdf, +d.page || 1);
  else if ('modif' in d) { modif = !modif; surPlace(); } else if ('ajouter' in d) saisir(); else if (d.corriger) saisir(d.corriger); else if (d.oter) oter(d.oter);
  else if ('remettre' in d) { if (garder({ ...perso(), moins: [] })) { surPlace(); bulle('Remis'); } }
  else if (d.moi) { moi = d.moi; ecrire('moi', moi); feuille.close(); rendre(false); }
});
document.addEventListener('keydown', (ev) => { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches?.('g[role=button]')) { ev.preventDefault(); ev.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
document.addEventListener('change', (ev) => { const i = ev.target.dataset?.id; if (i) { ecrire('ok.' + i, ev.target.checked ? '1' : '0'); const y = scrollY; rendre(false); scrollTo(0, y); $(`[data-id="${CSS.escape(i)}"]`)?.focus({ preventScroll: true }); } });
feuille.addEventListener('cancel', (e) => { if (retour) { e.preventDefault(); fermer(); } });
feuille.addEventListener('close', () => { ranger(); veille?.release(); veille = null; });

function demander(msg = '') {
  app.className = 'v-code'; app.innerHTML = `<form class="verrou"><img src="icone-192.png" alt="" width="84" height="84"><h1>Carnet de voyage</h1><p>Entre le code reçu avec le lien.</p>
    <input id="code" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX" aria-label="Code"><p class="err" role="alert">${h(msg)}</p><button class="act fort">Ouvrir</button></form>`;
  $('form').onsubmit = (e) => { e.preventDefault(); const v = $('#code').value, m = v.match(/#c=([\w-]+)(?:&p=(\w))?/); if (m?.[2]) moi = m[2]; deverrouiller(m ? m[1] : v); };
}
async function deverrouiller(c) {
  app.className = ''; app.innerHTML = '<div class="attente"><span class="rond"></span></div>';
  let o;
  try { const r = await fetch('contenu.bin'); if (!r.ok) throw 0; o = await r.arrayBuffer(); } catch { return demander('Pas de réseau. Réessaie une fois connecté.'); }
  try { D = await dechiffrer(o, c); } catch { return demander(normaliser(c).length === 16 ? 'Ce code ne marche pas. Vérifie-le.' : 'Le code compte 16 caractères.'); }
  code = normaliser(c).match(/.{4}/g).join('-'); ecrire('code', code);
  E = D.jours.flatMap((j) => j.etapes.map((e) => ({ jour: j.court, ...e })));
  if (!D.personnes[moi]) moi = Object.keys(D.personnes)[0]; ecrire('moi', moi);
  rendre();
  setInterval(() => { if (onglet === 'now' && !document.hidden && !feuille.open) rendre(false); else if (onglet === 'carte' && !document.hidden && !film) direct(false); }, 20000);
}
const q = new URLSearchParams(location.hash.slice(1));
moi = q.get('p') || lire('moi'); const c0 = q.get('c') || lire('code');
if (c0) deverrouiller(c0); else demander();
addEventListener('hashchange', () => location.reload());

if ('serviceWorker' in navigator) {
  const deja = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then((r) => document.addEventListener('visibilitychange', () => { if (!document.hidden) { r.update().catch(() => {}); if (D && onglet === 'now') rendre(false); else if (D && onglet === 'carte' && !film) direct(false); } })).catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (deja && !prevenu) { prevenu = true; bulle('Programme mis à jour', { t: 'Afficher', f: () => location.reload() }); } });
}
