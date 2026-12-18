const els = [...document.querySelectorAll('.reveal')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hero = document.querySelector('.hero');
const ironman = document.querySelector('.ironman');
const tilt = document.querySelector('.ironman-tilt');
const mini = document.querySelector('.ironman-mini');

function check() {
  for (const el of els) {
    if (!el.classList.contains('in') && el.getBoundingClientRect().top < innerHeight * 0.92) {
      el.classList.add('in');
    }
  }
  if (mini && hero) {
    const past = scrollY > hero.offsetHeight * 0.72;
    mini.hidden = !past;
    if (past && !reduced) {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? scrollY / max : 0;
      mini.style.transform = `translateY(${Math.sin(p * Math.PI * 6) * 10 - p * 26}px) rotate(${Math.sin(p * Math.PI * 4) * 6}deg)`;
    }
  }
  if (ironman && !reduced) {
    const y = Math.min(scrollY, innerHeight);
    ironman.style.translate = `0 ${y * -0.05}px`;
  }
}
addEventListener('scroll', check, { passive: true });
addEventListener('resize', check);
requestAnimationFrame(check);
setTimeout(check, 600);

if (ironman && tilt && !reduced && matchMedia('(pointer: fine)').matches) {
  let tx = 0, ty = 0, cx = 0, cy = 0;
  addEventListener('pointermove', (e) => {
    tx = e.clientX / innerWidth - 0.5;
    ty = e.clientY / innerHeight - 0.5;
  }, { passive: true });
  (function loop() {
    cx += (tx - cx) * 0.07;
    cy += (ty - cy) * 0.07;
    tilt.style.transform = `rotateY(${cx * 22}deg) rotateX(${cy * -14}deg) translate(${cx * 18}px, ${cy * 12}px)`;
    requestAnimationFrame(loop);
  })();
}

function fire() {
  if (!ironman || ironman.classList.contains('firing')) return;
  ironman.classList.add('firing');
  if (!reduced) {
    for (const side of [8.5, 91.5]) {
      for (let i = 0; i < 14; i++) {
        const s = document.createElement('span');
        s.className = 'spark';
        s.style.left = side + '%';
        s.style.top = '72%';
        tilt.appendChild(s);
        const a = Math.random() * Math.PI * 2;
        const d = 60 + Math.random() * 130;
        s.animate([
          { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
          { transform: `translate(${Math.cos(a) * d - 3}px, ${Math.sin(a) * d - 3}px) scale(0)`, opacity: 0 }
        ], { duration: 520 + Math.random() * 280, easing: 'cubic-bezier(.16,1,.3,1)' })
          .onfinish = () => s.remove();
      }
    }
  }
  setTimeout(() => ironman.classList.remove('firing'), 660);
}
if (ironman) ironman.addEventListener('click', fire);
if (mini) mini.addEventListener('click', () => scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));
