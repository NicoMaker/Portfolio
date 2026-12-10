import { $, $$ } from "../../shared/dom/selectors.js";
import { totals } from "../curriculum/shared/count.js";
import { STATS } from "./config.js";
import { countUp, onVisible } from "./count-up.js";

/**
 * Riquadro con i numeri totali di ogni sezione (presi dai JSON già caricati).
 * Ogni numero porta alla sua sezione.
 */
export function initStats() {
  const box = $(STATS.selector);
  if (!box) return;
  const items = STATS.items.filter((s) => totals[s.id] != null);
  if (!items.length) return box.remove();

  box.innerHTML = `
    <div class="stats-bar"><i></i><i></i><i></i><span>${STATS.title}</span></div>
    <div class="stats-grid">${items
      .map(
        (s) => `<a class="stat" href="#${s.id}">
          <i class="bx ${s.icon}"></i>
          <b data-to="${totals[s.id]}">0</b>
          <span>${s.label}</span>
        </a>`,
      )
      .join("")}</div>`;

  onVisible(box, () =>
    $$("b[data-to]", box).forEach((b) =>
      countUp(b, Number(b.dataset.to), STATS.countUp),
    ),
  );
}
