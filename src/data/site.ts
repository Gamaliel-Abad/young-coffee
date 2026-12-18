/**
 * Identidad, contenido institucional y SEO de YOUNG COFFEE.
 * Fuente: Contexto_negocio.md (§1, §2, §11, §13).
 *
 * Datos ficticios de prototipo: validar con el negocio antes de publicar.
 */

export const site = {
  name: 'YOUNG COFFEE',
  shortName: 'Young Coffee',
  category: 'Cafetería de especialidad y bebidas artesanales',
  slogan: 'Café, creatividad y conexión.',
  foundedYear: 2024,
  businessType: 'Cafetería independiente',
  audience: 'Adolescentes, universitarios y jóvenes profesionistas',
  ageRange: '16 a 30 años',
  location: 'Copilco, Coyoacán, Ciudad de México',
  influenceArea: 'Ciudad Universitaria, Copilco y alrededores de la UNAM',
  serviceMode: 'Consumo en establecimiento y pedidos para llevar',
  valueProposition: 'No solo vendemos café. Creamos un espacio para que las ideas sucedan.',
  purpose:
    'Crear un espacio accesible y creativo donde las personas puedan disfrutar del café, desarrollar sus ideas y conectar con otras personas.',
  mainMessage: 'Un buen café puede ser el comienzo de una gran idea.',
  /** Mensajes comerciales del documento (§2). */
  brandMessages: [
    'Tu pausa favorita del día.',
    'Buen café, buenas ideas.',
    'Un espacio para crear, conectar y disfrutar.',
    'Haz una pausa. Encuentra inspiración.',
    'Tu café, tu ritmo, tu espacio.',
  ],
  shortDescription:
    'YOUNG COFFEE es una cafetería pensada para quienes disfrutan el café, las buenas ideas y los espacios que inspiran. Un lugar para estudiar, trabajar, conversar o simplemente disfrutar de una bebida preparada al momento.',
  longDescription: [
    'Creemos que una buena taza de café puede ser el comienzo de algo extraordinario. YOUNG COFFEE nació con la idea de crear un espacio donde el café y la creatividad se encuentren.',
    'Somos una cafetería independiente que combina bebidas preparadas con ingredientes de calidad, un ambiente relajado y una identidad fresca. Queremos que cada visita sea una oportunidad para desconectarte de la rutina, compartir ideas y disfrutar de algo diferente.',
    'Ya sea que vengas por tu café de todos los días, una tarde de estudio o una conversación con amigos, aquí siempre hay un lugar para ti.',
  ],
  story: [
    'YOUNG COFFEE comenzó en 2024 como una pequeña iniciativa de dos amigos universitarios que compartían una misma inquietud: encontrar un espacio donde disfrutar buen café sin la formalidad de las cafeterías tradicionales.',
    'Inspirados por la cultura universitaria, la música, el diseño y las comunidades creativas, decidieron crear una cafetería con personalidad propia.',
    'Lo que comenzó como una idea entre clases se convirtió en un punto de encuentro para estudiantes, artistas, emprendedores y amantes del café.',
  ],
  differentiators: [
    'Bebidas preparadas al momento con ingredientes seleccionados.',
    'Recetas propias que combinan café, chocolate, vainilla y sabores de temporada.',
    'Un espacio cómodo para estudiar, trabajar y convivir.',
    'Ambiente joven con música, diseño y una identidad visual reconocible.',
    'Precios accesibles para estudiantes y jóvenes profesionistas.',
    'Promociones especiales para la comunidad universitaria.',
    'Atención cercana y sin formalidades innecesarias.',
  ],
  seo: {
    title: 'YOUNG COFFEE | Cafetería en Copilco, cerca de CU',
    description:
      'Descubre YOUNG COFFEE, una cafetería en Copilco cerca de Ciudad Universitaria. Disfruta café, frappés, bebidas especiales y un espacio para estudiar y conectar.',
    primaryKeyword: 'Cafetería en Copilco',
    keywords: [
      'Cafetería cerca de Ciudad Universitaria',
      'Café cerca de la UNAM',
      'Cafetería para estudiar en Copilco',
      'Café para llevar en Coyoacán',
      'Frappés en Copilco',
      'Iced Latte cerca de CU',
      'Cafetería para estudiantes en CDMX',
    ],
  },
} as const;
