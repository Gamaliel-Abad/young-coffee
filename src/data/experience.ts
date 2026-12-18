/**
 * Experiencia del establecimiento.
 * Fuente: Contexto_negocio.md §7.
 */

export interface ExperienceFeature {
  name: string;
  value: string;
}

export interface Environment {
  id: string;
  name: string;
  description: string;
}

export const experience: {
  spaceConcept: string;
  features: ExperienceFeature[];
  environments: Environment[];
} = {
  spaceConcept:
    'YOUNG COFFEE combina una estética minimalista y editorial con elementos gráficos de inspiración urbana. El espacio está diseñado para sentirse cómodo, creativo y relajado.',
  features: [
    { name: 'Capacidad', value: '28 personas' },
    { name: 'Mesas', value: 'Mesas individuales y compartidas' },
    { name: 'Barra', value: 'Barra de preparación de café' },
    { name: 'Wi-Fi', value: 'Gratuito para clientes' },
    { name: 'Enchufes', value: 'Disponibles en algunas mesas' },
    { name: 'Música', value: 'Indie, alternative, lo-fi y soul' },
    { name: 'Iluminación', value: 'Cálida y ambiental' },
    { name: 'Accesibilidad', value: 'Acceso a nivel de calle' },
    { name: 'Estacionamiento', value: 'No contamos con estacionamiento propio' },
    { name: 'Mascotas', value: 'Se permiten mascotas pequeñas en el área exterior' },
  ],
  environments: [
    {
      id: 'study-mode',
      name: 'Study Mode',
      description:
        'Un espacio tranquilo para estudiar, leer o trabajar mientras disfrutas de tu bebida favorita.',
    },
    {
      id: 'coffee-friends',
      name: 'Coffee & Friends',
      description:
        'Mesas para compartir una conversación, reunirte con amigos o pasar un buen rato.',
    },
    {
      id: 'creative-corner',
      name: 'Creative Corner',
      description:
        'Un pequeño espacio para actividades creativas, lectura, ilustración y encuentros de la comunidad.',
    },
  ],
};
