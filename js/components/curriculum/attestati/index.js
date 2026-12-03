import { renderSection } from "../shared/render-section.js";
import { ATTESTATI } from "./config.js";
import { attestatiTemplate } from "./template.js";

/** Sezione Attestati (dati in data.json). */
export const initAttestati = () =>
  renderSection({ ...ATTESTATI, template: attestatiTemplate });
