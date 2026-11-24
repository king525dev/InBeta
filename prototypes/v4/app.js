/* ───────── GLOWING BORDER ───────── */
const glowBorder = document.getElementById('glowBorder');
if (glowBorder) {
  document.addEventListener('mousemove', (e) => {
    const minDist = Math.min(e.clientX, window.innerWidth - e.clientX, e.clientY, window.innerHeight - e.clientY);
    if (minDist < 120) { 
      const intensity = 1 - (minDist / 120); 
      glowBorder.style.borderColor = `rgba(0, 255, 102, ${0.15 + (0.85 * intensity)})`; 
      glowBorder.style.boxShadow = `inset 0 0 15px rgba(0, 255, 102, ${intensity * 0.5}), 0 0 15px rgba(0, 255, 102, ${intensity * 0.5})`; 
    } 
    else { 
      glowBorder.style.borderColor = 'rgba(0, 255, 102, 0.15)'; 
      glowBorder.style.boxShadow = 'none'; 
    }
  });
}

/* ───────── SMOOTH SCROLL ENGINE ───────── */
let targetScroll = window.scrollY, currentScroll = window.scrollY, isScrolling = false;
const ease = 0.075;
window.addEventListener('wheel', (e) => {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  e.preventDefault(); isScrolling = true;
  targetScroll += e.deltaY * 0.6; 
  targetScroll = Math.max(0, Math.min(targetScroll, document.body.scrollHeight - window.innerHeight));
}, { passive: false });

function renderScroll() {
  if (isScrolling) {
    currentScroll += (targetScroll - currentScroll) * ease;
    if (Math.abs(targetScroll - currentScroll) < 0.5) { currentScroll = targetScroll; isScrolling = false; }
    window.scrollTo(0, currentScroll);
  }
  requestAnimationFrame(renderScroll);
}
requestAnimationFrame(renderScroll);

window.addEventListener('scroll', () => { if (!isScrolling) { targetScroll = window.scrollY; currentScroll = window.scrollY; } });

/* ───────── THEME TOGGLE (Merged with portfolio tokens) ───────── */
// The existing theme logic in app.js/article.js will now trigger CSS variables
// that match the portfolio aesthetic (light/dark backgrounds).