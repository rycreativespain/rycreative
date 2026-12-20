import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import DiagnosticPage from './pages/DiagnosticPage'
import HomePage from './pages/HomePage'
import { AvisoLegalPage, CookiesPage, PrivacidadPage } from './pages/LegalPages'
import ServiceDetailPage from './pages/ServiceDetailPage'
import ServicesPage from './pages/ServicesPage'

export const routes = [
  {
    path: '/',
    title: 'Diseño web y branding para empresas | RY Creative',
    description:
      'Ayudamos a pequeñas y medianas empresas de España con diseño web, branding y software a medida, con un equipo creativo y técnico.',
    keyword: 'diseño web y branding para empresas',
    component: HomePage,
  },
  {
    path: '/servicios/',
    title: 'Servicios de diseño web y branding | RY Creative',
    description:
      'Diseño web, identidad visual y software a medida para pequeñas y medianas empresas en España. Conoce cada servicio y elige por dónde empezar.',
    keyword: 'servicios de diseño web y branding',
    component: ServicesPage,
  },
  {
    path: '/servicios/diseno-web/',
    title: 'Diseño web para empresas | RY Creative',
    description:
      'Diseñamos páginas web para pequeñas y medianas empresas en España, con una estructura clara para explicar su oferta y facilitar el contacto.',
    keyword: 'diseño web para empresas',
    component: ServiceDetailPage,
    breadcrumbs: [{ href: '/servicios/', label: 'Servicios' }, { href: '', label: 'Diseño web' }],
    content: {
      eyebrow: 'Diseño web',
      title: 'Una web clara para explicar lo que hace tu empresa',
      intro:
        'Tu web ayuda a posibles clientes a entender qué ofreces y cómo ponerse en contacto contigo. Diseñamos páginas que organizan la información de tu negocio y funcionan en móvil y escritorio.',
      sections: [
        {
          title: 'Estructura que responde a las dudas de tus clientes',
          text: 'Ordenamos las páginas y los mensajes para que quien visita tu web encuentre tus servicios, entienda cómo trabajas y sepa cuál es el siguiente paso.',
        },
        {
          title: 'Diseño y desarrollo en el mismo proceso',
          text: 'Definimos la dirección visual y construimos la web como un conjunto: contenido, navegación y componentes mantienen una misma línea.',
        },
      ],
      points: ['Arquitectura de páginas', 'Diseño adaptable', 'Desarrollo web'],
      cta: 'Cuéntanos qué necesita tu web',
    },
  },
  {
    path: '/servicios/branding/',
    title: 'Branding e identidad visual | RY Creative',
    description:
      'Creamos identidades visuales para empresas que necesitan definir cómo se presenta su marca, desde el sistema gráfico hasta sus aplicaciones.',
    keyword: 'branding e identidad visual',
    component: ServiceDetailPage,
    breadcrumbs: [{ href: '/servicios/', label: 'Servicios' }, { href: '', label: 'Branding' }],
    content: {
      eyebrow: 'Branding e identidad visual',
      title: 'Una identidad visual coherente para tu empresa',
      intro:
        'Una marca se expresa en cada punto de contacto con tus clientes. Definimos un lenguaje visual reconocible y un sistema que puedas aplicar en tu web y en tus comunicaciones.',
      sections: [
        {
          title: 'Decisiones visuales con una razón detrás',
          text: 'Trabajamos la dirección creativa, el logotipo, el color y la tipografía para que las piezas de tu marca respondan a una idea compartida.',
        },
        {
          title: 'Un sistema que puedas utilizar',
          text: 'Organizamos los recursos y sus pautas de aplicación para que tu equipo mantenga una identidad consistente en distintos formatos.',
        },
      ],
      points: ['Dirección creativa', 'Logotipo e identidad visual', 'Sistema de marca y brandbook'],
      cta: 'Cuéntanos qué necesita tu marca',
    },
  },
  {
    path: '/servicios/web-y-marca/',
    title: 'Diseño web y branding para tu negocio | RY Creative',
    description:
      'Reunimos diseño web e identidad de marca en un mismo proyecto para que la web y la comunicación de tu negocio compartan una dirección clara.',
    keyword: 'diseño web y branding',
    component: ServiceDetailPage,
    breadcrumbs: [
      { href: '/servicios/', label: 'Servicios' },
      { href: '', label: 'Web y marca' },
    ],
    content: {
      eyebrow: 'Pack web + marca',
      title: 'Web y marca, diseñadas en conjunto',
      intro:
        'Si estás poniendo en marcha un negocio o renovando cómo se presenta, puedes trabajar la web y la identidad visual en un mismo proyecto. Así, el lenguaje de la marca y la experiencia digital se definen en relación.',
      sections: [
        {
          title: 'Una dirección compartida',
          text: 'Empezamos por entender tu negocio y a quién te diriges. Esa base orienta tanto las decisiones visuales como la estructura de la web.',
        },
        {
          title: 'Del sistema de marca a la web',
          text: 'Diseñamos la identidad y la experiencia de la página como partes de un mismo trabajo, con decisiones coordinadas desde el inicio.',
        },
      ],
      points: ['Identidad visual', 'Estructura y diseño web', 'Desarrollo de la página'],
      cta: 'Hablemos del pack web + marca',
    },
  },
  {
    path: '/servicios/software-a-medida/',
    title: 'Desarrollo de software a medida | RY Creative',
    description:
      'Desarrollamos software a medida para las necesidades y procesos de pequeñas y medianas empresas en España.',
    keyword: 'desarrollo de software a medida',
    component: ServiceDetailPage,
    breadcrumbs: [
      { href: '/servicios/', label: 'Servicios' },
      { href: '', label: 'Software a medida' },
    ],
    content: {
      eyebrow: 'Software a medida',
      title: 'Software a medida para los procesos de tu empresa',
      intro:
        'Cuando las herramientas que utilizas no encajan con tu forma de trabajar, podemos diseñar y desarrollar software adaptado a los procesos de tu empresa.',
      sections: [
        {
          title: 'Primero, entender el proceso',
          text: 'Revisamos qué necesitas resolver y quién utilizará la herramienta. Con ese contexto definimos el alcance y las prioridades del producto.',
        },
        {
          title: 'Una herramienta construida para tu uso',
          text: 'Desarrollamos aplicaciones web, plataformas y sistemas internos con atención a su funcionamiento y a la experiencia de las personas que los utilizan.',
        },
      ],
      points: ['Aplicaciones web', 'Plataformas digitales', 'Sistemas internos'],
      cta: 'Cuéntanos qué proceso quieres mejorar',
    },
  },
  {
    path: '/sobre-nosotros/',
    title: 'Sobre nosotros | RY Creative',
    description:
      'Conoce al equipo de RY Creative y cómo trabajamos en desarrollo de software e identidad visual para empresas en España.',
    keyword: 'estudio de software y branding',
    component: AboutPage,
  },
  {
    path: '/contacto/',
    title: 'Contacto | RY Creative',
    description:
      'Cuéntanos qué necesita tu negocio. Contacta con RY Creative para hablar de diseño web, branding o desarrollo de software a medida.',
    keyword: 'contacto estudio de diseño web',
    component: ContactPage,
  },
  {
    path: '/diagnostico/',
    title: 'Diagnóstico web de 30 minutos | RY Creative',
    description:
      'Solicita una sesión de 30 minutos sin compromiso para revisar la web, el producto o la identidad visual de tu negocio.',
    keyword: 'diagnóstico web para empresas',
    component: DiagnosticPage,
  },
  {
    path: '/aviso-legal/',
    title: 'Aviso legal | RY Creative',
    description:
      'Consulta la información sobre la titularidad y las condiciones de uso del sitio web de RY Creative.',
    keyword: 'aviso legal RY Creative',
    component: AvisoLegalPage,
    layout: 'legal',
  },
  {
    path: '/politica-privacidad/',
    title: 'Política de privacidad | RY Creative',
    description:
      'Consulta la política de privacidad de RY Creative y la información sobre el tratamiento de datos personales.',
    keyword: 'política de privacidad',
    component: PrivacidadPage,
    layout: 'legal',
  },
  {
    path: '/politica-cookies/',
    title: 'Política de cookies | RY Creative',
    description:
      'Consulta la información sobre cookies y tecnologías similares del sitio web de RY Creative.',
    keyword: 'política de cookies',
    component: CookiesPage,
    layout: 'legal',
  },
]

export function getRoute(pathname = '/') {
  const normalizedPath =
    pathname === '/' ? '/' : `/${pathname.split('/').filter(Boolean).join('/')}/`
  return routes.find((route) => route.path === normalizedPath) ?? routes[0]
}
