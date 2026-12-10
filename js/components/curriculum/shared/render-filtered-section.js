import { $ } from "../../../shared/dom/selectors.js";
import { load } from "../../../shared/utils/data.js";
import { reveal } from "../../../shared/reveal/index.js";
import { card, bindToggles } from "./card.js";
import { createChips } from "./filter.js";
import { LOAD_ERROR_HTML } from "./messages.js";
import { setCount, countBy } from "./count.js";

const EMPTY_HTML = "<p>Nessun risultato per i filtri selezionati.</p>";

/**
 * Come renderSection, ma con una o più righe di filtri a selezione multipla.
 * `filters`: [{ label, get: (elemento) => valore }]
 * Dentro una riga le scelte sono in OR; tra righe diverse in AND.
 * Le righe con meno di 2 valori diversi non vengono mostrate.
 */
export async function renderFilteredSection({ id, json, template, filters }) {
  const container = $(`#${id} .container`);
  const grid = $(`#${id} .grid`);
  try {
    const items = await load(json);
    const state = filters.map(() => []);

    const draw = () => {
      const shown = items.filter((d) =>
        filters.every(
          (f, i) => !state[i].length || state[i].includes(f.get(d)),
        ),
      );
      grid.innerHTML = shown.length
        ? shown.map((d) => card(template(d))).join("")
        : EMPTY_HTML;
      bindToggles(grid);
      setCount(id, shown.length, items.length);
      reveal(grid);
    };

    const bar = document.createElement("div");
    bar.className = "filters";
    filters.forEach((f, i) => {
      const values = [...new Set(items.map(f.get).filter(Boolean))];
      if (values.length < 2) return;
      const row = document.createElement("div");
      row.className = "filter-row";
      row.innerHTML = `<span class="filter-label">${f.label}</span><div class="tabs"></div>`;
      bar.append(row);
      createChips(
        row.querySelector(".tabs"),
        values,
        (sel) => {
          state[i] = sel;
          draw();
        },
        undefined,
        { ...countBy(items, f.get), all: items.length },
      );
    });
    if (bar.children.length) grid.before(bar);

    draw();
  } catch {
    grid.innerHTML = LOAD_ERROR_HTML;
  }
}
