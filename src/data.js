const unsplash = (id, width = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Diagnóstico', href: '#diagnostico' },
  { label: 'Trabajo reciente', href: '#trabajo' },
  { label: 'Testimonio', href: '#testimonio' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Quiénes somos', href: '#quienes-somos' },
  { label: 'Contacto', href: '#contacto' },
]

export const studioConfig = {
  availability: '[TODO: trimestre actual]',
  phone: '[TODO: teléfono real]',
  foundingYear: '[TODO: año de fundación]',
}

export const heroMetrics = {
  revenue: '[TODO: ingresos reales]',
  projects: '[TODO: proyectos reales]',
}

export const heroImages = {
  identity: unsplash('photo-1561070791-2526d30994b5', 900),
  stationery: unsplash('photo-1541462608143-67571c6738dd', 900),
}

export const services = [
  {
    id: 'software',
    number: '01',
    code: 'SOFTWARE',
    title: 'Desarrollo de Software a Medida',
    shortTitle: 'Software a medida',
    description:
      'Web apps, plataformas y sistemas internos que resuelven problemas reales y están preparados para crecer con tu negocio.',
    tags: 'Producto · Web app · Sistemas',
    icon: 'code',
    color: '#E5C9D7',
    tabColor: '#C58CDB',
    image: unsplash('photo-1551288049-bebda4e38f71', 900),
    imageAlt: 'Dashboard de software con métricas y gráficos en una pantalla',
    fallback: 'software',
    label: 'PLATAFORMA / DEMO',
  },
  {
    id: 'logos',
    number: '02',
    code: 'LOGOTIPO',
    title: 'Diseño de Logotipos',
    shortTitle: 'Logotipos',
    description:
      'Marcas que se reconocen en un segundo. Diseñamos logotipos con concepto, oficio y una lógica que perdura.',
    tags: 'Naming · Marca · Aplicación',
    icon: 'pen',
    color: '#C7D6EB',
    tabColor: '#83A6CE',
    image: unsplash('photo-1626785774573-4b799315345d', 900),
    imageAlt: 'Bocetos de logotipos y exploraciones tipográficas sobre papel',
    fallback: 'logo',
    label: 'MARCA / ESTUDIO',
  },
  {
    id: 'identity',
    number: '03',
    code: 'IDENTIDAD',
    title: 'Identidad Visual & Brandbooks',
    shortTitle: 'Identidad visual',
    description:
      'Sistemas gráficos, paletas, tipografía y manuales para que tu marca se aplique con coherencia en cada punto de contacto.',
    tags: 'Estrategia · Sistema · Brandbook',
    icon: 'book',
    color: '#FCE9F0',
    tabColor: '#C58CDB',
    image: unsplash('photo-1541462608143-67571c6738dd', 900),
    imageAlt: 'Papelería y piezas impresas de un sistema de identidad visual',
    fallback: 'identity',
    label: 'BRAND SYSTEM / 05',
  },
  {
    id: 'uiux',
    number: '04',
    code: 'UI / UX',
    title: 'Diseño UI/UX & Design Systems',
    shortTitle: 'UI/UX',
    description:
      'Interfaces claras y sistemas de diseño documentados para que producto, diseño y desarrollo hablen el mismo idioma.',
    tags: 'Research · UI kit · Tokens',
    icon: 'grid',
    color: '#E5C9D7',
    tabColor: '#83A6CE',
    image: unsplash('photo-1559028012-481c04fa702d', 900),
    imageAlt: 'Diseñador trabajando en wireframes e interfaces digitales',
    fallback: 'ui',
    label: 'DESIGN SYSTEM / 12',
  },
]

export const painPoints = [
  {
    id: 'idea',
    number: '01',
    tag: 'SOFTWARE',
    title: 'De la idea al producto',
    text: 'Tienes la idea, pero todavía no has encontrado la forma de convertirla en un producto digital.',
    icon: 'cube',
    color: '#FCE9F0',
    rotate: '-2.4deg',
    offset: 'lg:mt-3',
  },
  {
    id: 'product',
    number: '02',
    tag: 'PRODUCTO',
    title: 'Una experiencia a la altura',
    text: 'Tu software funciona, aunque la experiencia de usuario ya no está a la altura de lo que vendes.',
    icon: 'cursor',
    color: '#C7D6EB',
    rotate: '2.1deg',
    offset: 'lg:-mt-2',
  },
  {
    id: 'brand',
    number: '03',
    tag: 'IDENTIDAD',
    title: 'Una marca que evolucione',
    text: 'Tu marca creció, pero el logo y el sistema visual se quedaron tres pasos atrás.',
    icon: 'compass',
    color: '#E5C9D7',
    rotate: '-1.5deg',
    offset: 'lg:mt-5',
  },
  {
    id: 'system',
    number: '04',
    tag: 'SISTEMA',
    title: 'Coherencia en cada pieza',
    text: 'Cada pieza de tu identidad se diseñó por separado. Falta un sistema que las ordene.',
    icon: 'layers',
    color: '#FCE9F0',
    rotate: '2.8deg',
    offset: 'lg:mt-1',
  },
]

export const projects = [
  {
    id: 'atlas',
    number: '01',
    name: 'Atlas',
    category: 'Plataforma de operaciones',
    year: '[TODO: año real]',
    tags: ['Web app', 'Design system'],
    image: unsplash('photo-1558655146-d09347e92766', 1200),
    imageAlt: 'Interfaz de una plataforma digital en una pantalla de computadora',
    fallback: 'software',
    color: '#C7D6EB',
    note: 'Una operación compleja, convertida en una experiencia simple.',
    conceptual: false,
    provisionalNote: '[TODO: capturas reales / confirmar si es proyecto real o conceptual]',
  },
  {
    id: 'aluna',
    number: '02',
    name: 'Aluna',
    category: 'Identidad visual',
    year: '[TODO: año real]',
    tags: ['Logotipo', 'Brandbook'],
    image: unsplash('photo-1600508774634-4e11d34730e2', 1200),
    imageAlt: 'Piezas de papelería y branding sobre una mesa de trabajo',
    fallback: 'identity',
    color: '#E5C9D7',
    note: 'Un sistema de marca cálido, preciso y hecho para durar.',
    conceptual: false,
    provisionalNote: '[TODO: capturas reales / confirmar si es proyecto real o conceptual]',
  },
  {
    id: 'cauce',
    number: '03',
    name: 'Cauce',
    category: 'Portal de clientes',
    year: '[TODO: año real]',
    tags: ['UI/UX', 'Frontend'],
    image: unsplash('photo-1581291518857-4e27b48ff24e', 1200),
    imageAlt: 'Diseñador de producto revisando una interfaz en su escritorio',
    fallback: 'ui',
    color: '#C58CDB',
    note: 'Menos fricción para el usuario. Más claridad para el negocio.',
    conceptual: false,
    provisionalNote: '[TODO: capturas reales / confirmar si es proyecto real o conceptual]',
  },
]

export const testimonials = [
  {
    id: 'carla-mendez',
    quote:
      '“RY CREATIVE no diseñó solo nuestra plataforma: ordenó la forma en que pensamos el producto. Hoy tenemos un sistema que escala y una marca que, por fin, se siente nuestra.”',
    name: 'Carla Méndez',
    role: '[TODO: cargo y empresa]',
    initials: 'CM',
    verification: '[TODO: confirmar testimonio real, foto y empresa]',
  },
]

export const aboutPeople = [
  {
    id: 'yasdiel',
    name: 'Yasdiel',
    role: 'Desarrollo y producto',
    contribution: 'Convierte ideas complejas en productos digitales claros y útiles.',
    initials: 'YA',
    image: '[TODO: ruta de la foto de Yasdiel]',
    imageAlt: 'Retrato de Yasdiel, responsable de desarrollo y producto de RY Creative',
    links: [],
  },
  {
    id: 'cofundadora',
    name: '[TODO: nombre de mi esposa]',
    role: 'Identidad visual y dirección creativa',
    contribution: 'Da forma a sistemas visuales con intención y coherencia.',
    initials: '?',
    image: '[TODO: ruta de la foto de mi esposa]',
    imageAlt:
      'Retrato de [TODO: nombre de mi esposa], responsable de identidad visual y dirección creativa',
    links: [],
  },
]

export const processSteps = [
  {
    number: '01',
    title: 'Escuchar',
    text: 'Entendemos el negocio, el contexto y lo que realmente necesita resolverse.',
  },
  {
    number: '02',
    title: 'Definir',
    text: 'Acordamos alcance, arquitectura y dirección visual antes de abrir el editor.',
  },
  {
    number: '03',
    title: 'Diseñar',
    text: 'Prototipos, identidad y sistema de componentes. Todo probado, iterado y documentado.',
  },
  {
    number: '04',
    title: 'Construir',
    text: 'Código limpio, revisiones constantes y foco en performance y accesibilidad.',
  },
  {
    number: '05',
    title: 'Lanzar',
    text: 'Salida a producción, traspaso de documentación y acompañamiento real.',
  },
]

export const marqueeItems = [
  'Desarrollo Web & Software',
  'Diseño de Logotipos',
  'Sistemas de Identidad Visual',
  'Brandbooks',
  'Diseño UI/UX',
]
