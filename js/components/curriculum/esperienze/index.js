import { renderSection } from "../shared/render-section.js";
import { ESPERIENZE } from "./config.js";
import { esperienzeTemplate } from "./template.js";

/** Sezione Esperienze (dati in data.json). */
export const initEsperienze = () =>
  renderSection({ ...ESPERIENZE, template: esperienzeTemplate });
