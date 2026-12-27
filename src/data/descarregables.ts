// src/data/descarregables.ts
// Productes digitals de la botiga (secció «Descarregables»).
// Edita-ho només aquí: ho fan servir botiga.astro i es/botiga.astro.
//
// Com funciona cada descarregable:
// - El PDF va a public/descarregues/<codi-secret>/ (no s'enllaça enlloc).
// - Pàgina de descàrrega: src/pages/descarrega/<nom>-<codi-secret>.astro (noindex).
// - El Payment Link de Stripe, en pagar, redirigeix a aquesta pàgina.

type Text = { ca: string; es: string }

export interface Descarregable {
  id: string
  nom: Text
  preu: string
  descripcio: Text
  imatges: string[]
  href: string // Payment Link de Stripe
  nou?: boolean // etiqueta «Novetat»
}

export const descarregables: Descarregable[] = [
  {
    id: 'visionboard-2027',
    nom: { ca: 'Kit per fer el visionboard 2027', es: 'Kit para hacer el visionboard 2027' },
    preu: '5€',
    descripcio: {
      ca: "8 làmines per imprimir per tancar el 2026 i imaginar el 2027: què ens quedem i què deixem enrere, el meu dia ideal, petites coses per començar i el calendari 2027. Il·lustrat i imatges per Noordenoor_, sense IA, 100%.",
      es: '8 láminas para imprimir para cerrar el 2026 e imaginar el 2027: lo que nos quedamos y lo que dejamos atrás, mi día ideal, pequeñas cosas para empezar y el calendario 2027. Ilustrado e imágenes por Noordenoor_, sin IA, 100%.',
    },
    imatges: ['/img/visionboard-1.webp', '/img/visionboard-2.webp', '/img/visionboard-3.webp', '/img/visionboard-4.webp'],
    href: 'https://buy.stripe.com/28E28tgJD2rJ8rIgoZ7N61L',
    nou: true,
  },
]
