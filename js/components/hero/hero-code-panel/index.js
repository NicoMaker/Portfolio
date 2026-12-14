import { $, $$ } from "../../../shared/dom/selectors.js";
import { load } from "../../../shared/utils/data.js";
import { reducedMotion } from "../../../shared/utils/motion.js";
import { sleep } from "../../../shared/utils/timing.js";
import { CODE_PANEL } from "./config.js";
import { renderStatic } from "./render.js";
import { typeFile } from "./animation.js";
import { createTabs, bindControls } from "./controls.js";

/** Pannello "codice": i file ruotano da soli e si possono scegliere (dati in data.json). */
export async function initHeroCodePanel() {
  let files;
  try {
    files = await load(CODE_PANEL.json);
  } catch {
    return;
  }

  const { selectors, charDelay, mobileQuery } = CODE_PANEL;
  const body = $(selectors.body);
  const panel = body.closest(selectors.panel);
  const delay = matchMedia(mobileQuery).matches
    ? charDelay.mobile
    : charDelay.desktop;
  const still = reducedMotion();
  let current = 0;
  let run = 0;

  const select = createTabs($(selectors.tabs, panel), files, (i) =>
    show(i, true),
  );

  /** Mostra il file `i`; l'eventuale animazione precedente si interrompe. */
  async function show(i, manual = false) {
    current = (i + files.length) % files.length;
    const id = ++run;
    const alive = () => id === run;
    const file = files[current];

    select(current);
    panel.classList.toggle(
      "compact",
      file.lines.length > CODE_PANEL.compactAfterLines,
    );
    if (still) return renderStatic(body, file);

    await typeFile(body, file, delay, alive);
    if (!alive()) return;
    await sleep(manual ? CODE_PANEL.manualPause : CODE_PANEL.endPause);
    // con il mouse sopra il pannello il file resta fermo, per leggerlo
    while (
      alive() &&
      panel.matches(":hover") &&
      matchMedia("(hover:hover)").matches
    )
      await sleep(300);
    if (alive()) show(current + 1);
  }

  const step = (s) => show(current + s, true);
  $$(selectors.nav, panel).forEach((b) =>
    b.addEventListener("click", () => step(Number(b.dataset.step))),
  );
  bindControls(panel, body, step);
  show(0);
}
