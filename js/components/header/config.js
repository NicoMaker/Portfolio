/* Configurazione dell'header (menu mobile + scrollspy) */

export const HEADER = {
  selectors: {
    links: "nav a",
    nav: "#menu",
    hamburger: "#hamburger",
    backdrop: "#menuBackdrop",
    sections: "main section",
  },
  /** Fascia centrale dello schermo in cui una sezione risulta "attiva" */
  spyMargin: "-45% 0px -50% 0px",
  /** Da qui in su il menu è quello desktop (stesso breakpoint del CSS) */
  desktopQuery: "(min-width: 1001px)",
  /** Etichette (accessibilità) del pulsante hamburger */
  labels: { open: "Apri menu", close: "Chiudi menu" },
};
