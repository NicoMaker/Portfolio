/**
 * Nicola Marano Portfolio - Sistema di traduzione automatica IT/EN
 * -----------------------------------------------------------------
 * - Al primo accesso rileva la lingua del dispositivo (navigator.language)
 *   e traduce l'intera pagina di conseguenza.
 * - Se l'utente sceglie una lingua, la preferenza viene salvata in
 *   localStorage e mantenuta su TUTTE le pagine del sito.
 * - La traduzione usa "Google Website Translator", pilotato in automatico:
 *   l'interfaccia di Google è nascosta e sostituita dal selettore IT/EN.
 *
 * Da includere in OGNI pagina .html con <script type="module">.
 * CSS: css/components/language-switcher/index.css
 *
 * Moduli (uno per funzione):
 *   config.js         costanti e liste
 *   storage.js        lettura/scrittura preferenza (localStorage)
 *   detect.js         rilevamento lingua del dispositivo
 *   cookie.js         cookie "googtrans"
 *   language.js       lingua attiva, cambio lingua, API globale
 *   google.js         caricamento del traduttore di Google
 *   switcher.js       selettore IT / EN
 *   protect.js        contenuti da non tradurre
 */
import { initLanguage, exposeApi } from "./language.js";
import { buildLanguageSwitcher } from "./switcher.js";
import {
  protectNonTranslatableContent,
  watchDynamicContent,
} from "./protect.js";
import { scheduleGoogleTranslate } from "./google.js";

/* Lingua e cookie subito, prima che lo script di Google venga caricato */
initLanguage();
exposeApi();

function init() {
  protectNonTranslatableContent();
  buildLanguageSwitcher();
  watchDynamicContent();
  scheduleGoogleTranslate();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
