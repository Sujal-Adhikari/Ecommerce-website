export const apiBase = 'https://example.com/api'; // replace with real backend later
export const json = (url, opts={}) =>
  fetch(url, {headers:{'Content-Type':'application/json'}, ...opts}).then(r=>r.json());
export function toast(msg){ alert(msg); }
export function qs(s,root=document){ return root.querySelector(s); }