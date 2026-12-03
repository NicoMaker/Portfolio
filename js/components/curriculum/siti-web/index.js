import { renderSection } from "../shared/render-section.js";
import { SITI_WEB } from "./config.js";
import { sitiWebTemplate } from "./template.js";

/** Sezione Siti web (dati in data.json). */
export const initSitiWeb = () =>
  renderSection({ ...SITI_WEB, template: sitiWebTemplate });
