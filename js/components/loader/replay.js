import { $, $$ } from "../../shared/dom/selectors.js";
import { sleep } from "../../shared/utils/timing.js";
import { reveal } from "../../shared/reveal/index.js";
import { LOADER } from "./config.js";
import { boot } from "./boot.js";

/** Click sul logo: riavvia l'intro in percentuale + entrata dell'hero. */
export function initLogoReplay() {
  const { logo, heroReveal } = LOADER.selectors;
  let replaying = false;

  $(logo).addEventListener("click", async (e) => {
    e.preventDefault();
    if (replaying) return;
    replaying = true;

    $$(heroReveal).forEach((el) => el.classList.remove("in"));
    scrollTo({ top: 0, behavior: "instant" });
    history.replaceState(null, "", "#home");

    const intro = boot();
    intro.ready();
    await intro.closed;
    await sleep(LOADER.exitTime / 2);
    reveal(document);
    replaying = false;
  });
}
