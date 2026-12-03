import { $ } from "../../../shared/dom/selectors.js";
import { CAPTCHA } from "./config.js";
import { generateCode } from "./state.js";
import { drawCaptcha } from "./draw.js";

export { isCaptchaValid } from "./state.js";

/** Genera e disegna un nuovo captcha sul canvas. */
export const renderCaptcha = () =>
  drawCaptcha($(CAPTCHA.selectors.canvas), generateCode());

/** Prima visualizzazione + pulsante "ricarica". */
export function initCaptcha() {
  renderCaptcha();
  $(CAPTCHA.selectors.refresh).onclick = renderCaptcha;
}
