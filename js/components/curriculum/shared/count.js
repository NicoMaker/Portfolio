import { $ } from "../../../shared/dom/selectors.js";

/**
 * Numero di elementi accanto al titolo h2 della sezione.
 * Con un filtro attivo mostra "visibili / totali" (es. 3 / 45).
 */
export const totals = {};

export function setCount(id, shown, total = shown) {
  totals[id] = total;
  const h2 = $(`#${id} h2`);
  if (!h2) return;
  let badge = h2.querySelector(".count");
  if (!badge) {
    badge = document.createElement("span");
    badge.className = "count";
    h2.append(badge);
  }
  badge.textContent = shown === total ? String(total) : `${shown} / ${total}`;
  badge.title = `${shown} elementi`;
}

/** Quante volte compare ogni valore: { valore: numero }. */
export const countBy = (items, get) =>
  items.reduce((acc, d) => {
    const v = get(d);
    if (v) acc[v] = (acc[v] || 0) + 1;
    return acc;
  }, {});
