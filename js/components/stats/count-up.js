import { reducedMotion } from "../../shared/utils/motion.js";

/** Fa salire il numero di `el` da 0 a `to` in `ms` millisecondi. */
export function countUp(el, to, ms) {
  if (reducedMotion() || !to) {
    el.textContent = String(to);
    return;
  }
  const start = performance.now();
  const step = (now) => {
    const t = Math.min((now - start) / ms, 1);
    el.textContent = String(Math.round(to * (1 - (1 - t) ** 3)));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** Avvia `fn` la prima volta che `el` entra nello schermo. */
export function onVisible(el, fn) {
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    fn();
  });
  io.observe(el);
}
