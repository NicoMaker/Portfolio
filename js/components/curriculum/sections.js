import { initAttestati } from "./attestati/index.js";
import { initLingue } from "./lingue/index.js";
import { initEsperienze } from "./esperienze/index.js";
import { initIstruzione } from "./istruzione/index.js";
import { initCompetenze } from "./competenze/index.js";
import { initSitiWeb } from "./siti-web/index.js";

/** Elenco delle sezioni del curriculum, nell'ordine in cui vengono avviate. */
export const SECTIONS = [
  initAttestati,
  initLingue,
  initEsperienze,
  initIstruzione,
  initCompetenze,
  initSitiWeb,
];
