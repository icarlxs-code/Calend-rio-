const j = require(process.argv[2]); const hx = (n) => Math.round(n).toString(16).padStart(2, "0").toUpperCase(); const out = {}; const sets = []; const tipos = {};
const conv = (o) => { const r = {}; for (const [k, v] of Object.entries(o)) {
  if (v && v.$value !== undefined) { let t = v.$type, val = v.$value;
    tipos[t] = (tipos[t] || 0) + 1;
    if (t === "color") { const m = /^rgba\(([\d.]+),\s*([\d.]+),\s*([\d.]+),\s*([\d.]+)\)$/.exec(val); if (m) val = "#" + hx(m[1]) + hx(m[2]) + hx(m[3]) + hx(m[4] * 255); } else if (t === 'dimension') t = /radius|raio/i.test(k) ? 'borderRadius' : 'dimension';
    else if (t === 'fontFamily') t = 'fontFamilies'; else if (t === 'fontWeight') t = 'fontWeights';
    else if (t === 'number') {} else continue;
    if (typeof val !== 'string' && typeof val !== 'number') continue;
    r[k] = { $value: String(val), $type: t, ...(v.$description ? { $description: v.$description } : {}) };
  } else if (v && typeof v === 'object' && !k.startsWith('$')) { const s = conv(v); if (Object.keys(s).length) r[k] = s; } }
  return r; };
for (const g of ['trabalho', 'pessoal']) for (const m of ['claro', 'escuro']) { out[`${g}/${m}`] = conv(j[g][m]); sets.push(`${g}/${m}`); }
out['base/tipografia'] = conv(j.tipografia); sets.unshift('base/tipografia');
out.$themes = sets.slice(1).map((s) => ({ name: s.replace('/', ' '), group: 'Lembra', selectedTokenSets: { 'base/tipografia': 'enabled', [s]: 'enabled' } }));
out.$metadata = { tokenSetOrder: sets };
require('fs').writeFileSync(process.argv[3], JSON.stringify(out, null, 2));
console.log(tipos, Object.fromEntries(sets.map((s) => [s, JSON.stringify(out[s]).match(/\$value/g)?.length])));
