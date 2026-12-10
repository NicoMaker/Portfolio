/* Registro dei componenti: main.js sa SOLO in che ordine avviarli */

import { initLogoReplay } from "./components/loader/index.js";
import { initHeader } from "./components/header/index.js";
import { initScrollProgress } from "./components/scroll-progress/index.js";
import { initBackToTop } from "./components/back-to-top/index.js";
import { initFooter } from "./components/footer/index.js";
import { initHero } from "./components/hero/index.js";
import { initCurriculum } from "./components/curriculum/index.js";
import { initSocial } from "./components/social/index.js";
import { initContatti } from "./components/contatti/index.js";
import { initStats } from "./components/stats/index.js";

/** Componenti che lavorano solo sul DOM già presente (immediati). */
export function initUiComponents() {
  initHeader();
  initScrollProgress();
  initBackToTop();
  initFooter();
  initLogoReplay();
}

/** Componenti che caricano i propri dati dai JSON. */
export const initDataComponents = () =>
  Promise.allSettled([initHero(), initCurriculum(), initSocial()]).then(
    initStats,
  );

/** Componenti con form e interazione dell'utente. */
export const initFormComponents = () => initContatti();
