const els = [...document.querySelectorAll('.reveal')];
function check() {
  for (const el of els) {
    if (!el.classList.contains('in') && el.getBoundingClientRect().top < innerHeight * 0.92) {
      el.classList.add('in');
    }
  }
}
addEventListener('scroll', check, { passive: true });
addEventListener('resize', check);
requestAnimationFrame(check);
setTimeout(check, 600);

const chibi = document.querySelector('.chibi');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (chibi && !reduced && matchMedia('(pointer: fine)').matches) {
  addEventListener('pointermove', (e) => {
    const x = (e.clientX / innerWidth - 0.5) * 10;
    const y = (e.clientY / innerHeight - 0.5) * -6;
    chibi.style.rotate = `${x * 0.45}deg`;
    chibi.style.translate = `${x}px ${y}px`;
  }, { passive: true });
}
