import { renderFilteredSection } from "../shared/render-filtered-section.js";
import { ESPERIENZE } from "./config.js";
import { esperienzeTemplate } from "./template.js";

/** Sezione Esperienze (dati in data.json) con filtri per tipo e azienda. */
export const initEsperienze = () =>
  renderFilteredSection({
    ...ESPERIENZE,
    template: esperienzeTemplate,
    filters: [
      { label: "Tipo", get: (d) => d.ruolo },
      { label: "Azienda", get: (d) => d.azienda },
    ],
  });
