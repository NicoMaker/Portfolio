import { $ } from "../../shared/dom/selectors.js";
import { FOOTER } from "./config.js";
import { currentYear } from "./year.js";

/** Footer: scrive l'anno corrente nel copyright. */
export const initFooter = () =>
  ($(FOOTER.yearSelector).textContent = currentYear());
