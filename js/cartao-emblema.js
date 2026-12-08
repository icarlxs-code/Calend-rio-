/* Story de conquista (1080×1920): fundo na cor da série, emblema grande, número, nome e a marca.
   Pronto para mandar no Instagram/WhatsApp pelo menu de compartilhar do celular. */
const carrega = (src) => new Promise((ok, erro) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => ok(i); i.onerror = erro; i.src = src; });
const quebra = (c, texto, larg) => {
  const linhas = []; let atual = '';
  for (const p of String(texto).split(/\s+/)) { const t = atual ? `${atual} ${p}` : p; if (c.measureText(t).width > larg && atual) { linhas.push(atual); atual = p; } else atual = t; }
  if (atual) linhas.push(atual);
  return linhas;
};
const clareia = (h, t) => { const n = parseInt(h.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; const m = (v) => Math.round(v + (255 - v) * t); return `rgb(${m(r)},${m(g)},${m(b)})`; };

export async function cartaoEmblema({ src, cor = '#E85A0C', numero = '', titulo = '', sub = '', nome = '' }) {
  const W = 1080, H = 1920, cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const c = cv.getContext('2d');
  const fundo = c.createLinearGradient(0, 0, 0, H);
  fundo.addColorStop(0, clareia(cor, 0.82)); fundo.addColorStop(0.55, '#FFFFFF'); fundo.addColorStop(1, clareia(cor, 0.9));
  c.fillStyle = fundo; c.fillRect(0, 0, W, H);
  // raios de luz atrás do emblema
  c.save(); c.translate(W / 2, 760); c.fillStyle = clareia(cor, 0.62); c.globalAlpha = 0.5;
  for (let i = 0; i < 18; i++) { c.rotate((Math.PI * 2) / 18); c.beginPath(); c.moveTo(0, 0); c.lineTo(-60, -900); c.lineTo(60, -900); c.closePath(); c.fill(); }
  c.restore();
  try {
    const img = await carrega(src);
    c.save(); c.shadowColor = 'rgba(0,0,0,.18)'; c.shadowBlur = 50; c.shadowOffsetY = 24;
    c.drawImage(img, W / 2 - 400, 360, 800, 800); c.restore();
  } catch { /* sem a arte, fica só o texto */ }
  const fonte = (peso, tam) => `${peso} ${tam}px Nunito, "Segoe UI", system-ui, sans-serif`;
  if (numero) {
    c.font = fonte(900, 190); c.textAlign = 'center'; c.lineJoin = 'round';
    c.lineWidth = 34; c.strokeStyle = cor; c.strokeText(numero, W / 2, 1150);
    c.fillStyle = '#fff'; c.fillText(numero, W / 2, 1150);
  }
  c.textAlign = 'center'; c.fillStyle = '#2B2622';
  c.font = fonte(900, 92);
  quebra(c, titulo, 920).slice(0, 2).forEach((l, i) => c.fillText(l, W / 2, 1330 + i * 104));
  c.fillStyle = '#6E655E'; c.font = fonte(700, 50);
  quebra(c, sub, 880).slice(0, 3).forEach((l, i) => c.fillText(l, W / 2, 1500 + i * 66));
  // marca
  c.fillStyle = cor; c.font = fonte(900, 58); c.fillText('Lembra', W / 2, 1790);
  if (nome) { c.fillStyle = '#8A817A'; c.font = fonte(700, 38); c.fillText(`Conquista de ${nome}`, W / 2, 1720); }
  return new Promise((ok) => cv.toBlob((b) => ok(new File([b], 'conquista-lembra.png', { type: 'image/png' })), 'image/png'));
}

export async function compartilhaEmblema(dados, toast) {
  const f = await cartaoEmblema(dados);
  try { if (navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f], title: dados.titulo }); return; } }
  catch (e) { if (e && e.name === 'AbortError') return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  toast && toast('Imagem salva ✓');
}
