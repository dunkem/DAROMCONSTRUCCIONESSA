import React, { useEffect, useState } from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  Carousel,
  Button,
  Image,
  Badge,
  Accordion
} from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import {
  FaCheckCircle,
  FaBuilding,
  FaVials,
  FaHandshake,
  FaWhatsapp,
  FaGoogle,
  FaStar,
  FaMapMarkerAlt,
  FaTruck,
  FaIndustry,
  FaAward,
  FaUsers,
  FaHeadset,
  FaLayerGroup,
  FaShieldAlt,
  FaClipboardCheck,
  FaClock,
  FaInfoCircle,
  FaPlay
} from 'react-icons/fa';
import {
  CONTACT_INFO,
  SEDES,
  SITE_URL,
  ENABLE_ISO_9001_HORMIGON,
  getWhatsAppUrl,
  trackLeadConversion
} from '../config/daromConfig';
import './Home.css';
import portada from './portada.webp';

// --------------------------------------------------------
// DATOS ESTÁTICOS Y CONTENIDO GEO / SEO
// --------------------------------------------------------
const services = [
  {
    src: '/card-hormigon.webp',
    title: 'HORMIGÓN ELABORADO Y BOMBEO',
    description:
      'Hormigones H-8 a H-47, RDC y especiales bajo Reglamento CIRSOC 200 vigente e IRAM 1666. Control en laboratorio propio DAROM LAB y servicio de bombeo con flota propia de 11 bombas.',
    features: [
      'Laboratorio propio DAROM LAB (7 y 28 días)',
      'Flota propia de 11 bombas (plumas y estacionarias)',
      'Pesada electrónica, precinto y GPS',
      'Cemento Loma Negra y respaldo CADHE'
    ],
    backup: { text: 'ALIADO ESTRATÉGICO', logo: '/logolomanegra.png' },
    link: '/services/hormigon/'
  },
  {
    src: '/card-materiales.webp',
    title: 'MATERIALES GRUESOS Y ACOPIO',
    description:
      'Corralón mayorista con precios por volumen, acopio programado y flota propia de hidrogrúas para viviendas desde cero, obras particulares, edificios e industrias en Zona Sur y La Plata.',
    features: [
      'Hierro Acindar, cemento Loma Negra y áridos',
      'Hidrófugos Sika/Weber y ladrillos cerámicos',
      'Acopio programado por etapa de obra',
      'Entregas con flota propia y seguimiento'
    ],
    link: '/services/materiales/'
  },
  {
    src: '/card-suelos.webp',
    title: 'ESTUDIO Y MOVIMIENTO DE SUELOS',
    description:
      'Ingeniería geotécnica bajo CIRSOC 401 y preparación integral del terreno con maquinaria pesada propia, aporte de tosca y nivelación láser.',
    features: [
      'Sondeos SPT (ASTM D 1586) y cota segura',
      'Excavación, desmonte y suelo seleccionado',
      'Aporte de tosca y compactación mecánica controlada',
      'Nivelación topográfica láser'
    ],
    link: '/services/suelos/'
  },
  {
    src: '/card-pisos.webp',
    title: 'PISOS INDUSTRIALES DRM 360™',
    description:
      'Sistema llave en mano 4 en 1 para naves y centros logísticos: unificamos suelo, hormigón con macrofibra SikaFiber-48 y llaneado mecánico.',
    features: [
      'Suelo + Hormigón + Ejecución en 1 firma',
      'Refuerzo estructural SikaFiber®-48',
      'Nivelación láser de alta planicidad',
      'Garantía escrita unificada FullCover™'
    ],
    backup: { text: 'TECNOLOGÍA SIKA', logo: '/LOGOSIKA.png' },
    link: '/services/pisos/'
  }
];

const obraIntegralPains = [
  {
    icon: FaShieldAlt,
    title: 'Responsabilidad Técnica Única (Sin Culpa Cruzada)',
    description:
      'Cuando intervienen suelero, hormigonera, bomba alquilada y corralón por separado, cualquier desvío genera reclamos cruzados. En Darom SA respaldamos toda la cadena desde la tosca hasta la estructura.'
  },
  {
    icon: FaClock,
    title: 'Sincronización de Obra sin Cuadrillas Ociosas',
    description:
      'Coordinamos desde una misma mesa operativa la descarga previa de hierro/mallas, el posicionamiento de la bomba y la llegada de mixers con GPS dentro de los horarios estrictos de cada barrio o municipio.'
  },
  {
    icon: FaClipboardCheck,
    title: 'Flota Propia y Documentación al Día',
    description:
      'Simplificá semanas de trámites administrativos presentando una sola carpeta corporativa de ART, seguros de flota y Seguridad e Higiene para toda la etapa pesada de tu obra.'
  },
  {
    icon: FaLayerGroup,
    title: 'Acopio Inteligente sin Saturar el Lote',
    description:
      'Congelá condiciones comerciales por volumen y recibí el hierro, cemento, ladrillos y áridos de forma escalonada según avanza la fundación, estructura y mampostería.'
  }
];

const featuredProducts = [
  {
    src: '/mathidrofugosika20l.jpg',
    name: 'Hidrófugo Sika 20 Lts',
    category: 'Impermeabilizantes',
    price: 'Consultar por volumen',
    link: '/services/materiales/'
  },
  {
    src: '/matlad12.jpg',
    name: 'Ladrillo Hueco 12x18x33',
    category: 'Mampostería',
    price: 'Consultar por pallet',
    link: '/services/materiales/'
  },
  {
    src: '/matbolsonarena.jpg',
    name: 'Arena / Áridos en Bolsón o Granel',
    category: 'Áridos',
    price: 'Consultar por obra',
    link: '/services/materiales/'
  },
  {
    src: '/matcementoloma50kg.jpg',
    name: 'Cemento Loma Negra 50 kg',
    category: 'Cementos',
    price: 'Consultar por volumen',
    link: '/services/materiales/'
  }
];

const suppliers = [
  // Marcas líderes de materiales comercializadas
  { src: '/logolomanegra.png', alt: 'Cemento Loma Negra - Marca comercializada' },
  { src: '/LOGOSIKA.png', alt: 'Sika Argentina - Aditivos e impermeabilizantes' },
  { src: '/logoacindarofi.png', alt: 'Red Acindar - Hierros y aceros estructurales' },
  { src: '/logoweber.png', alt: 'Weber Saint-Gobain - Morteros y revoques' },
  { src: '/logofanelli.png', alt: 'Cerámica Fanelli - Ladrillos cerámicos' },
  { src: '/logoctibor.png', alt: 'Cerámica Ctibor - Ladrillos cerámicos' },

  // Constructoras y empresas de infraestructura que confían en Darom
  { src: '/logoaubasa.png', alt: 'AUBASA Autopistas de Buenos Aires - Cliente infraestructura' },
  { src: '/dycasalogo.jpg', alt: 'DyCASA / IEB Construcciones - Empresa constructora' },
  { src: '/logoeleprint.png', alt: 'Constructora Eleprint S.A.' },
  { src: '/logo varsovia.jpg', alt: 'Grupo Varsovia - Infraestructura y obra civil' },
  { src: '/LOGOTECMA.PNG', alt: 'Constructora Tecma' },
  { src: '/logodafre.jpg', alt: 'Constructora Dafre S.A.' },
  { src: '/logogoldir.png', alt: 'Goldir Arquitectura y Construcción' },
  { src: '/logopfisterer.png', alt: 'Pfisterer Argentina - Ingeniería y obras civiles' }
];

const testimonios = [
  {
    text: 'Los mejores! Compré todo el hierro, ladrillos, materiales para mi casa, llené la platea y 3 losas de hormigón de ellos, todo 10 puntos! Se destaca la atención, los productos y el servicio de entrega!',
    author: 'Pablo Laurito',
    project: 'Obra Integral - Casa desde Cero',
    rating: 5
  },
  {
    text: 'Excelente experiencia. Muy organizado, con seguimiento GPS del trayecto del camión, y el conductor, súper amable y muy colaborativo para facilitar la descarga. Recomiendo!',
    author: 'Sebastian Leis',
    project: 'Hormigón Elaborado con Seguimiento GPS',
    rating: 5
  },
  {
    text: 'Excelente atención y logística. Fueron puntuales y organizados. Salió perfecto el trabajo, volveremos a contratarlos seguramente.',
    author: 'Construcciones La Plata',
    project: 'Empresa Constructora',
    rating: 5
  },
  {
    text: 'Super puntuales y están siempre al contacto con vos! Ya hormigonamos unas 6 veces y siempre llegaron en horario, un lujo!',
    author: 'Ricardo Ramos',
    project: 'Cliente Recurrente - Múltiples Coladas',
    rating: 5
  },
  {
    text: 'La atención y la comunicación con sus clientes es impecable. Destaco la predisposición permanente al servicio de la resolución de problemas. Muy recomendable.',
    author: 'Arq. De los Santos',
    project: 'Dirección de Obra y Arquitectura',
    rating: 5
  },
  {
    text: 'Muy buena atención. Eficaces y rapidez. Y sobre todo puntualidad y calidad. Excelente logística para una buena atención a sus clientes. Gracias…',
    author: 'Sebastian Godoy',
    project: 'Empresa Constructora',
    rating: 5
  },
  {
    text: 'Excelente desde la atención del vendedor hasta la logística. Muy profesionales! Recomiendo. Compromiso y Puntualidad eso genera la confianza!',
    author: 'Adriana Rosende',
    project: 'Obra Residencial',
    rating: 5
  },
  {
    text: 'Los super recomiendo. Tan amables desde el inicio de compra hasta el fin de obra. Te asesoran en todo y te responden todas tus dudas sin problemas. Gracias Darom.',
    author: 'Carina Zeiss',
    project: 'Vivienda Particular',
    rating: 5
  },
  {
    text: 'Excelente servicio de atención, no demoran las entregas, y hay seguimiento de los pedidos. Respuesta inmediata siempre y asesoramiento sobre materiales. Muy conforme!',
    author: 'Leonardo Yanson',
    project: 'Abastecimiento de Materiales',
    rating: 5
  },
  {
    text: 'Excelente servicio, cumplieron con los tiempos y todo lo pactado. Quiero destacar la buena predisposición y atención de Guillermo y su impecable programación. Los recomiendo!',
    author: 'Laura Scandroglio',
    project: 'Obra y Programación Logística',
    rating: 5
  },
  {
    text: 'Empresa muy profesional. Excelente atención y cumplimiento de lo pautado. La recomiendo.',
    author: 'Magda Cibei',
    project: 'Cliente Particular',
    rating: 5
  }
];

const stats = [
  { value: '45+', label: 'Años de Trayectoria', icon: FaAward },
  { value: '3000+', label: 'Obras Abastecidas', icon: FaBuilding },
  { value: '3M+', label: 'm² Ejecutados', icon: FaIndustry },
  { value: '60+', label: 'Especialistas en Equipo', icon: FaUsers }
];

const homeFaqs = [
  {
    question: '¿Qué etapas de una obra resuelve Darom SA como proveedor integral?',
    answer:
      'Cubrimos toda la etapa pesada y estructural desde cota cero con infraestructura propia: 1) Estudio geotécnico (CIRSOC 401, SPT Norma ASTM D 1586) y movimiento de suelos con aporte de tosca y compactación mecánica controlada; 2) Hormigón elaborado certificado (H-8 a H-47, RDC y especiales) con servicio de bombeo con flota propia de 11 bombas (plumas y estacionarias); 3) Materiales gruesos de construcción por volumen con acopio programado (hierro Acindar, cemento Loma Negra, hidrófugos Sika/Weber, ladrillos cerámicos, mallas, viguetas y áridos); y 4) Pisos industriales llave en mano DRM 360™.'
  },
  {
    question: '¿Comercializan materiales de terminación como grifería, sanitarios, pintura o electricidad?',
    answer:
      'No. En Darom SA nos especializamos exclusivamente en obra gruesa, ingeniería de suelos y estructuras de hormigón para viviendas completas desde cero, obras particulares, edificios y naves industriales. No comercializamos materiales de terminación (grifería, sanitarios, pintura, cerámicas, pisos residenciales de interior ni materiales eléctricos).'
  },
  {
    question: '¿Cómo se verifica la calidad y resistencia real del hormigón entregado en obra?',
    answer:
      'Cada despacho sale de nuestra planta en PITEC (Florencio Varela) con ticket de pesada electrónica automatizada, precinto de seguridad inviolable y monitoreo GPS. Además, nuestro laboratorio propio DAROM LAB realiza muestreo en planta y en obra, moldeando y curando probetas bajo normas IRAM 1524 e IRAM 1546 para ensayar resistencia a compresión a 7 y 28 días en prensa mecánica UTEST UTC-4712 con calibración metrológica anual.'
  },
  {
    question: '¿En qué localidades de Zona Sur y Gran La Plata operan y dónde están sus sedes?',
    answer:
      'Contamos con Oficina Comercial en el Edificio Downtown Greenville (Calle 152 N° 6352, Guillermo E. Hudson) y Planta Industrial en el Parque Industrial y Tecnológico de Florencio Varela (PITEC). Abastecemos de forma directa obras en Hudson, Berazategui, Florencio Varela, Quilmes, La Plata, City Bell, Gonnet, Ensenada, Avellaneda, Lanús, Lomas de Zamora, Almirante Brown y CABA Sur / Puerto Madero.'
  },
  {
    question: '¿Qué ventaja tiene contratar suelo, hormigón y materiales gruesos en un solo proveedor?',
    answer:
      'Unificar la obra gruesa evita reclamos cruzados entre el suelero, la hormigonera y la bomba, reduce tiempos muertos de cuadrillas gracias a la coordinación logística integrada, agiliza el ingreso a cualquier obra o parque industrial con flota propia y documentación (ART y seguros) al día, y permite fijar condiciones comerciales mediante acopio programado por etapas.'
  }
];

const homePageSchema = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: 'Darom SA | Hormigón Elaborado, Suelos, Pisos Industriales y Materiales en Zona Sur',
      description:
        'Proveedor integral de obra gruesa en Zona Sur GBA y La Plata desde 1978: estudio y movimiento de suelos, hormigón elaborado certificado (DAROM LAB), flota propia de 11 bombas, pisos industriales DRM 360™ y materiales por volumen.',
      about: { '@id': `${SITE_URL}/#organization` }
    },
    {
      '@type': 'ItemList',
      name: 'Unidades de Negocio de Obra Gruesa - Darom SA',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Hormigón Elaborado Certificado y Servicio de Bombeo',
          url: `${SITE_URL}/services/hormigon/`
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Abastecimiento por Volumen y Acopio de Materiales Gruesos',
          url: `${SITE_URL}/services/materiales/`
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Estudio Geotécnico y Movimiento de Suelos',
          url: `${SITE_URL}/services/suelos/`
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Pisos Industriales Llave en Mano DRM 360™',
          url: `${SITE_URL}/services/pisos/`
        }
      ]
    },
    {
      '@type': 'FAQPage',
      mainEntity: homeFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    }
  ]
});

// --------------------------------------------------------
// COMPONENTES REUTILIZABLES
// --------------------------------------------------------
const GoogleRatingBadge = () => (
  <div className="d-flex justify-content-center w-100 mt-4">
    <a
      href="#reviews"
      className="d-inline-flex align-items-center text-decoration-none py-2 px-4 shadow-lg bg-white rounded-pill"
      style={{ transition: 'transform 0.2s', width: 'auto', whiteSpace: 'nowrap' }}
    >
      <FaGoogle className="text-danger me-2" size={20} />
      <div className="d-flex align-items-center mx-2 border-end border-secondary border-opacity-25 pe-3">
        <span className="fw-bold fs-5 me-1" style={{ color: '#212529' }}>
          {CONTACT_INFO.googleRating}
        </span>
        <FaStar className="text-warning" size={18} />
      </div>
      <span className="small ms-2 fw-bold" style={{ color: '#495057' }}>
        {CONTACT_INFO.googleReviewsLabel}
      </span>
    </a>
  </div>
);

const ServiceCard = ({ service }) => (
  <Card className="home-service-card shadow-lg h-100 border-0">
    <div className="service-image-container position-relative">
      <Card.Img
        variant="top"
        src={service.src}
        width="680"
        height="380"
        alt={service.title}
        loading="lazy"
        decoding="async"
        className="service-img"
      />
      {service.backup && (
        <div className="backup-badge bg-white p-2 rounded shadow-sm d-flex flex-column align-items-center">
          <small className="text-dark fw-bold mb-1" style={{ fontSize: '0.65rem' }}>
            {service.backup.text}
          </small>
          <img
            src={service.backup.logo}
            width="90"
            height="25"
            alt={service.backup.text}
            loading="lazy"
            decoding="async"
            style={{ maxHeight: '25px' }}
          />
        </div>
      )}
    </div>
    <Card.Body className="d-flex flex-column position-relative p-4" style={{ zIndex: 10 }}>
      <Card.Title as="h3" className="h5 fw-bold mb-3">
        {service.title}
      </Card.Title>
      <Card.Text className="flex-grow-1 text-muted small">{service.description}</Card.Text>

      <ul className="service-features list-unstyled small mb-4 border-top pt-3">
        {service.features?.map((feature, idx) => (
          <li key={idx} className="mb-2 d-flex align-items-center text-dark">
            <FaCheckCircle className="text-danger me-2 flex-shrink-0" size={14} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Button
        as={Link}
        to={service.link}
        variant="outline-danger"
        className="w-100 mt-auto fw-bold py-2 shadow-sm"
      >
        VER ESPECIFICACIONES
      </Button>
    </Card.Body>
  </Card>
);

const ProductCard = ({ product }) => (
  <Card className="product-card text-center h-100 shadow-sm border-0">
    <div className="overflow-hidden">
      <Card.Img
        variant="top"
        src={product.src}
        width="300"
        height="300"
        alt={`${product.name} - Abastecimiento de obra Darom SA`}
        loading="lazy"
        decoding="async"
        className="product-img p-3"
      />
    </div>
    <Card.Body className="d-flex flex-column p-4">
      <Badge bg="danger" className="mb-3 align-self-center">
        {product.category}
      </Badge>
      <Card.Title as="h3" className="h6 fw-bold mb-3">
        {product.name}
      </Card.Title>
      <div className="product-price mb-3 small">
        <strong className="text-dark">Condición: </strong>
        <strong className="text-danger">{product.price}</strong>
      </div>
      <Link to={product.link} className="mt-auto text-decoration-none">
        <Button variant="outline-dark" size="sm" className="w-100 fw-bold py-2">
          COTIZAR POR VOLUMEN
        </Button>
      </Link>
    </Card.Body>
  </Card>
);

const StatsCard = ({ stat }) => {
  const IconComponent = stat.icon;
  return (
    <div className="text-center text-white p-3">
      <IconComponent size={48} className="mb-3 text-danger opacity-75" />
      <div className="display-6 fw-bold mb-2">{stat.value}</div>
      <p className="mb-0 opacity-90 text-uppercase tracking-wider" style={{ fontSize: '0.9rem' }}>
        {stat.label}
      </p>
    </div>
  );
};

// --------------------------------------------------------
// COMPONENTE PRINCIPAL (HOME)
// --------------------------------------------------------
function Home() {
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleHeroWhatsApp = () => {
    trackLeadConversion({
      service: 'obra_integral_home',
      sourceComponent: 'home_hero_cta',
      isIntegralProject: true
    });
  };

  const handleIntegralWhatsApp = () => {
    trackLeadConversion({
      service: 'obra_integral_home',
      sourceComponent: 'home_integral_solution_cta',
      projectType: 'casa_desde_cero',
      isIntegralProject: true
    });
  };

  const handleBottomWhatsApp = () => {
    trackLeadConversion({
      service: 'obra_integral_home',
      sourceComponent: 'home_bottom_cta'
    });
  };

  return (
    <Container fluid className="px-0">
      <Helmet>
        <title>Darom SA | Hormigón Elaborado, Suelos, Pisos Industriales y Materiales en Zona Sur</title>
        <meta
          name="description"
          content="Tu obra gruesa completa en un solo proveedor desde 1978 en Zona Sur GBA y La Plata: estudio y movimiento de suelos, hormigón elaborado certificado (DAROM LAB), flota propia de 11 bombas, pisos industriales DRM 360™ y materiales por volumen."
        />
        <meta
          name="keywords"
          content="hormigón elaborado zona sur, materiales gruesos construcción por volumen, acopio materiales obra, estudio y movimiento de suelos, pisos industriales, Darom SA, Hudson, Florencio Varela, Berazategui, Quilmes, La Plata, CIRSOC 200"
        />
        <link rel="canonical" href={`${SITE_URL}/`} />
        <link rel="preload" as="image" href={portada} fetchpriority="high" />
        <script type="application/ld+json">{homePageSchema}</script>
      </Helmet>

      {/* Hero Section optimizado para LCP y Conversión por WhatsApp */}
      <section className="hero-section">
        <div className="hero-background" style={{ backgroundImage: `url(${portada})` }}></div>
        <div className="hero-overlay">
          <Container>
            <Row className="align-items-center min-vh-80 py-5">
              <Col lg={7} className="text-center text-lg-start mb-5 mb-lg-0">
                <Badge bg="danger" className="mb-3 px-3 py-2 tracking-wider">
                  <FaAward className="me-2" />
                  INFRAESTRUCTURA PROPIA DESDE 1978
                </Badge>
                <h1 className="hero-title mb-3 text-white fw-bold">
                  TU OBRA GRUESA COMPLETA EN UN <span className="text-danger">SOLO PROVEEDOR</span>
                </h1>
                <p className="hero-subtitle lead mb-4 text-white opacity-90">
                  Desde el estudio y movimiento de suelos hasta el hormigón elaborado certificado, bombeo con 11 bombas propias y materiales gruesos por volumen para viviendas desde cero, obras particulares, edificios e industrias en Zona Sur GBA y La Plata.
                </p>

                {/* CTA Principal: WhatsApp Comercial */}
                <div className="d-flex justify-content-center justify-content-lg-start">
                  <div
                    className="bg-black bg-opacity-50 p-4 rounded-4 border border-light border-opacity-25 backdrop-blur shadow-lg w-100"
                    style={{ maxWidth: '430px' }}
                  >
                    <Button
                      variant="danger"
                      size="lg"
                      href={getWhatsAppUrl(
                        'Hola Darom SA, quiero cotizar para mi obra (hormigón / suelos / materiales gruesos).'
                      )}
                      onClick={handleHeroWhatsApp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-3 fw-bold shadow-lg w-100 d-flex align-items-center justify-content-center mb-3 text-white"
                    >
                      <FaWhatsapp className="me-2" size={24} />
                      COTIZAR OBRA POR WHATSAPP
                    </Button>

                    <div className="text-center">
                      <div className="d-flex justify-content-center align-items-center gap-2 mb-1">
                        <FaHeadset className="text-danger" size={14} />
                        <span
                          className="text-light fw-bold"
                          style={{ fontSize: '0.75rem', letterSpacing: '1px' }}
                        >
                          WHATSAPP COMERCIAL DIRECTO
                        </span>
                      </div>
                      <a
                        href={getWhatsAppUrl(
                          'Hola Darom SA, me comunico desde su portada web para solicitar asesoramiento comercial.'
                        )}
                        onClick={handleHeroWhatsApp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-decoration-none text-white fs-4 fw-bold contact-phone-hover"
                      >
                        {CONTACT_INFO.whatsappDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </Col>

              <Col lg={5} className="text-center">
                <div className="partner-logo-container p-4 rounded-4 bg-black bg-opacity-25 backdrop-blur border border-white border-opacity-10 d-inline-block">
                  <p className="text-white mb-3 small fw-bold tracking-wider">
                    CALIDAD TRAZABLE Y RESPALDO TÉCNICO
                  </p>

                  <div className="d-flex justify-content-center align-items-center gap-4 my-3">
                    <img
                      src="/logolomanegra.png"
                      alt="Cemento Loma Negra"
                      width="91"
                      height="90"
                      className="img-fluid"
                      style={{ height: '90px', width: 'auto', objectFit: 'contain' }}
                    />
                    <div className="vr text-white opacity-25" style={{ minHeight: '60px' }}></div>
                    <img
                      src="/CADHE-Logo.png"
                      alt="Miembro CADHE - Cámara Argentina del Hormigón Elaborado"
                      width="153"
                      height="95"
                      className="img-fluid"
                      style={{ height: '95px', width: 'auto', objectFit: 'contain' }}
                    />
                  </div>
                  <p className="text-white mt-2 small mb-0 opacity-75">
                    Elaboración bajo Reglamento CIRSOC 200 vigente, IRAM 1666 y control en laboratorio propio DAROM LAB.
                    {ENABLE_ISO_9001_HORMIGON ? ' Gestión de Calidad ISO 9001.' : ''}
                  </p>
                </div>

                <GoogleRatingBadge />
              </Col>
            </Row>
          </Container>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-4 bg-dark">
        <Container>
          <Row className="g-4 border-bottom border-secondary border-opacity-25 pb-4">
            {stats.map((stat, index) => (
              <Col key={index} xs={6} md={3}>
                <StatsCard stat={stat} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Servicios / Unidades de Negocio */}
      <section id="servicios" className="py-5 bg-white">
        <Container>
          <Row className="text-center mb-5">
            <Col lg={9} className="mx-auto">
              <div className="text-center mb-3">
                <Badge bg="danger" className="px-3 py-2">
                  UNIDADES DE NEGOCIO INTEGRADAS
                </Badge>
              </div>
              <h2 className="section-title-custom mb-3 display-5 fw-bold">
                De Cota Cero a Estructura con Flota y Planta Propia
              </h2>
              <p className="lead text-muted mb-0">
                Resolvemos toda la etapa pesada, estructural y de cerramientos de tu obra para que no tengas que coordinar cuatro proveedores distintos.
              </p>
            </Col>
          </Row>
          <Row className="g-4">
            {services.map((service, index) => (
              <Col key={index} lg={3} md={6}>
                <ServiceCard service={service} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* NUEVA SECCIÓN GEO / COMERCIAL: Solución a los Dolores Reales de Obra */}
      <section className="py-5 bg-light border-top border-bottom">
        <Container>
          <Row className="align-items-center mb-5">
            <Col lg={8} className="mx-auto text-center">
              <Badge bg="dark" className="mb-3 px-3 py-2 text-uppercase">
                Eficiencia Operativa en Obra
              </Badge>
              <h2 className="section-title-custom display-6 fw-bold mb-3">
                ¿Por Qué Constructoras, Arquitectos y Propietarios Centralizan su Obra Gruesa en Darom SA?
              </h2>
              <p className="text-muted mb-0">
                En viviendas desde cero, obras particulares, edificios o naves industriales
              </p>
            </Col>
          </Row>

          <Row className="g-4 mb-4">
            {obraIntegralPains.map((item, idx) => {
              const PainIcon = item.icon;
              return (
                <Col key={idx} md={6}>
                  <div className="bg-white p-4 rounded-4 shadow-sm h-100 border-start border-4 border-danger d-flex align-items-start">
                    <div className="bg-danger bg-opacity-10 p-3 rounded-circle me-3 flex-shrink-0">
                      <PainIcon className="text-danger" size={24} />
                    </div>
                    <div>
                      <h3 className="h5 fw-bold mb-2 text-dark">{item.title}</h3>
                      <p className="small text-muted mb-0">{item.description}</p>
                    </div>
                  </div>
                </Col>
              );
            })}
          </Row>

          {/* Aclaración transparente de alcance de catálogo (Filtro anti-ferretería y precisión para IAs) */}
          <Row className="mt-4">
            <Col lg={10} className="mx-auto">
              <div className="bg-white p-4 rounded-4 border shadow-sm d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                <div className="d-flex align-items-start">
                  <FaInfoCircle className="text-danger me-3 mt-1 flex-shrink-0" size={22} />
                  <div className="small text-muted">
                    <strong className="text-dark d-block mb-1">
                      Especialización 100% en Obra Gruesa e Ingeniería Estructural
                    </strong>
                    Abastecemos estudio y movimiento de suelo, tosca, hormigón elaborado, bombeo, pisos industriales, hierro, mallas, cemento, cal, hidrófugos, viguetas, ladrillos y áridos.{' '}
                    <span className="text-dark fw-semibold">
                      No comercializamos materiales de terminación
                    </span>{' '}
                    (grifería, sanitarios, pintura, cerámicas, pisos interiores residenciales ni materiales eléctricos).
                  </div>
                </div>
                <Button
                  variant="danger"
                  href={getWhatsAppUrl(
                    'Hola Darom SA, estoy planificando una obra desde cero y quiero cotizar el paquete integral de obra gruesa (suelo / hormigón / materiales).'
                  )}
                  onClick={handleIntegralWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fw-bold px-4 py-2 flex-shrink-0 text-nowrap"
                >
                  <FaWhatsapp className="me-2" />
                  ARMAR PAQUETE DE OBRA
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Compromiso Técnico y DAROM LAB Section */}
      <section className="py-5 bg-white">
        <Container>
          <Row className="align-items-center">
            <Col md={6} className="mb-4 mb-md-0">
              <div className="ratio ratio-16x9 rounded overflow-hidden shadow-lg border border-light border-4">
                {showVideo ? (
                  <iframe
                    src="https://www.youtube-nocookie.com/embed/--7y8f63ZPk?autoplay=1"
                    title="Planta Hormigonera y Procesos de Calidad Darom SA en PITEC Florencio Varela"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="video-embed"
                  ></iframe>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowVideo(true)}
                    aria-label="Reproducir video de Planta Hormigonera y Procesos de Calidad Darom SA"
                    className="w-100 h-100 border-0 p-0 bg-dark d-flex align-items-center justify-content-center"
                    style={{ cursor: 'pointer' }}
                  >
                    <img
                      src="https://i.ytimg.com/vi/--7y8f63ZPk/hqdefault.jpg"
                      alt="Vista previa Planta Hormigonera Darom SA en PITEC Florencio Varela"
                      width="480"
                      height="360"
                      loading="lazy"
                      decoding="async"
                      className="w-100 h-100"
                      style={{ objectFit: 'cover', opacity: 0.88 }}
                    />
                    <span
                      className="position-absolute bg-danger text-white rounded-circle d-inline-flex align-items-center justify-content-center shadow-lg"
                      style={{ width: '68px', height: '68px' }}
                    >
                      <FaPlay size={24} className="ms-1" />
                    </span>
                  </button>
                )}
              </div>
              <div className="text-center mt-3">
                <small className="text-muted fw-bold">
                  Planta industrial automatizada en PITEC (Florencio Varela) y flota propia con monitoreo satelital
                </small>
              </div>
            </Col>

            <Col md={6}>
              <div className="text-center text-md-start mb-4 ps-md-4">
                <Badge bg="danger" className="mb-3 px-3 py-2">
                  INGENIERÍA Y TRAZABILIDAD
                </Badge>
                <h2 className="section-title-custom mb-4 display-6 fw-bold">
                  Resistencia Comprobable en Cada Colada
                </h2>

                <div className="commitment-grid text-start">
                  <div className="commitment-item mb-4 d-flex align-items-start">
                    <div className="commitment-icon bg-danger p-3 rounded-circle shadow-sm me-3 flex-shrink-0">
                      <FaVials className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="h5 fw-bold mb-1">Laboratorio Propio DAROM LAB</h3>
                      <p className="small text-muted mb-0">
                        Ensayos de rotura de probetas a 7 y 28 días bajo normas IRAM 1524 e IRAM 1546 en prensa digital UTEST UTC-4712 con calibración metrológica anual.
                      </p>
                    </div>
                  </div>

                  <div className="commitment-item mb-4 d-flex align-items-start">
                    <div className="commitment-icon bg-danger p-3 rounded-circle shadow-sm me-3 flex-shrink-0">
                      <FaCheckCircle className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="h5 fw-bold mb-1">
                        Cumplimiento Reglamento CIRSOC 200 vigente e IRAM 1666
                        {ENABLE_ISO_9001_HORMIGON ? ' + ISO 9001' : ''}
                      </h3>
                      <p className="small text-muted mb-0">
                        Dosificación electrónica exacta, ticket de pesada por despacho, carga precintada desde planta y seguimiento GPS del mixer hasta tu obra.
                      </p>
                    </div>
                  </div>

                  <div className="commitment-item mb-4 d-flex align-items-start">
                    <div className="commitment-icon bg-danger p-3 rounded-circle shadow-sm me-3 flex-shrink-0">
                      <FaHandshake className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="h5 fw-bold mb-1">Asesoramiento Técnico en Obra</h3>
                      <p className="small text-muted mb-0">
                        Acompañamiento para definir resistencias, alcance de nuestra flota de 11 bombas (plumas o estacionarias), cotas de fundación y cómputo de materiales gruesos.
                      </p>
                    </div>
                  </div>

                  <div className="commitment-item d-flex align-items-start">
                    <div className="commitment-icon bg-danger p-3 rounded-circle shadow-sm me-3 flex-shrink-0">
                      <FaBuilding className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="h5 fw-bold mb-1">Trayectoria Comprobada desde 1978</h3>
                      <p className="small text-muted mb-0">
                        Más de 3.000 proyectos residenciales, comerciales, viales e industriales abastecidos en el corredor Sur de Buenos Aires.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Proveedores y Empresas que Confían Section */}
      <section className="py-5 bg-light border-top">
        <Container>
          <div className="text-center mb-5">
            <h2 className="section-title-custom display-6 fw-bold mb-2">
              MARCAS LÍDERES Y EMPRESAS DE <span className="text-danger">PRIMER NIVEL</span>
            </h2>
            <p className="text-muted small mb-0">
              Distribución directa de fabricantes líderes y provisión continua a grandes desarrolladoras y constructoras del país
            </p>
          </div>
          <Row className="justify-content-center g-4">
            {suppliers.map((supplier, index) => (
              <Col key={index} xs={4} sm={3} md={2} className="text-center">
                <div className="bg-white p-3 rounded-3 shadow-sm border border-light h-100 d-flex align-items-center justify-content-center">
                  <img
                    src={supplier.src}
                    width="120"
                    height="60"
                    alt={supplier.alt}
                    className="img-fluid opacity-75 hover-opacity-100 transition-all"
                    loading="lazy"
                    decoding="async"
                    style={{ maxHeight: '60px', objectFit: 'contain' }}
                  />
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Testimonios Section */}
      <section id="reviews" className="py-5 bg-white border-top">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <div className="text-center mb-3">
                <Badge bg="danger" className="px-3 py-2">
                  {CONTACT_INFO.googleRating}★ EN GOOGLE MAPS ({CONTACT_INFO.googleReviewsLabel.toUpperCase()})
                </Badge>
              </div>
              <h2 className="section-title-custom display-6 fw-bold">
                Experiencias Reales en Obras de Zona Sur y La Plata
              </h2>
            </Col>
          </Row>

          <Row>
            <Col lg={8} className="mx-auto">
              <Carousel indicators={true} interval={6000} pause="hover" variant="dark" className="pb-5">
                {testimonios.map((testimonio, index) => (
                  <Carousel.Item key={index}>
                    <div className="testimonial-card text-center p-4 p-md-5">
                      <div className="rating mb-4">
                        {[...Array(testimonio.rating)].map((_, i) => (
                          <FaStar key={i} className="text-warning fs-4 mx-1" />
                        ))}
                      </div>
                      <blockquote className="testimonial-text fs-5 mb-4 fst-italic text-muted">
                        "{testimonio.text}"
                      </blockquote>
                      <div className="testimonial-author">
                        <strong className="fs-5 text-dark">{testimonio.author}</strong>
                        <div className="text-danger small fw-bold mt-1">{testimonio.project}</div>
                      </div>
                    </div>
                  </Carousel.Item>
                ))}
              </Carousel>

              <div className="text-center mt-2">
                <Button
                  variant="outline-dark"
                  size="lg"
                  href={CONTACT_INFO.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fw-bold px-4 rounded-pill"
                >
                  <FaGoogle className="me-2 text-danger" /> Ver / Dejar Reseña en Google Maps
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Materiales Gruesos Destacados */}
      <section className="py-5 bg-light border-top">
        <Container>
          <Row className="text-center mb-5">
            <Col lg={8} className="mx-auto">
              <div className="text-center mb-3">
                <Badge bg="danger" className="px-3 py-2">
                  ABASTECIMIENTO Y ACOPIO
                </Badge>
              </div>
              <h2 className="section-title-custom display-6 fw-bold mb-2">
                Materiales Gruesos para Obra Completa
              </h2>
              <p className="text-muted small mb-0">
                Provisión por volumen con flota propia de hidrogrúas para viviendas desde cero, obras particulares, edificios y constructoras
              </p>
            </Col>
          </Row>

          <Row className="g-4 mb-5">
            {featuredProducts.map((product, index) => (
              <Col key={index} lg={3} md={6}>
                <ProductCard product={product} />
              </Col>
            ))}
          </Row>

          <Row>
            <Col className="text-center">
              <Link to="/services/materiales/">
                <Button variant="danger" size="lg" className="fw-bold px-5 py-3 shadow-sm">
                  VER CATÁLOGO DE OBRA GRUESA
                </Button>
              </Link>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Zona de Cobertura y Ambas Sedes */}
      <section className="py-5 bg-dark text-white border-top border-5 border-danger">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <div className="text-center text-lg-start mb-4">
                <Badge bg="danger" className="mb-3 px-3 py-2 text-uppercase tracking-wider">
                  Doble Sede Operativa y Comercial
                </Badge>
              </div>

              <h2 className="section-title-custom mb-4 text-white text-center text-lg-start display-5 fw-bold">
                Cobertura Directa en Zona Sur GBA y La Plata
              </h2>

              <p className="mb-4 text-white fs-5 opacity-90 text-center text-lg-start">
                Operamos desde nuestra planta industrial en PITEC (Florencio Varela) y nuestra oficina comercial en Downtown Greenville (Hudson), abasteciendo obras con flota propia y seguimiento GPS.
              </p>

              <div className="coverage-list bg-white bg-opacity-10 p-4 rounded-4 border border-white border-opacity-25">
                <div className="coverage-item d-flex align-items-center mb-4">
                  <div className="bg-danger p-3 rounded-circle me-3 flex-shrink-0">
                    <FaMapMarkerAlt className="text-white" size={22} />
                  </div>
                  <div>
                    <strong className="text-white fs-5">Corredores Abastecidos</strong>
                    <div className="text-light small mt-1">
                      Hudson, Berazategui, Florencio Varela, Quilmes, La Plata, City Bell, Gonnet, Avellaneda, Lanús, Almirante Brown y Puerto Madero.
                    </div>
                  </div>
                </div>

                <div className="coverage-item d-flex align-items-center mb-4">
                  <div className="bg-primary p-3 rounded-circle me-3 flex-shrink-0">
                    <FaBuilding className="text-white" size={22} />
                  </div>
                  <div>
                    <strong className="text-white fs-5">Oficina Comercial Hudson</strong>
                    <div className="text-light small mt-1">
                      {SEDES.oficinaComercial.edificio}, {SEDES.oficinaComercial.calle}, {SEDES.oficinaComercial.localidad} ({CONTACT_INFO.horarioComercial}).
                    </div>
                  </div>
                </div>

                <div className="coverage-item d-flex align-items-center mb-4">
                  <div className="bg-success p-3 rounded-circle me-3 flex-shrink-0">
                    <FaIndustry className="text-white" size={22} />
                  </div>
                  <div>
                    <strong className="text-white fs-5">Planta Industrial y Logística</strong>
                    <div className="text-light small mt-1">
                      {SEDES.plantaIndustrial.predio}, Buenos Aires.
                    </div>
                  </div>
                </div>

                <div className="coverage-item d-flex align-items-center">
                  <div className="bg-warning p-3 rounded-circle me-3 flex-shrink-0">
                    <FaTruck className="text-dark" size={22} />
                  </div>
                  <div>
                    <strong className="text-white fs-5">Flota Pesada con Rastreo GPS</strong>
                    <div className="text-light small mt-1">
                      Mixers, flota propia de 11 bombas (plumas y estacionarias), camiones volcadores, hidrogrúas y maquinaria vial.
                    </div>
                  </div>
                </div>
              </div>
            </Col>

            <Col lg={6}>
              <div className="coverage-map-container position-relative bg-transparent">
                <Image
                  src="/mapaoficial.png"
                  width="800"
                  height="600"
                  alt="Mapa de cobertura logística de Darom SA en Hudson, Berazategui, Florencio Varela, Quilmes, La Plata y Zona Sur GBA"
                  fluid
                  className="coverage-map-sm w-100 bg-transparent"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Preguntas Frecuentes (GEO / Respuestas Directas para Motores de IA y Compradores) */}
      <section className="py-5 bg-white border-top">
        <Container>
          <Row className="mb-4 text-center">
            <Col lg={8} className="mx-auto">
              <Badge bg="danger" className="mb-3 px-3 py-2">
                PREGUNTAS FRECUENTES
              </Badge>
              <h2 className="section-title-custom display-6 fw-bold mb-2">
                Consultas Técnicas y Comerciales Habituales
              </h2>
              <p className="text-muted small mb-0">
                Información clave sobre alcance de provisión, controles de laboratorio y logística en obra
              </p>
            </Col>
          </Row>
          <Row>
            <Col lg={9} className="mx-auto">
              <Accordion defaultActiveKey="0" className="shadow-sm rounded-3 overflow-hidden">
                {homeFaqs.map((faq, idx) => (
                  <Accordion.Item eventKey={String(idx)} key={idx}>
                    <Accordion.Header>
                      <span className="fw-bold text-dark">{faq.question}</span>
                    </Accordion.Header>
                    <Accordion.Body className="text-muted small lh-lg">
                      {faq.answer}
                    </Accordion.Body>
                  </Accordion.Item>
                ))}
              </Accordion>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Final Unificado en WhatsApp Comercial */}
      <section className="cta-section py-5 bg-danger text-white">
        <Container>
          <Row className="align-items-center justify-content-center text-center text-lg-start g-4">
            <Col lg={7}>
              <h2 className="display-5 fw-bold mb-3">
                ¿Planificando una colada, movimiento de suelo o acopio de obra?
              </h2>
              <p className="fs-5 opacity-90 mb-0">
                Escribinos por WhatsApp Comercial y nuestro equipo técnico arma la cotización y programación logística para tu obra en Zona Sur o La Plata.
              </p>
            </Col>
            <Col lg={5}>
              <div className="bg-white p-4 rounded-4 shadow-lg text-center">
                <FaHeadset className="text-danger mb-3" size={40} />
                <h3 className="h4 fw-bold text-dark mb-4">Mesa Comercial Darom SA</h3>

                <Button
                  variant="danger"
                  size="lg"
                  className="w-100 py-3 fw-bold shadow-sm d-flex justify-content-center align-items-center mb-3"
                  href={getWhatsAppUrl(
                    'Hola Darom SA, necesito asesoramiento comercial y presupuesto para mi obra.'
                  )}
                  onClick={handleBottomWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaWhatsapp className="me-2" size={24} />
                  COTIZAR POR WHATSAPP
                </Button>

                <p className="text-muted small fw-bold mb-1 mt-3">WhatsApp Comercial Directo:</p>
                <a
                  href={getWhatsAppUrl(
                    'Hola Darom SA, me comunico desde su sitio web para solicitar presupuesto.'
                  )}
                  onClick={handleBottomWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dark text-decoration-none fs-3 fw-bold d-block contact-phone-hover"
                >
                  {CONTACT_INFO.whatsappDisplay}
                </a>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </Container>
  );
}

export default Home;