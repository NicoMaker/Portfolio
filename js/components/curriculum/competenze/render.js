import { reveal } from "../../../shared/reveal/index.js";
import { card, bindToggles } from "../shared/card.js";
import { COMPETENZE } from "./config.js";
import { categoryOf } from "./categories.js";
import { competenzeTemplate } from "./template.js";

/** Disegna le card delle competenze della categoria scelta ("Tutte" = tutte). */
export function drawSkills(box, skills, cats, category) {
  box.innerHTML = skills
    .filter(
      (s) =>
        category === COMPETENZE.allLabel ||
        categoryOf(cats, s.nome) === category,
    )
    .map((s) => card(competenzeTemplate(s, categoryOf(cats, s.nome))))
    .join("");
  bindToggles(box);
  reveal(box);
}
