/* Configurazione dell'intro (avanzamento in percentuale all'avvio) */

export const LOADER = {
  selectors: {
    loader: "#loader",
    bar: "#introBar",
    num: "#introNum",
    logo: ".logo",
    heroReveal: ".hero .reveal",
  },
  /** Durata (ms) della corsa da 0% a 100% */
  duration: 2600,
  /** Durata ridotta se l'utente preferisce meno animazioni */
  reducedDuration: 200,
  /** Percentuale massima mostrata finché i dati non sono pronti */
  holdAt: 0.9,
  /** Tempo (ms) della salita della schermata prima di mostrare l'hero */
  exitTime: 800,
};
