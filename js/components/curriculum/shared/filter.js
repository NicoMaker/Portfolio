import { $$ } from "../../../shared/dom/selectors.js";

export const ALL_LABEL = "Tutte";

const num = (n) => (n == null ? "" : `<small class="num">${n}</small>`);

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * Riga di pulsanti-filtro con SELEZIONE MULTIPLA.
 * - "Tutte" mostra tutto e azzera la selezione.
 * - Ogni altro pulsante si attiva/disattiva; quelli attivi sono tutti colorati.
 * - Se si deseleziona tutto, torna attivo "Tutte".
 * `onChange(arrayValoriSelezionati)`: array vuoto = nessun filtro (tutto).
 * `counts` (facoltativo): { valore: numero, all: totale } mostrati nei pulsanti.
 */
export function createChips(
  container,
  values,
  onChange,
  allLabel = ALL_LABEL,
  counts = null,
) {
  const selected = new Set();
  const names = [allLabel, ...values];

  container.innerHTML = names
    .map(
      (n, i) =>
        `<button type="button" data-v="${esc(n)}" class="${i ? "" : "on"}" aria-pressed="${i ? "false" : "true"}">${esc(n)}${num(i ? counts?.[n] : counts?.all)}</button>`,
    )
    .join("");

  const refresh = () =>
    $$("button", container).forEach((b) => {
      const v = b.dataset.v;
      const on = v === allLabel ? selected.size === 0 : selected.has(v);
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
    });

  container.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const v = b.dataset.v;
    if (v === allLabel) selected.clear();
    else if (selected.has(v)) selected.delete(v);
    else selected.add(v);
    refresh();
    onChange([...selected]);
  };
}
