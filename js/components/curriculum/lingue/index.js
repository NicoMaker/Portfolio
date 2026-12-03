import { renderSection } from "../shared/render-section.js";
import { LINGUE } from "./config.js";
import { lingueTemplate } from "./template.js";

/** Sezione Competenze linguistiche (dati in data.json). */
export const initLingue = () =>
  renderSection({ ...LINGUE, template: lingueTemplate });
