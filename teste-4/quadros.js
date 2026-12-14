/* só na prévia: grava 45 quadros depois de cada toque na barra de baixo */
(() => {
  const box = document.createElement('div'); box.id = 'quadros-log';
  box.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:99999;background:#111;color:#0f0;font:11px monospace;padding:4px;white-space:pre-wrap;pointer-events:none';
  document.addEventListener('DOMContentLoaded', () => document.body.appendChild(box));
  const op = (el) => { if (!el) return 1; let o = 1; for (let n = el; n && n.nodeType === 1; n = n.parentElement) o *= +getComputedStyle(n).opacity; return o; };
  addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('.tabbar__btn'); if (!b) return;
    const bar0 = document.querySelector('.tabbar'), nome = b.textContent.trim();
    let n = 0, minApp = 1, minView = 1, vazio = 0, barra = 0, desloc = 0; const t0 = performance.now();
    const f = () => {
      const app = document.getElementById('app'), view = document.getElementById('view');
      minApp = Math.min(minApp, op(app)); minView = Math.min(minView, op(view));
      if (!view || !view.firstElementChild || view.getBoundingClientRect().height < 50) vazio++;
      if (document.querySelector('.tabbar') !== bar0) barra++;
      const tr = view && getComputedStyle(view).transform; if (tr && tr !== 'none') desloc++;
      const ta = app && getComputedStyle(app).transform; if (ta && ta !== 'none') desloc++;
      if (++n < 45) requestAnimationFrame(f);
      else box.textContent = `${nome}: ${n} quadros em ${Math.round(performance.now() - t0)}ms | menor opacidade app ${minApp.toFixed(2)} tela ${minView.toFixed(2)} | quadros vazios ${vazio} | barra redesenhada ${barra} | quadros deslizando ${desloc}\n` + box.textContent.split('\n').slice(0, 5).join('\n');
    };
    f();
  }, true);
})();
