import { initHeroCodePanel } from "./hero-code-panel/index.js";
import { initTypingPhrases } from "./typing.js";

/** Hero: pannello codice animato + frase che si scrive. */
export async function initHero() {
  initHeroCodePanel();
  await initTypingPhrases();
}
