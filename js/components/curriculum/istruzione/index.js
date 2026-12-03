import { renderSection } from "../shared/render-section.js";
import { ISTRUZIONE } from "./config.js";
import { istruzioneTemplate } from "./template.js";

/** Sezione Istruzione (dati in data.json). */
export const initIstruzione = () =>
  renderSection({ ...ISTRUZIONE, template: istruzioneTemplate });
