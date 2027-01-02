const unsplash = (id, width = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const navItems = [
  { label: 'Inicio', href: '#inicio' },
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
    title: 'Desarrollo de software a medida',
    shortTitle: 'Software a medida',
    description:
      'Web apps, plataformas y sistemas internos que resuelven problemas reales y están preparados para crecer con tu negocio.',
    tags: 'Producto · Web app · Sistemas',
    icons: ['code'],
    color: '#E5C9D7',
    tabColor: '#C58CDB',
    image: unsplash('photo-1551288049-bebda4e38f71', 900),
    imageAlt: 'Dashboard de software con métricas y gráficos en una pantalla',
    fallback: 'software',
    label: 'PLATAFORMA / DEMO',
  },
  {
    id: 'branding',
    number: '02',
    code: 'BRANDING',
    title: 'Identidad visual y branding',
    shortTitle: 'Branding',
    description:
      'Creamos sistemas de marca con estrategia, logotipo y una identidad visual coherente para que tu negocio se reconozca y crezca.',
    tags: 'Estrategia · Identidad visual · Brandbook',
    icons: ['pen'],
    color: '#C7D6EB',
    tabColor: '#83A6CE',
    image: unsplash('photo-1541462608143-67571c6738dd', 900),
    imageAlt: 'Papelería y piezas impresas de un sistema de identidad visual',
    fallback: 'identity',
    label: 'SISTEMA DE MARCA',
  },
  {
    id: 'complete-business',
    number: '03',
    code: 'PACK COMPLETO',
    title: 'Todo tu negocio, en una misma dirección',
    shortTitle: 'Pack completo',
    description:
      'Unimos software a medida y branding en una solución integral: producto digital e identidad visual pensados para funcionar como un solo negocio.',
    tags: 'Software · Branding · Experiencia digital',
    icons: ['code', 'pen'],
    color: '#FCE9F0',
    tabColor: '#C58CDB',
    image: unsplash('photo-1559028012-481c04fa702d', 900),
    imageAlt: 'Diseño de producto digital junto a un sistema visual de marca',
    fallback: 'ui',
    label: 'PRODUCTO + MARCA',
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
    id: 'jose-miguel-bandera-express',
    quote:
      '“Necesitábamos mucho más que una tienda online: nuestras operaciones combinan pedidos, logística y ventas de alimentos, electrodomésticos y otros productos, y el proceso tenía que funcionar sin fricciones. RY Creative entendió toda la operación y construyó una plataforma sólida, a medida y fácil de gestionar. Hoy tenemos un sistema robusto que nos permite trabajar con más control, agilidad y capacidad de crecimiento.”',
    name: 'José Miguel',
    role: 'CEO · Bandera Express',
    initials: 'JM',
    image: '/Jose.png',
    imageAlt: 'Retrato de José Miguel, CEO de Bandera Express',
  },
]

export const aboutPeople = [
  {
    id: 'yasdiel',
    name: 'Yasdiel Alejandro',
    role: 'Desarrollador de software y diseño web',
    contribution:
      'Desarrollador de software, diseñador web y matemático con amplia experiencia transformando ideas complejas en productos digitales útiles, sólidos y preparados para crecer.',
    initials: 'YA',
    image: '/Yasdiel.png',
    imageAlt: 'Retrato de Yasdiel Alejandro, responsable de desarrollo y diseño web en RY Creative',
    links: [],
  },
  {
    id: 'rocio',
    name: 'Rocío Reyes',
    role: 'Diseñadora gráfica y dirección creativa',
    contribution:
      'Diseñadora gráfica enfocada en construir identidades memorables y sistemas visuales coherentes que comunican con precisión, transmiten personalidad y hacen crecer la presencia de una marca.',
    initials: 'RR',
    image: '/Rocio.png',
    imageAlt: 'Retrato de Rocío Reyes, responsable de identidad visual y dirección creativa en RY Creative',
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
  'Software a medida',
  'Branding e identidad visual',
  'Producto digital',
  'Estrategia de marca',
]
