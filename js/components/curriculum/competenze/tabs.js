import { $ } from "../../../shared/dom/selectors.js";
import { createChips } from "../shared/filter.js";
import { COMPETENZE } from "./config.js";

/**
 * Filtro per categoria con selezione multipla (vedi shared/filter.js).
 * `names` = ["Tutte", ...categorie]; `onSelect(arrayCategorie)`, vuoto = tutte.
 */
export function initTabs(names, onSelect, counts = null) {
  const { allLabel, selectors } = COMPETENZE;
  createChips(
    $(selectors.tabs),
    names.filter((n) => n !== allLabel),
    onSelect,
    allLabel,
    counts,
  );
}
