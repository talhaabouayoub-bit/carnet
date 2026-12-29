/* Chiffrement du contenu : PBKDF2-SHA256 puis AES-256-GCM. Fichier = sel(16) + iv(12) + données. */
const TOURS = 600000;
export const normaliser = (c) => String(c || '').toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
async function cle(code, sel, usage) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(normaliser(code)), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: sel, iterations: TOURS }, base, { name: 'AES-GCM', length: 256 }, false, [usage]);
}
export async function chiffrer(objet, code) {
  const sel = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const d = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await cle(code, sel, 'encrypt'), new TextEncoder().encode(JSON.stringify(objet)));
  const r = new Uint8Array(28 + d.byteLength); r.set(sel); r.set(iv, 16); r.set(new Uint8Array(d), 28); return r;
}
export async function dechiffrer(octets, code) {
  const o = new Uint8Array(octets);
  const d = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: o.slice(16, 28) }, await cle(code, o.slice(0, 16), 'decrypt'), o.slice(28));
  return JSON.parse(new TextDecoder().decode(d));
}
