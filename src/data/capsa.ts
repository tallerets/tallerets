// Capsa regal "Una pausa per crear": dades compartides per la pàgina /capsa,
// /es/capsa i la targeta de la botiga.
// PER EDITAR: preus, enllaços de Stripe (href) i la llista de tallers.

export const capsaLinks = {
  un: '', // TODO: Payment Link Stripe · capsa 1 taller (40€)
  dos: '', // TODO: Payment Link Stripe · capsa 2 tallers (75€)
}

export const capsaImatges = ['/img/capsa/capsa-caixes.jpg', '/img/capsa/llibret.jpg']

export const capsa = {
  ca: {
    titol: 'Capsa regal «Una pausa per crear»',
    seo: 'Capsa regal de tallers creatius a Barcelona: 12 tallers per escollir',
    desc: "Regala una experiència creativa: una capsa amb 12 tallers per escollir (pintura, brodat, cianotípia, collage...) a l'Espai Tallerets, a Sants. Per a 1 o 2 persones.",
    intro:
      "Un taller creatiu per desconnectar de pantalles i fer coses amb les mans! A dins de la capsa hi ha un llibret amb dotze tallers creatius: la persona que la rep tria el que més li agradi i ve a fer-lo a l'Espai Tallerets.",
    opcions: [
      { id: 'un', nom: 'Capsa per a 1 taller', preu: '40€', detall: 'Un taller de 2 hores per a una persona.' },
      { id: 'dos', nom: 'Capsa per a 2 tallers', preu: '75€', detall: 'Dos tallers, o un mateix taller per a dues persones.' },
    ],
    boto: 'La vull',
    botoSenseLink: 'Demana-la',
    entrega: "La pots recollir a Tallerets (Sants) o te la fem arribar a casa per correu amb un petit cost d'enviament: ho tries en pagar.",
    tallersTitol: 'Els 12 tallers per escollir',
    tallers: [
      { nom: 'Pintura en tèxtil', text: 'Pintura tèxtil sobre una bossa de cotó (o la teva pròpia roba de cotó).' },
      { nom: 'Pintura en fang', text: 'Pintem un test de fang per decorar les teves plantes.' },
      { nom: 'Pintura en vidre', text: "Donem una nova vida a un pot de vidre: portaespelmes, pot per als llapis i molt més." },
      { nom: 'Pintura en llenç', text: "Colors, formes i tècniques d'il·lustració sobre un llenç." },
      { nom: 'Fotobrodat', text: 'Intervenim una fotografia amb brodat, sobre paper i tèxtil.' },
      { nom: 'Iniciació al brodat', text: 'Els punts bàsics del brodat i maneres de crear amb fil.' },
      { nom: 'Iniciació al tapís', text: 'Els bàsics del tapís, sense normes i al teu ritme.' },
      { nom: 'Collage', text: 'Paper, textures, fotografies, paraules i colors per a una composició única.' },
      { nom: 'Visionboard', text: 'Un collage amb els teus desitjos per tenir-los sempre presents.' },
      { nom: 'Cianotípia', text: 'Imatges en blau que apareixen amb el sol, com per art de màgia.' },
      { nom: 'Diari creatiu', text: "Escriptura, dibuix i collage per fer del teu diari un hàbit creatiu." },
      { nom: 'Fanzine', text: 'Ens endinsem en el món del fanzine i en fem un de propi.' },
    ],
    comTitol: 'Com funciona?',
    com: [
      'Compra la capsa i regala-la (o regala-te-la!).',
      'Obre-la i tria el teu taller preferit del llibret.',
      'Escriu a hola@tallerets.com o al 623 951 815 per triar dia i hora, i digues el codi que trobaràs al revers de la capsa.',
      'Vine a crear a l\'Espai Tallerets!',
    ],
    detallsTitol: 'Què has de saber',
    detalls: [
      'Tallers de 2 hores per a adults i joves a partir de 12 anys.',
      'No cal experiència ni cap habilitat: la idea és passar una bona estona creant.',
      'Tot el material inclòs, amb acompanyament durant tot el taller.',
      "A l'Espai Tallerets: C/ Antoni de Capmany, 71, local F, Sants (Barcelona).",
      "Vàlida durant 6 mesos des del dia de la compra, en horari confirmat prèviament amb l'espai.",
    ],
    condicions: 'Totes les condicions a',
    il: 'Il·lustració de @santscel',
    dubtes: 'Tinc dubtes',
  },
  es: {
    titol: 'Caja regalo «Una pausa per crear»',
    seo: 'Caja regalo de talleres creativos en Barcelona: 12 talleres para elegir',
    desc: 'Regala una experiencia creativa: una caja con 12 talleres para elegir (pintura, bordado, cianotipia, collage...) en el Espai Tallerets, en Sants. Para 1 o 2 personas.',
    intro:
      '¡Un taller creativo para desconectar de las pantallas y hacer cosas con las manos! Dentro de la caja hay un librito con doce talleres creativos: quien la recibe elige el que más le guste y viene a hacerlo al Espai Tallerets.',
    opcions: [
      { id: 'un', nom: 'Caja para 1 taller', preu: '40€', detall: 'Un taller de 2 horas para una persona.' },
      { id: 'dos', nom: 'Caja para 2 talleres', preu: '75€', detall: 'Dos talleres, o un mismo taller para dos personas.' },
    ],
    boto: 'La quiero',
    botoSenseLink: 'Pídela',
    entrega: 'Puedes recogerla en Tallerets (Sants) o te la enviamos a casa por correo con un pequeño coste de envío: lo eliges al pagar.',
    tallersTitol: 'Los 12 talleres para elegir',
    tallers: [
      { nom: 'Pintura en textil', text: 'Pintura textil sobre una bolsa de algodón (o tu propia ropa de algodón).' },
      { nom: 'Pintura en barro', text: 'Pintamos una maceta de barro para decorar tus plantas.' },
      { nom: 'Pintura en vidrio', text: 'Damos nueva vida a un bote de cristal: portavelas, bote para lápices y mucho más.' },
      { nom: 'Pintura en lienzo', text: 'Colores, formas y técnicas de ilustración sobre un lienzo.' },
      { nom: 'Fotobordado', text: 'Intervenimos una fotografía con bordado, sobre papel y textil.' },
      { nom: 'Iniciación al bordado', text: 'Los puntos básicos del bordado y formas de crear con hilo.' },
      { nom: 'Iniciación al tapiz', text: 'Lo básico del tapiz, sin normas y a tu ritmo.' },
      { nom: 'Collage', text: 'Papel, texturas, fotografías, palabras y colores para una composición única.' },
      { nom: 'Visionboard', text: 'Un collage con tus deseos para tenerlos siempre presentes.' },
      { nom: 'Cianotipia', text: 'Imágenes en azul que aparecen con el sol, como por arte de magia.' },
      { nom: 'Diario creativo', text: 'Escritura, dibujo y collage para hacer de tu diario un hábito creativo.' },
      { nom: 'Fanzine', text: 'Nos adentramos en el mundo del fanzine y hacemos uno propio.' },
    ],
    comTitol: '¿Cómo funciona?',
    com: [
      'Compra la caja y regálala (¡o regálatela!).',
      'Ábrela y elige tu taller favorito del librito.',
      'Escribe a hola@tallerets.com o al 623 951 815 para elegir día y hora, e indica el código que encontrarás en el reverso de la caja.',
      '¡Ven a crear al Espai Tallerets!',
    ],
    detallsTitol: 'Lo que debes saber',
    detalls: [
      'Talleres de 2 horas para adultos y jóvenes a partir de 12 años.',
      'No hace falta experiencia ni ninguna habilidad: la idea es pasar un buen rato creando.',
      'Todo el material incluido, con acompañamiento durante todo el taller.',
      'En el Espai Tallerets: C/ Antoni de Capmany, 71, local F, Sants (Barcelona).',
      'Válida durante 6 meses desde el día de la compra, en horario confirmado previamente con el espacio.',
    ],
    condicions: 'Todas las condiciones en',
    il: 'Ilustración de @santscel',
    dubtes: 'Tengo dudas',
  },
}
