import { $ } from "../../shared/dom/selectors.js";
import { type } from "../../shared/typing/index.js";
import { LOADER } from "./config.js";

const reduced = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Avvia l'intro: la barra corre fino a `holdAt` e arriva al 100%
 * solo dopo `ready()`. Restituisce una Promise risolta a intro chiusa.
 */
export function boot() {
  const { loader, bar, num } = LOADER.selectors;
  const el = $(loader);
  const duration = reduced() ? LOADER.reducedDuration : LOADER.duration;
  const started = performance.now();
  let ready = false;
  let done = false;
  let finish;
  const closed = new Promise((r) => (finish = r));

  el.classList.remove("done");
  type($(LOADER.selectors.terminal), LOADER.bootParts, LOADER.typeSpeed);

  const close = () => {
    if (done) return;
    done = true;
    el.classList.add("done");
    finish();
  };

  const tick = (now) => {
    const t = Math.min((now - started) / duration, 1);
    const pct = Math.round((ready ? t : Math.min(t, LOADER.holdAt)) * 100);
    $(bar).style.width = `${pct}%`;
    $(num).textContent = `${pct}%`;
    if (pct >= 100) close();
    else if (!done) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  // un clic salta l'intro (solo quando i dati sono pronti)
  el.onclick = () => ready && close();

  return {
    closed,
    ready: () => {
      ready = true;
    },
  };
}
