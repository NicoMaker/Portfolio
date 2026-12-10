import { reveal } from "../../../shared/reveal/index.js";
import { card, bindToggles } from "../shared/card.js";
import { categoryOf } from "./categories.js";
import { competenzeTemplate } from "./template.js";
import { collapseSkills } from "./collapse.js";
import { setCount } from "../shared/count.js";

/**
 * Disegna le card delle competenze delle categorie scelte.
 * `selected` è un array di categorie: vuoto = mostra tutte.
 */
export function drawSkills(box, skills, cats, selected = []) {
  const shown = skills.filter(
    (s) => !selected.length || selected.includes(categoryOf(cats, s.nome)),
  );
  setCount("competenze", shown.length, skills.length);
  box.innerHTML = shown
    .map((s) => card(competenzeTemplate(s, categoryOf(cats, s.nome))))
    .join("");
  bindToggles(box);
  collapseSkills(box);
  reveal(box);
}
