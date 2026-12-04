import { renderFilteredSection } from "../shared/render-filtered-section.js";
import { ISTRUZIONE } from "./config.js";
import { istruzioneTemplate } from "./template.js";

/** Sezione Istruzione (dati in data.json) con filtri per livello e istituto. */
export const initIstruzione = () =>
  renderFilteredSection({
    ...ISTRUZIONE,
    template: istruzioneTemplate,
    filters: [
      { label: "Livello", get: (d) => d.livello },
      { label: "Istituto", get: (d) => d.istituto },
    ],
  });
