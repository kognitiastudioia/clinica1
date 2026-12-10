import { Applicant, FacilityPhoto, FaqItem, KanbanStage, ProcessStep, Sede, Specialist } from '../types';

export const CLINIC_CONTACT = {
  brandName: 'Clínica Integral Fortaleza',
  phoneDisplay: '+56 9 3364 5558',
  phoneHref: 'tel:+56933645558',
  whatsappNumber: '56933645558',
  whatsappDisplay: '+56 9 3364 5558',
  email: 'contacto@clinicaintegralfortaleza.cl',
  schedule: 'Orientación telefónica y presencial · Lunes a Domingo de 08:30 a 21:00 hrs',
};

export const HERO_IMAGE = {
  url: '/src/assets/images/hero_fortaleza_sanctuary_1796922326425.jpg',
  alt: 'Espacio residencial de Clínica Integral Fortaleza rodeado de jardines, árboles nativos y terraza luminosa',
};

export const SEDES_DATA: Sede[] = [
  {
    id: 'la-obra',
    name: 'Sede La Obra',
    regionCategory: 'Región Metropolitana',
    locationLabel: 'Región Metropolitana · San José de Maipo',
    commune: 'San José de Maipo',
    imageUrl: '/src/assets/images/clinica_fachada_jardin_1796923668219.jpg',
    imageAlt: 'Fachada y jardines de Clínica Integral Fortaleza en Sede La Obra con acceso en piedra y vista precordillerana',
    shortDescription:
      'Entorno precordillerano con amplios jardines nativos, aire puro y espacios diseñados para el descanso sereno y la escucha profesional.',
    fullDescription:
      'Ubicada a los pies de la precordillera en San José de Maipo, Sede La Obra ofrece una atmósfera reservada y luminosa. Su arquitectura en madera y piedra dialoga con senderos verdes para caminatas pausadas, favoreciendo la calma cotidiana y el acompañamiento personalizado.',
    totalCapacity: 14,
    occupiedSlots: 11,
    greenAreas: [
      'Parque privado de 4.200 m² con flora nativa y senderos peatonales',
      'Sector de huerta orgánica y jardinería asistida',
      'Mirador exterior bajo sombra de árboles maduros',
    ],
    restZones: [
      'Habitaciones individuales y dobles con luz natural y vista al jardín',
      'Sala de lectura silenciosa con chimenea y biblioteca',
      'Terraza techada para descanso vespertino y pausas guiadas',
    ],
    dailyCoexistence: [
      'Comedor amplio con alimentación planificada y menús equilibrados',
      'Salas privadas para sesiones individuales y encuentros familiares',
      'Espacio multifuncional para talleres de bienestar integral y movimiento suave',
    ],
    highlights: {
      surface: '520 m² construidos',
      gardenArea: '4.200 m² áreas verdes',
      environment: 'Precordillera tranquila',
    },
  },
  {
    id: 'los-guindos',
    name: 'Sede Los Guindos',
    regionCategory: 'Región Metropolitana',
    locationLabel: 'Región Metropolitana · Buin',
    commune: 'Buin',
    imageUrl: '/src/assets/images/clinica_patio_jardin_1796923668880.jpg',
    imageAlt: 'Patio interior ajardinado de Clínica Integral Fortaleza en Sede Los Guindos con pérgola sombreada y senderos verdes',
    shortDescription:
      'Casa residencial de un piso rodeada de árboles frutales, corredores sombreados y ambientes cálidos que invitan a la tranquilidad.',
    fullDescription:
      'Enclavada en un sector residencial calmo de Buin, Sede Los Guindos destaca por su accesibilidad en un solo nivel y sus extensos corredores de madera. El entorno privilegia el ritmo pausado, la privacidad y una convivencia cotidiana ordenada y respetuosa.',
    totalCapacity: 12,
    occupiedSlots: 10,
    greenAreas: [
      'Arboleda de guindos y frutales con prados cuidados',
      'Sendero de piedra natural para paseos matutinos',
      'Patio interior protegido para conversaciones tranquilas',
    ],
    restZones: [
      'Dormitorios acogedores con ventilación cruzada y vista verde',
      'Corredor perimetral con sillones de descanso',
      'Sala de estar luminosa libre de estímulos ruidosos',
    ],
    dailyCoexistence: [
      'Cocina y comedor de hogar con acompañamiento nutricional diario',
      'Salas de atención profesional y entrevistas familiares privadas',
      'Zona de actividades recreativas tranquilas y lectura',
    ],
    highlights: {
      surface: '460 m² en un nivel',
      gardenArea: '3.500 m² áreas verdes',
      environment: 'Valle sur tranquilo',
    },
  },
  {
    id: 'paine',
    name: 'Sede Paine',
    regionCategory: 'Región Metropolitana',
    locationLabel: 'Región Metropolitana · Paine',
    commune: 'Paine',
    imageUrl: '/src/assets/images/clinica_espacio_terapia_1796923668960.jpg',
    imageAlt: 'Salón luminoso de acompañamiento y convivencia cotidiana en Sede Paine con salida directa al jardín',
    shortDescription:
      'Parcela rural rodeada de praderas abiertas y pérgolas con sombra natural, pensada para procesos de bienestar con ritmo pausado.',
    fullDescription:
      'Rodeada de extensas áreas verdes en Paine, esta residencia combina la calidez de la arquitectura tradicional chilena con instalaciones clínicas discretas y confortables. Es un espacio ideal para quienes buscan distancia del ritmo urbano sin alejarse de Santiago.',
    totalCapacity: 16,
    occupiedSlots: 13,
    greenAreas: [
      'Praderas abiertas rodeadas de cipreses y vegetación consolidada',
      'Patio de terracota con pérgola de madera para encuentros al aire libre',
      'Jardín aromático de lavandas y hierbas medicinales',
    ],
    restZones: [
      'Habitaciones tranquilas orientadas al amanecer',
      'Estar de descanso con ventanales hacia la pradera',
      'Espacios reservados para lectura y pausas personales',
    ],
    dailyCoexistence: [
      'Salón de convivencia cotidiana y comedor luminoso',
      'Box de evaluación inicial y seguimiento multidisciplinario',
      'Área techada para ejercicio moderado y talleres grupales acotados',
    ],
    highlights: {
      surface: '580 m² construidos',
      gardenArea: '5.800 m² áreas verdes',
      environment: 'Entorno campestre',
    },
  },
  {
    id: 'el-monte',
    name: 'Sede El Monte',
    regionCategory: 'Región Metropolitana',
    locationLabel: 'Región Metropolitana · El Monte',
    commune: 'El Monte',
    imageUrl: '/src/assets/images/clinica_sala_orientacion_1796923667395.jpg',
    imageAlt: 'Sala privada de orientación confidencial y evaluación inicial de Clínica Integral Fortaleza en Sede El Monte',
    shortDescription:
      'Residencia contemporánea con amplios ventanales hacia jardines botánicos, pérgola exterior y espacios serenos de convivencia.',
    fullDescription:
      'Sede El Monte integra diseño contemporáneo luminoso con un cuidado paisaje botánico. Sus espacios amplios permiten sostener rutinas saludables con cercanía del equipo profesional y acompañamiento continuo para las familias.',
    totalCapacity: 12,
    occupiedSlots: 9,
    greenAreas: [
      'Jardín botánico con senderos de piedra y rincones de contemplación',
      'Pérgola sombreada para actividades cotidianas al aire libre',
      'Césped amplio rodeado de especies de bajo consumo hídrico',
    ],
    restZones: [
      'Habitaciones confortables con aislación acústica',
      'Sala de quietud y descanso vespertino',
      'Terrazas exteriores privadas con vista a los cerros',
    ],
    dailyCoexistence: [
      'Comedor integrado con cocina abierta y nutrición supervisada',
      'Oficinas de orientación confidencial y seguimiento clínico',
      'Sala de talleres expresivos, lectura y encuentro familiar',
    ],
    highlights: {
      surface: '490 m² construidos',
      gardenArea: '3.900 m² áreas verdes',
      environment: 'Valle poniente sereno',
    },
  },
  {
    id: 'limache',
    name: 'Sede Limache',
    regionCategory: 'Otras Regiones',
    locationLabel: 'Otras Regiones · Limache, Valparaíso',
    commune: 'Limache',
    imageUrl: '/src/assets/images/clinica_habitacion_serena_1796923668977.jpg',
    imageAlt: 'Habitación residencial luminosa de Clínica Integral Fortaleza en Sede Limache con ventanal hacia áreas verdes',
    shortDescription:
      'Alternativa residencial en la Región de Valparaíso con clima templado, terrazas en madera y vista abierta a colinas verdes.',
    fullDescription:
      'Pensada para personas y familias de la Quinta Región y de todo el país que prefieren un entorno costero-valle de clima benigno durante todo el año. Sede Limache ofrece vistas despejadas, terrazas soleadas y un equipo profesional cercano.',
    totalCapacity: 10,
    occupiedSlots: 8,
    greenAreas: [
      'Ladera ajardinada con especies nativas y senderos en piedra',
      'Deck panorámico de madera orientado al valle',
      'Huerto solar y espacios tranquilos al aire libre',
    ],
    restZones: [
      'Dormitorios luminosos con acceso directo a terraza exterior',
      'Sala de descanso con vista abierta hacia las colinas',
      'Rincón de lectura con iluminación natural cálida',
    ],
    dailyCoexistence: [
      'Comedor familiar con vista panorámica y menú balanceado',
      'Salas privadas para videollamadas y visitas familiares',
      'Espacio de acompañamiento diario y rutinas de bienestar',
    ],
    highlights: {
      surface: '410 m² construidos',
      gardenArea: '4.600 m² áreas verdes',
      environment: 'Clima templado de valle',
    },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Orientación inicial',
    description:
      'Escuchamos la situación de forma confidencial y resolvemos las primeras dudas de la persona o su familia sin compromiso.',
  },
  {
    number: '02',
    title: 'Evaluación del caso',
    description:
      'Nuestro equipo multidisciplinario revisa las necesidades específicas, antecedentes relevantes y las alternativas disponibles.',
  },
  {
    number: '03',
    title: 'Propuesta de acompañamiento',
    description:
      'Definimos objetivos claros, rutina diaria sugerida y la modalidad residencial o ambulatoria más adecuada para el momento actual.',
  },
  {
    number: '04',
    title: 'Apoyo y seguimiento',
    description:
      'Ejecutamos el plan de bienestar integral manteniendo comunicación fluida y orientación constante junto a la familia.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-quienes',
    question: '¿Quiénes pueden ingresar al programa residencial y ambulatorio?',
    answer:
      'Nuestros programas residencial y ambulatorio están orientados a personas adultas mayores de 18 años que requieran un acompañamiento profesional estructurado para recuperar su equilibrio y bienestar integral. En la orientación inicial confirmamos los criterios y la modalidad más conveniente según cada situación particular.',
  },
  {
    id: 'faq-regiones',
    question: '¿Puedo consultar desde otra región?',
    answer:
      'Sí, recibimos consultas de todo Chile. Realizamos orientaciones iniciales telefónicas o por videollamada para evaluar el caso, coordinar traslados si se requieren o evaluar alternativas de seguimiento ambulatorio y residencial en nuestras instalaciones.',
  },
  {
    id: 'faq-confidencial',
    question: '¿La atención es confidencial?',
    answer:
      'Sí. Toda consulta se maneja con absoluta privacidad, ética profesional y respeto desde el primer contacto. Los antecedentes compartidos durante la orientación y evaluación inicial son resguardados estrictamente por nuestro equipo.',
  },
  {
    id: 'faq-familiar',
    question: '¿Puedo consultar por un familiar?',
    answer:
      'Sí, en muchas ocasiones el primer contacto lo realiza un familiar cercano, pareja o red de apoyo. Te orientamos sobre cómo abordar la conversación, revisamos el escenario actual y te explicamos paso a paso cómo avanzar.',
  },
  {
    id: 'faq-ingreso',
    question: '¿Cómo funciona el proceso de ingreso?',
    answer:
      'Comienza con una orientación inicial confidencial para conocer la situación y resolver dudas. Luego realizamos una evaluación inicial con profesionales de la clínica, presentamos una propuesta de acompañamiento residencial o ambulatorio y coordinamos el inicio en la modalidad acordada.',
  },
];

export const KANBAN_STAGES: {
  id: KanbanStage;
  title: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: 'nueva_consulta',
    title: 'Nueva Consulta',
    shortLabel: 'Nueva Consulta',
    description: 'Solicitudes recientes desde la web o WhatsApp',
  },
  {
    id: 'orientacion_realizada',
    title: 'Orientación Inicial Realizada',
    shortLabel: 'Orientación Realizada',
    description: 'Primer contacto telefónico completado',
  },
  {
    id: 'evaluacion_profesional',
    title: 'En Evaluación Profesional',
    shortLabel: 'En Evaluación',
    description: 'Entrevista clínica y revisión de criterios',
  },
  {
    id: 'propuesta_enviada',
    title: 'Propuesta Enviada / Listo para Ingreso',
    shortLabel: 'Listo para Ingreso',
    description: 'Propuesta de acompañamiento aceptada por familia',
  },
  {
    id: 'residente_activo',
    title: 'Residente Activo',
    shortLabel: 'Residente Activo',
    description: 'Acompañamiento residencial en curso',
  },
];

const todayIso = new Date().toISOString().slice(0, 10);
const currentMonthPrefix = new Date().toISOString().slice(0, 7);

export const INITIAL_APPLICANTS: Applicant[] = [
  {
    id: 'app-101',
    code: 'CIF-2401',
    fullName: 'Matías Valenzuela Rojas',
    phone: '+56 9 7412 8830',
    inquiryFor: 'Por un familiar',
    regionComuna: 'Providencia, Región Metropolitana',
    message:
      'Consulto por mi hermano de 34 años. Buscamos orientación confidencial y un espacio tranquilo fuera de la ciudad.',
    stage: 'nueva_consulta',
    createdAt: `${todayIso}T09:15:00`,
    source: 'Formulario Web',
    recommendedSedeId: 'la-obra',
    familyContactName: 'Camila Valenzuela (Hermana)',
    familyContactPhone: '+56 9 7412 8830',
    interviewDate: '',
    notes: 'Primer contacto ingresado hoy. Familia solicita llamada después de las 15:00 hrs.',
  },
  {
    id: 'app-102',
    code: 'CIF-2402',
    fullName: 'Rodrigo Sepúlveda Moya',
    phone: '+56 9 6320 1194',
    inquiryFor: 'Por mí mismo/a',
    regionComuna: 'Viña del Mar, Valparaíso',
    message:
      'Me gustaría conocer disponibilidad en Sede Limache y requisitos para evaluación inicial esta semana.',
    stage: 'nueva_consulta',
    createdAt: `${todayIso}T10:40:00`,
    source: 'WhatsApp',
    recommendedSedeId: 'limache',
    familyContactName: 'Patricia Moya (Madre)',
    familyContactPhone: '+56 9 8851 2033',
    interviewDate: '',
    notes: 'Consulta directa por disponibilidad en Quinta Región. Prefiere contacto por WhatsApp.',
  },
  {
    id: 'app-103',
    code: 'CIF-2398',
    fullName: 'Fernanda Bustos Alarcón',
    phone: '+56 9 9184 5520',
    inquiryFor: 'Por un familiar',
    regionComuna: 'Ñuñoa, Región Metropolitana',
    message:
      'Necesitamos orientación para acompañar a nuestro padre en un proceso residencial de descanso y contención.',
    stage: 'orientacion_realizada',
    createdAt: `${currentMonthPrefix}-06T16:20:00`,
    source: 'Formulario Web',
    recommendedSedeId: 'los-guindos',
    familyContactName: 'Fernanda Bustos (Hija)',
    familyContactPhone: '+56 9 9184 5520',
    interviewDate: `${todayIso}T16:30`,
    notes: 'Orientación telefónica realizada (25 min). Se explicaron criterios de ingreso y horarios de visita familiar.',
  },
  {
    id: 'app-104',
    code: 'CIF-2395',
    fullName: 'Cristóbal Herrera Fuentes',
    phone: '+56 9 8209 4417',
    inquiryFor: 'Por un familiar',
    regionComuna: 'Concepción, Biobío',
    message:
      'Viajamos desde Concepción buscando alternativas en Región Metropolitana con áreas verdes amplias.',
    stage: 'evaluacion_profesional',
    createdAt: `${currentMonthPrefix}-04T11:10:00`,
    source: 'Formulario Web',
    recommendedSedeId: 'paine',
    familyContactName: 'Eduardo Herrera (Padre)',
    familyContactPhone: '+56 9 9450 3182',
    interviewDate: `${todayIso}T17:00`,
    notes: 'Evaluación inicial agendada por videollamada con psicóloga clínica y médico general.',
  },
  {
    id: 'app-105',
    code: 'CIF-2391',
    fullName: 'Ignacio Muñoz Paredes',
    phone: '+56 9 5731 9045',
    inquiryFor: 'Por mí mismo/a',
    regionComuna: 'Las Condes, Región Metropolitana',
    message:
      'Solicito coordinar propuesta de acompañamiento residencial para iniciar proceso durante la próxima semana.',
    stage: 'evaluacion_profesional',
    createdAt: `${currentMonthPrefix}-03T14:50:00`,
    source: 'WhatsApp',
    recommendedSedeId: 'el-monte',
    familyContactName: 'Lorena Paredes (Cónyuge)',
    familyContactPhone: '+56 9 7782 6190',
    interviewDate: `${todayIso}T18:15`,
    notes: 'Primera entrevista presencial completada en buen ánimo. Pendiente revisión médica complementaria.',
  },
  {
    id: 'app-106',
    code: 'CIF-2387',
    fullName: 'Sebastián Araya Cordero',
    phone: '+56 9 6842 3309',
    inquiryFor: 'Por un familiar',
    regionComuna: 'La Serena, Coquimbo',
    message:
      'Agradecemos la propuesta enviada para Sede La Obra. Confirmamos coordinación de ingreso.',
    stage: 'propuesta_enviada',
    createdAt: `${currentMonthPrefix}-02T10:05:00`,
    source: 'Formulario Web',
    recommendedSedeId: 'la-obra',
    familyContactName: 'Marcela Cordero (Madre)',
    familyContactPhone: '+56 9 6842 3309',
    interviewDate: `${todayIso}T11:30`,
    notes: 'Propuesta de acompañamiento aprobada. Habitación individual reservada en Sede La Obra.',
  },
  {
    id: 'app-107',
    code: 'CIF-2382',
    fullName: 'Gonzalo Tapia Olivares',
    phone: '+56 9 7104 9281',
    inquiryFor: 'Por un familiar',
    regionComuna: 'Maipú, Región Metropolitana',
    message: 'Proceso iniciado satisfactoriamente junto a equipo multidisciplinario.',
    stage: 'residente_activo',
    createdAt: `${currentMonthPrefix}-01T09:00:00`,
    source: 'Registro Manual',
    recommendedSedeId: 'paine',
    familyContactName: 'Verónica Olivares (Esposa)',
    familyContactPhone: '+56 9 7104 9281',
    interviewDate: `${currentMonthPrefix}-01T10:00`,
    notes: 'Residente activo desde inicio de mes. Buena adaptación a rutinas al aire libre y seguimiento semanal con familia.',
  },
  {
    id: 'app-108',
    code: 'CIF-2384',
    fullName: 'Andrea Morales Díaz',
    phone: '+56 9 8932 1476',
    inquiryFor: 'Por mí mismo/a',
    regionComuna: 'Quilpué, Valparaíso',
    message: 'Ingreso en Sede Limache con seguimiento semanal.',
    stage: 'residente_activo',
    createdAt: `${currentMonthPrefix}-02T15:30:00`,
    source: 'Formulario Web',
    recommendedSedeId: 'limache',
    familyContactName: 'Jorge Morales (Hermano)',
    familyContactPhone: '+56 9 8120 7743',
    interviewDate: `${currentMonthPrefix}-02T16:00`,
    notes: 'Participa activamente en talleres de bienestar integral y caminatas matutinas.',
  },
];

export const SPECIALISTS_DATA: Specialist[] = [
  {
    id: 'esp-vargas',
    name: 'Dr. Alejandro Vargas',
    role: 'Médico Psiquiatra · Dirección Clínica',
    category: 'Medicina y Psiquiatría',
    experienceYears: 16,
    modality: 'Presencial y teleorientación',
    imageUrl: '/src/assets/images/especialista_psiquiatra_1796924937680.jpg',
    imageAlt: 'Retrato del Dr. Alejandro Vargas, médico psiquiatra de Clínica Integral Fortaleza en su consulta',
    bio: 'Encargado de la supervisión clínica integral y de las evaluaciones iniciales, diseñando propuestas de acompañamiento respetuosas de la historia y ritmo de cada adulto.',
    focusAreas: [
      'Evaluación inicial multidisciplinaria',
      'Regulación emocional y descanso',
      'Seguimiento médico en modalidad residencial y ambulatoria',
    ],
  },
  {
    id: 'esp-lagos',
    name: 'Ps. Camila Lagos',
    role: 'Psicóloga Clínica · Evaluación y Psicoterapia',
    category: 'Psicología y Familia',
    experienceYears: 11,
    modality: 'Presencial y teleorientación',
    imageUrl: '/src/assets/images/especialista_psicologa_1796924938100.jpg',
    imageAlt: 'Retrato de la psicóloga clínica Camila Lagos junto a una ventana con vista al jardín',
    bio: 'Especialista en procesos terapéuticos individuales y contención emocional, acompañando la transición hacia hábitos saludables y vínculos cotidianos más serenos.',
    focusAreas: [
      'Entrevistas de orientación confidencial',
      'Acompañamiento psicoterapéutico individual',
      'Fortalecimiento de herramientas personales',
    ],
  },
  {
    id: 'esp-morales',
    name: 'Dra. Isabel Morales',
    role: 'Médico General · Salud Integral',
    category: 'Medicina y Psiquiatría',
    experienceYears: 13,
    modality: 'Presencial en sedes',
    imageUrl: '/src/assets/images/especialista_medicina_1796924938653.jpg',
    imageAlt: 'Retrato de la Dra. Isabel Morales, médico general de Clínica Integral Fortaleza',
    bio: 'Vela por el bienestar físico preventivo, la estabilidad del descanso y la coordinación clínica cotidiana tanto para residentes como en controles ambulatorios.',
    focusAreas: [
      'Control médico preventivo y nutricional',
      'Cuidado del sueño y vitalidad física',
      'Coordinación de exámenes y seguimiento',
    ],
  },
  {
    id: 'esp-gutierrez',
    name: 'Lorena Gutiérrez',
    role: 'Especialista en Orientación Familiar',
    category: 'Psicología y Familia',
    experienceYears: 14,
    modality: 'Presencial y teleorientación todo Chile',
    imageUrl: '/src/assets/images/especialista_familia_1796924938703.jpg',
    imageAlt: 'Retrato de Lorena Gutiérrez, especialista en orientación familiar y acompañamiento a redes de apoyo',
    bio: 'Guía el primer contacto de madres, padres y familiares de todo Chile, entregando claridad sobre criterios de ingreso y fortaleciendo la comunicación en el hogar.',
    focusAreas: [
      'Orientación inicial para familiares',
      'Reuniones periódicas de seguimiento familiar',
      'Planificación de continuidad ambulatoria',
    ],
  },
  {
    id: 'esp-munoz',
    name: 'Patricio Muñoz',
    role: 'Terapeuta Ocupacional · Bienestar Cotidiano',
    category: 'Bienestar y Cuidado',
    experienceYears: 9,
    modality: 'Presencial en sedes',
    imageUrl: '/src/assets/images/especialista_terapeuta_1796924938228.jpg',
    imageAlt: 'Retrato de Patricio Muñoz, terapeuta ocupacional en el jardín de Clínica Integral Fortaleza',
    bio: 'Diseña rutinas diarias significativas, talleres en contacto con la naturaleza y actividades expresivas orientadas a recuperar el equilibrio y la autonomía.',
    focusAreas: [
      'Estructuración de rutinas saludables',
      'Talleres de huerta, movimiento y calma',
      'Reinversión del tiempo libre y proyectos personales',
    ],
  },
  {
    id: 'esp-valdes',
    name: 'Mateo Valdés',
    role: 'Enfermero · Coordinación Residencial',
    category: 'Bienestar y Cuidado',
    experienceYears: 10,
    modality: 'Presencial 24/7 en sedes',
    imageUrl: '/src/assets/images/especialista_coordinador_1796924938898.jpg',
    imageAlt: 'Retrato de Mateo Valdés, coordinador de cuidado residencial de Clínica Integral Fortaleza',
    bio: 'Coordina los equipos de cuidado continuo en nuestras sedes residenciales, asegurando un ambiente cercano, respetuoso y atento a las necesidades diarias de cada persona.',
    focusAreas: [
      'Supervisión de cuidados cotidianos',
      'Acogida cálida al ingreso residencial',
      'Comunicación oportuna con equipo médico y familias',
    ],
  },
];

export const FACILITY_GALLERY: FacilityPhoto[] = [
  {
    id: 'gal-portada-residencia',
    title: 'Casa principal, jardines y piscina al aire libre',
    category: 'Portada · Entorno residencial',
    imageUrl: '/assets/aistudio/foto-3_71eeb97e.jpeg',
    imageAlt: 'Vista frontal de la casa principal de Clínica Integral Fortaleza rodeada de palmeras, áreas verdes y piscina exterior',
    description:
      'Nuestra casa principal rodeada de áreas verdes, palmeras y piscina exterior. Un entorno amplio, luminoso y reservado que invita al descanso sereno y al acompañamiento integral lejos del ritmo urbano.',
  },
  {
    id: 'gal-panoramica-parque',
    title: 'Vista panorámica del parque y áreas verdes',
    category: 'Áreas verdes',
    imageUrl: '/assets/aistudio/foto-2_a53bdf21.jpeg',
    imageAlt: 'Vista panorámica de las instalaciones de Clínica Integral Fortaleza con piscina, prados verdes y arboleda',
    description:
      'Extensos prados naturales, árboles maduros y espacios abiertos para caminatas matutinas y momentos de tranquilidad al aire libre.',
  },
  {
    id: 'gal-acceso-jardin',
    title: 'Fachada acogedora y jardín delantero',
    category: 'Entorno residencial',
    imageUrl: '/assets/aistudio/foto-5_bd07a6f9.jpeg',
    imageAlt: 'Fachada en ladrillo y madera de Clínica Integral Fortaleza con bancas y jardines',
    description:
      'Arquitectura cálida en madera y ladrillo frente a jardines cuidados y bancas exteriores pensadas para conversaciones pausadas.',
  },
  {
    id: 'gal-piscina-descanso',
    title: 'Zona de descanso junto a la piscina',
    category: 'Áreas verdes',
    imageUrl: '/assets/aistudio/foto-1_c3f768cb.jpeg',
    imageAlt: 'Sector exterior de estar junto a la piscina y arboleda en Clínica Integral Fortaleza',
    description:
      'Área exterior soleada junto a la piscina y la arboleda, ideal para pausas guiadas, lectura y descanso cotidiano.',
  },
  {
    id: 'gal-tinaja-relajacion',
    title: 'Tinaja de madera y rincón de relajación',
    category: 'Bienestar y cuidado',
    imageUrl: '/assets/aistudio/foto-4_5ae2424d.jpeg',
    imageAlt: 'Tinaja de madera al aire libre rodeada de vegetación en Clínica Integral Fortaleza',
    description:
      'Espacio exterior equipado con tinaja de madera rodeada de vegetación para momentos de calma física y relajación.',
  },
  {
    id: 'gal-porche-terraza',
    title: 'Porche techado y terraza de estar',
    category: 'Zonas de descanso',
    imageUrl: '/assets/aistudio/foto-6_d8ebbc4e.jpeg',
    imageAlt: 'Porche techado con farol cálido y asientos exteriores en Clínica Integral Fortaleza',
    description:
      'Terraza cubierta con iluminación cálida y asientos cómodos para disfrutar el entorno verde durante todo el año.',
  },
  {
    id: 'gal-arquitectura-palmeras',
    title: 'Ventanales luminosos entre palmeras',
    category: 'Entorno residencial',
    imageUrl: '/assets/aistudio/foto-7_d77652e4.jpeg',
    imageAlt: 'Detalle exterior de dos pisos con ventanales amplios entre hojas de palmera en Clínica Integral Fortaleza',
    description:
      'Ventanales amplios y detalles constructivos cálidos que integran la luz natural y el paisaje en cada ambiente interior.',
  },
  {
    id: 'gal-salon-jardin',
    title: 'Salón interior con salida directa al jardín',
    category: 'Convivencia cotidiana',
    imageUrl: '/assets/aistudio/foto-9_6a208e65.jpeg',
    imageAlt: 'Salón interior revestido en madera con gran ventanal hacia el jardín en Clínica Integral Fortaleza',
    description:
      'Ambiente interior revestido en madera con acceso directo al jardín, conectando la calidez del hogar con la naturaleza exterior.',
  },
  {
    id: 'gal-corredor-madera',
    title: 'Corredor interior en madera y luz natural',
    category: 'Convivencia cotidiana',
    imageUrl: '/assets/aistudio/foto-10_ff54c1c9.jpeg',
    imageAlt: 'Corredor interior con cielo abovedado en madera natural y salida a terraza',
    description:
      'Pasillo principal con vigas y revestimiento en madera natural que comunica las áreas comunes y espacios de descanso.',
  },
  {
    id: 'gal-sector-posterior',
    title: 'Sector posterior, anexos y estacionamiento',
    category: 'Entorno residencial',
    imageUrl: '/assets/aistudio/foto-11_31ef0217.jpeg',
    imageAlt: 'Vista posterior de la residencia y áreas de estacionamiento privado sobre prado verde',
    description:
      'Acceso privado con estacionamiento cómodo y edificaciones anexas rodeadas de praderas para visitas y traslados discretos.',
  },
  {
    id: 'gal-praderas-arboleda',
    title: 'Praderas y arboleda del recinto',
    category: 'Áreas verdes',
    imageUrl: '/assets/aistudio/foto-8_d6972a4d.jpeg',
    imageAlt: 'Entorno natural de árboles altos y praderas abiertas en Clínica Integral Fortaleza',
    description:
      'Extenso paisaje de árboles altos y praderas abiertas que aseguran privacidad, silencio y aire puro durante cada jornada.',
  },
];



