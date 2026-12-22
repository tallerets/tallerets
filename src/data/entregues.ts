// src/data/entregues.ts
// Text d'entrega de caixes, calendari i samarretes, i avís de la fira.
// Es fa servir a /botiga i /per-emportar (ca i es): edita'l només aquí.
// Si canvies la data, canvia-la també als Payment Links de Stripe.
export const textEntrega = {
  ca: 'Compra ara · recollida o enviament a partir del 10 de gener',
  es: 'Compra ahora · recogida o envío a partir del 10 de enero',
}

// L'avís de la fira s'amaga sol a partir d'aquest moment.
export const fiFira = '2026-12-30T20:30:00+01:00'

export const avisFira = {
  ca: {
    titol: "Estem a la Fira d'Economia Social i Solidària",
    quan: "Fins al dia 30, d'11 a 20:30 h",
    samarretes: { text: 'Vine a per les teves samarretes o', enllac: "encarrega-les per WhatsApp", missatge: "Hola! M'agradaria encarregar una samarreta" },
    caixes: { text: 'Vine a per les teves caixes o', enllac: 'encarrega-les per WhatsApp', missatge: "Hola! M'agradaria encarregar una caixa de manualitats" },
  },
  es: {
    titol: 'Estamos en la Feria de Economía Social y Solidaria',
    quan: 'Hasta el día 30, de 11 a 20:30 h',
    samarretes: { text: 'Ven a por tus camisetas o', enllac: 'encárgalas por WhatsApp', missatge: '¡Hola! Me gustaría encargar una camiseta' },
    caixes: { text: 'Ven a por tus cajas o', enllac: 'encárgalas por WhatsApp', missatge: '¡Hola! Me gustaría encargar una caja de manualidades' },
  },
}
