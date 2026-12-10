import { reveal } from "../../../shared/reveal/index.js";
import { card, bindToggles } from "../shared/card.js";
import { categoryOf } from "./categories.js";
import { competenzeTemplate } from "./template.js";
import { collapseSkills } from "./collapse.js";

/**
 * Disegna le card delle competenze delle categorie scelte.
 * `selected` è un array di categorie: vuoto = mostra tutte.
 */
export function drawSkills(box, skills, cats, selected = []) {
  box.innerHTML = skills
    .filter(
      (s) => !selected.length || selected.includes(categoryOf(cats, s.nome)),
    )
    .map((s) => card(competenzeTemplate(s, categoryOf(cats, s.nome))))
    .join("");
  bindToggles(box);
  collapseSkills(box);
  reveal(box);
}
