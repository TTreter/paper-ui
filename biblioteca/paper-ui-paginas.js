/* Paper UI: sentido da passagem entre páginas. Coloque no <head>, sem defer nem async, para rodar antes da primeira pintura.
   Ao voltar no histórico, marca data-pp-volta e a passagem toca ao contrário. No recorte, a abertura nasce no ponto do clique. */
addEventListener('pagereveal', e => {
  if (!e.viewTransition) return;
  const r = document.documentElement, n = window.navigation?.activation; let p; try { p = JSON.parse(sessionStorage.getItem('pp-passagem')); sessionStorage.removeItem('pp-passagem'); } catch {}
  r.toggleAttribute('data-pp-volta', p?.volta || (n?.navigationType === 'traverse' && n.entry.index < n.from?.index));
  if (p?.x != null) { r.style.setProperty('--pp-x', p.x + '%'); r.style.setProperty('--pp-y', p.y + '%'); }
  e.viewTransition.finished.then(() => r.removeAttribute('data-pp-volta'), () => {});
});
/* data-pp-volta em um link diz que ele leva para trás */
document.addEventListener('click', e => { const a = e.target.closest?.('a[href]'); if (a) try { sessionStorage.setItem('pp-passagem', JSON.stringify({ volta: 'ppVolta' in a.dataset, x: e.detail ? e.clientX / innerWidth * 100 : 50, y: e.detail ? e.clientY / innerHeight * 100 : 50 })); } catch {} });
