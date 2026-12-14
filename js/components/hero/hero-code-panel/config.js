import { jsonUrl } from "../../../shared/utils/paths.js";

/* Configurazione del pannello "codice" dell'hero */

export const CODE_PANEL = {
  json: jsonUrl("components/hero/hero-code-panel/data.json"),
  selectors: {
    body: "#heroCodeBody",
    tabs: ".code-tabs",
    nav: ".code-nav",
    panel: ".code",
  },
  mobileQuery: "(max-width:480px)",
  /** Ritardo (ms) tra un carattere e l'altro */
  charDelay: { mobile: 6, desktop: 10 },
  /** Oltre queste righe il pannello passa alla versione compatta */
  compactAfterLines: 14,
  /** Pausa (ms) a file completo, prima del successivo */
  endPause: 1400,
  /** Pausa più lunga se il file è stato scelto a mano */
  manualPause: 6000,
  /** Pixel percorsi con le frecce su/giù */
  scrollStep: 60,
  /** Trascinamento minimo (px) per cambiare file */
  swipeMin: 40,
};
