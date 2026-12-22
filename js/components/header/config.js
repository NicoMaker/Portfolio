/* Configurazione dell'header (menu mobile + scrollspy) */

export const HEADER = {
  selectors: {
    links: "nav a",
    nav: "#menu",
    hamburger: "#hamburger",
    backdrop: "#menuBackdrop",
    sections: "main section",
  },
  /** Altezza (frazione dello schermo) oltre la quale una sezione è "attiva" */
  spyLine: 0.4,
  /** ...ma mai più in basso di così (px), per gli schermi molto alti */
  spyMax: 240,
  /** Sotto questi pixel di scroll si è in cima: resta attiva Home */
  topOffset: 80,
  /** Da qui in su il menu è quello desktop (stesso breakpoint del CSS) */
  desktopQuery: "(min-width: 1001px)",
  /** Etichette (accessibilità) del pulsante hamburger */
  labels: { open: "Apri menu", close: "Chiudi menu" },
};
