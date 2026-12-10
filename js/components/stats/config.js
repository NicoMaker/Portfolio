/* Riquadro dei numeri totali sotto l'hero: ordine, etichette e icone */

export const STATS = {
  selector: "#stats",
  title: "portfolio.stats",
  items: [
    { id: "competenze", label: "Competenze", icon: "bx-code-block" },
    { id: "esperienze", label: "Esperienze", icon: "bx-briefcase" },
    { id: "istruzione", label: "Percorsi di studio", icon: "bx-book" },
    { id: "attestati", label: "Attestati", icon: "bx-medal" },
    { id: "sites", label: "Siti web", icon: "bx-laptop" },
    { id: "linguistiche", label: "Lingue", icon: "bx-globe" },
  ],
  /** Durata (ms) dell'animazione dei numeri da 0 al totale */
  countUp: 1200,
};
