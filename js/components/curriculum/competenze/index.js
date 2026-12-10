import { $ } from "../../../shared/dom/selectors.js";
import { LOAD_ERROR_HTML } from "../shared/messages.js";
import { COMPETENZE } from "./config.js";
import { loadSkills, loadCategories } from "./data.js";
import { sortSkills, buildTabNames, categoryOf } from "./categories.js";
import { countBy } from "../shared/count.js";
import { drawSkills } from "./render.js";
import { initTabs } from "./tabs.js";

/** Competenze con filtro per categoria (data.json + categorie.json). */
export async function initCompetenze() {
  const box = $(COMPETENZE.selectors.skills);

  let skills;
  try {
    skills = await loadSkills();
  } catch {
    box.innerHTML = LOAD_ERROR_HTML;
    return;
  }

  const cats = await loadCategories();
  const sorted = sortSkills(skills);
  const draw = (selected) => drawSkills(box, sorted, cats, selected);

  const counts = countBy(sorted, (s) => categoryOf(cats, s.nome));
  initTabs(buildTabNames(sorted, cats), draw, {
    ...counts,
    all: sorted.length,
  });
  draw([]);
}
