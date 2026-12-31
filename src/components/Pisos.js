import React, { useEffect, useRef, useState } from 'react';
import {
  Container,
  Button,
  Row,
  Col,
  Carousel,
  Badge,
  Table,
  Accordion
} from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {
  FaWhatsapp,
  FaGoogle,
  FaStar,
  FaCheck,
  FaPlay,
  FaPause,
  FaShieldAlt,
  FaArrowRight,
  FaVials
} from 'react-icons/fa';
import { Helmet } from 'react-helmet';
import {
  CONTACT_INFO,
  SEDES,
  SITE_URL,
  DAROM_LAB_INFO,
  ENABLE_ISO_9001_HORMIGON,
  getWhatsAppUrl,
  trackLeadConversion
} from '../config/daromConfig';
import './Pisos.css';

// --------------------------------------------------------
// 1. SUB-COMPONENTES PUROS
// --------------------------------------------------------
const ContactButton = ({
  text = 'HABLAR CON UN ESPECIALISTA',
  message = 'Hola Darom SA, estoy interesado en sus soluciones llave en mano de Pisos Industriales DRM 360™. ¿Podrían asesorarme y cotizar mi proyecto?',
  sourceComponent = 'pisos_cta',
  variant = 'danger',
  className = ''
}) => {
  const handleClick = () => {
    trackLeadConversion({
      service: 'pisos_industriales',
      sourceComponent,
      projectType: 'nave_industrial',
      isIntegralProject: true
    });
  };

  return (
    <Button
      href={getWhatsAppUrl(message)}
      onClick={handleClick}
      target="_blank"
      rel="noopener noreferrer"
      variant={variant}
      className={`cta-button my-2 fw-bold ${variant} ${className}`}
    >
      <FaWhatsapp className="me-2" size={20} /> {text}
    </Button>
  );
};

const GoogleRatingBadge = () => (
  <div className="d-flex justify-content-center w-100 mt-3">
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

const CheckListItem = ({ text }) => (
  <div className="d-flex align-items-center justify-content-center mb-3 text-start">
    <span
      className="me-3 bg-white text-dark rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0"
      style={{ width: '24px', height: '24px' }}
    >
      <FaCheck size={12} />
    </span>
    <span>{text}</span>
  </div>
);

// --------------------------------------------------------
// 2. DATOS TÉCNICOS Y COMERCIALES (GEO / SEO)
// --------------------------------------------------------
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
    text: 'Excelente servicio. Comunicación clara y logística eficiente para obras de gran envergadura.',
    author: 'Claudio Castiglia',
    role: 'Obra Industrial / Civil'
  },
  {
    text: 'Excelente servicio de atención, entregas sin demoras y seguimiento de pedidos. Respuesta inmediata y asesoramiento técnico especializado.',
    author: 'Grupo Varsovia',
    role: 'Desarrolladora'
  },
  {
    text: 'Muy buena atención. Eficacia, rapidez y puntualidad en la entrega. Excelente logística para satisfacer las necesidades de sus clientes.',
    author: 'Sebastian Godoy',
    role: 'Empresa Constructora'
  },
  {
    text: 'Atención rápida y soluciones a medida para proyectos arquitectónicos complejos.',
    author: 'Goldir',
    role: 'Constructora'
  },
  {
    text: 'Equipo confiable y detallista. Materiales de primera calidad para estructuras exigentes.',
    author: 'German Luiso',
    role: 'Dirección de Obra'
  },
  {
    text: 'La atención y comunicación son impecables. Gran predisposición para resolver problemas técnicos. Altamente recomendable.',
    author: 'Arq. De los Santos',
    role: 'Estudio de Arquitectura'
  },
  {
    text: 'Cumplieron con los tiempos y lo pactado. Destaco la excelente predisposición y programación impecable de Guillermo.',
    author: 'Laura Scandroglio',
    role: 'Coordinación de Obra'
  },
  {
    text: 'Los mejores precios y servicio en 20 años. Siempre que puedo, elijo trabajar con ellos por su seriedad.',
    author: 'Emmanuel Bor',
    role: 'Cliente Recurrente'
  },
  {
    text: 'Los mejores! Compré todo el hierro, ladrillos y materiales para mi casa. Llené la platea y 3 losas de hormigón con ellos, todo impecable.',
    author: 'Pablo Laurito',
    role: 'Obra Integral'
  }
];

const obras = [
  { src: '/obra34.png', alt: 'Piso industrial de hormigón llaneado ejecutado por Darom SA' },
  { src: '/portadapisollaneado2.jpeg', alt: 'Terminación mecánica de piso industrial de alta planicidad' },
  { src: '/portadaserviciopluma.jpg', alt: 'Hormigonado con bomba pluma para pavimento industrial' },
  { src: '/portadahormigonbombeo.jpg', alt: 'Colocación continua de hormigón estructural en nave logística' },
  { src: '/obra50.png', alt: 'Nave industrial terminada con sistema DRM 360™' },
  { src: '/portadahormigonoficial.JPG', alt: 'Logística de mixers propios en obra industrial Zona Sur' }
];

const drm360TechSpecs = [
  {
    layer: '1. Base y Movimiento de Suelos',
    spec: 'Estudio Geotécnico (CIRSOC 401) + aporte de tosca, nivelación láser y compactación mecánica controlada.',
    control: 'Reglamento CIRSOC 401 · SPT Norma ASTM D 1586 · Clasificación Casagrande'
  },
  {
    layer: '2. Hormigón Estructural',
    spec: 'Hormigón H-25, H-30 o H-35 de baja retracción con Cemento Loma Negra y aditivos Sika.',
    control: 'Reglamento CIRSOC 200 vigente · IRAM 1666 + Ensayos 7 y 28 días en DAROM LAB (UTEST UTC-4712)'
  },
  {
    layer: '3. Refuerzo Estructural',
    spec: 'Macrofibra sintética estructural SikaFiber®-48 y/o malla electrosoldada / pasadores según carga de racks y autoelevadores.',
    control: 'Diseño según carga estática, dinámica y tránsito por eje'
  },
  {
    layer: '4. Colocación y Nivelación',
    spec: 'Bombeo propio (flota de 11 bombas entre plumas SX36/32 y estacionarias CIFA SP 750), regla vibratoria y nivelación láser de alta precisión.',
    control: 'Control de planicidad superficial y pendientes de escurrimiento'
  },
  {
    layer: '5. Terminación, Curado y Juntas',
    spec: 'Llaneado mecánico con endurecedor superficial, membrana de curado Antisol, aserrado temprano y sellado elástico Sikaflex®.',
    control: 'Prevención de fisuras por retracción plástica y alabeo de losas'
  }
];

const paquetesData = [
  {
    id: 'base',
    title: 'OFERTA 1 — PAQUETE BASE',
    subtitle: 'Diagnóstico preciso y subbase preparada según estudio geotécnico, lista para hormigonar',
    features: [
      'Relevamiento topográfico técnico del predio',
      'Estudio geotécnico bajo Reglamento CIRSOC 401 (SPT ASTM D 1586)',
      'Excavación, aporte de tosca y nivelación topográfica láser',
      'Compactación mecánica controlada por capas con rodillo vibratorio pesado'
    ],
    garantia: 'Base Técnica Controlada: terreno preparado según las recomendaciones geotécnicas antes de colar',
    message: 'Hola Darom SA, quiero cotizar la Oferta 1 (Paquete Base: Estudio CIRSOC 401 + Movimiento y Compactación de Suelos) para un piso industrial.',
    premium: false
  },
  {
    id: 'industrial',
    title: 'OFERTA 2 — SOLUCIÓN INDUSTRIAL DRM 360™',
    subtitle: 'Sistema llave en mano 4-en-1: suelo, hormigón, ejecución y garantía única',
    features: [
      'Todo lo del Paquete Base +',
      'Hormigón H-25/H-30 con Macrofibra SikaFiber®-48',
      'Control de calidad en planta y obra (DAROM LAB)',
      'Bombeo con flota propia de 11 bombas y llaneado mecánico con nivelación láser'
    ],
    garantia: 'Garantía Escrita FullCover™ 5 Años en una sola firma',
    message: 'Hola Darom SA, quiero cotizar la Oferta 2 (Solución Industrial DRM 360™ llave en mano) para mi nave / depósito.',
    premium: true
  },
  {
    id: 'ultrafloor',
    title: 'OFERTA 3 — ULTRAFLOOR PRO™',
    subtitle: 'Máxima resistencia al desgaste y tránsito pesado con cobertura extendida',
    features: [
      'Todo lo de la Solución Industrial DRM 360™ +',
      'Hormigón de alta resistencia (H-30 / H-35) y endurecedor Sika',
      'Sellado técnico de juntas de contracción y dilatación',
      'Plan de inspección y mantenimiento preventivo por 3 años'
    ],
    garantia: 'Garantía Escrita FullCover™ 10 Años para operación intensiva',
    message: 'Hola Darom SA, quiero cotizar la Oferta 3 (UltraFloor Pro™ con garantía extendida) para un piso de alta exigencia.',
    premium: false
  }
];

const pisosFaqs = [
  {
    question: '¿Por qué conviene contratar un piso industrial llave en mano (DRM 360™) en vez de gremios separados?',
    answer:
      'Cuando una empresa contrata por separado al suelero, la hormigonera, la bomba y la cuadrilla de llaneado, cualquier fisura, hundimiento o desnivel desencadena reclamos cruzados donde ningún proveedor asume la falla. Con el sistema 4-en-1 DRM 360™, Darom SA ejecuta y controla las cuatro etapas bajo una sola firma, garantizando continuidad logística y respaldo escrito FullCover™.'
  },
  {
    question: '¿Qué ventajas ofrece el hormigón reforzado con macrofibra estructural SikaFiber®-48 en pisos industriales?',
    answer:
      'La dosificación homogénea de macrofibra sintética estructural en planta aporta refuerzo tridimensional en toda la masa del hormigón, controla la retracción plástica y el agrietamiento temprano, resiste impactos y corrosión, y acelera los tiempos de ejecución al reducir o complementar armaduras tradicionales según el cálculo estructural de cargas.'
  },
  {
    question: '¿Qué resistencia de hormigón y preparación de subbase se requiere para depósitos con racks y autoelevadores?',
    answer:
      'La especificación depende de la carga puntual por pata de rack, peso por eje de autoelevadores y tipo de suelo. Como referencia técnica habitual en naves logísticas de Zona Sur, se parte de un estudio geotécnico bajo Reglamento CIRSOC 401 (SPT Norma ASTM D 1586 y clasificación Casagrande), preparación de subbase con aporte de tosca y compactación mecánica controlada, y hormigones estructurales H-25, H-30 o H-35 ensayados a 7 y 28 días en nuestro laboratorio propio DAROM LAB (IRAM 1524 / 1546).'
  },
  {
    question: '¿En qué parques industriales y zonas ejecutan pisos industriales DRM 360™?',
    answer:
      'Operamos desde nuestra planta industrial en PITEC (Florencio Varela) y oficina comercial en Downtown Greenville (Hudson), ejecutando naves, playones y centros logísticos en Florencio Varela, Berazategui (Parque Industrial Plátanos y corredor Ruta 2), Quilmes, La Plata, Ensenada, Burzaco (SIPAB), Avellaneda, Lanús, Almirante Brown y CABA Sur.'
  }
];

const pisosPageSchema = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/services/pisos#service`,
      name: 'Pisos Industriales Llave en Mano DRM 360™',
      url: `${SITE_URL}/services/pisos/`,
      provider: { '@id': `${SITE_URL}/#organization` },
      serviceType: 'Construcción Integral de Pisos y Pavimentos Industriales de Hormigón',
      areaServed: [
        'Florencio Varela',
        'Guillermo Enrique Hudson',
        'Berazategui',
        'Quilmes',
        'La Plata',
        'Burzaco',
        'Avellaneda',
        'Zona Sur Gran Buenos Aires'
      ],
      description: `Construcción llave en mano 4-en-1 de pisos industriales de hormigón armado y fibrado (SikaFiber-48) en Zona Sur GBA y La Plata: estudio geotécnico CIRSOC 401 (SPT ASTM D 1586), movimiento de suelos con aporte de tosca y compactación mecánica controlada, hormigón elaborado certificado en DAROM LAB (Reglamento CIRSOC 200 vigente e IRAM 1666), bombeo con flota propia de 11 bombas, llaneado mecánico con nivelación láser y garantía unificada FullCover™.${
        ENABLE_ISO_9001_HORMIGON ? ' Producción bajo Gestión de Calidad ISO 9001.' : ''
      }`,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Paquetes de Pisos Industriales DRM 360™',
        itemListElement: paquetesData.map((pkg) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: pkg.title,
            description: `${pkg.subtitle}. ${pkg.garantia}.`
          }
        }))
      }
    },
    {
      '@type': 'FAQPage',
      mainEntity: pisosFaqs.map((faq) => ({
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
// 3. COMPONENTE PRINCIPAL (PISOS INDUSTRIALES)
// --------------------------------------------------------
function Pisos() {
  const videoRef = useRef(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    // En desktop diferimos el MP4 para cuidar LCP; en móvil 4G mostramos poster inmediato
    if (typeof window !== 'undefined' && window.innerWidth > 768) {
      const timer = setTimeout(() => {
        setShouldLoadVideo(true);
      }, 350);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (shouldLoadVideo && videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {
        setIsVideoPlaying(false);
      });
    }
  }, [shouldLoadVideo]);

  const toggleVideoPlayback = () => {
    if (!shouldLoadVideo) {
      setShouldLoadVideo(true);
      return;
    }
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <Container fluid className="px-0 pisos-container">
      <Helmet>
        <title>Pisos Industriales Llave en Mano DRM 360™ en Zona Sur | Tecnología Sika | Darom SA</title>
        <meta
          name="description"
          content="Construí tu piso industrial sin contratar múltiples proveedores: sistema 4-en-1 DRM 360™ (Estudio CIRSOC 401 + Movimiento y Compactación de Suelos + Hormigón SikaFiber-48 controlado en DAROM LAB + Bombeo con 11 bombas propias + Llaneado Láser + Garantía FullCover™) en Zona Sur GBA y La Plata."
        />
        <meta
          name="keywords"
          content="pisos industriales zona sur, pisos industriales hormigón llaneado, pavimento industrial parques industriales, pisos con macrofibra SikaFiber 48, sistema llave en mano DRM 360, pisos naves logísticas Varela Berazategui La Plata Burzaco, Darom SA"
        />
        <meta property="og:title" content="Pisos Industriales Llave en Mano DRM 360™ | Darom SA" />
        <meta
          property="og:description"
          content="4 servicios en 1 firma con garantía unificada FullCover™: estudio y movimiento de suelos, hormigón certificado con macrofibra Sika, flota propia de 11 bombas y llaneado mecánico láser."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}/services/pisos/`} />
        <meta property="og:image" content={`${SITE_URL}/portadapisosindustriales.png`} />
        <link rel="canonical" href={`${SITE_URL}/services/pisos/`} />
        <link rel="preload" as="image" href="/portadapisosindustriales.png" />
        <script type="application/ld+json">{pisosPageSchema}</script>
      </Helmet>

      {/* 1. HERO SECTION OPTIMIZADO PARA LCP EN MÓVILES */}
      <section className="pisos-hero-section position-relative">
        <video
          ref={videoRef}
          className="hero-video"
          poster="/portadapisosindustriales.png"
          muted
          loop
          playsInline
          preload="none"
          onPlay={() => setIsVideoPlaying(true)}
          onPause={() => setIsVideoPlaying(false)}
        >
          {shouldLoadVideo && <source src="/IMG_3315.mp4" type="video/mp4" />}
        </video>

        <button
          type="button"
          className="pisos-video-control-btn"
          onClick={toggleVideoPlayback}
          aria-label={isVideoPlaying ? 'Pausar video de pisos industriales' : 'Reproducir video de pisos industriales'}
        >
          {isVideoPlaying ? <FaPause /> : <FaPlay />}
        </button>

        <div className="hero-overlay d-flex align-items-center">
          <Container fluid className="px-0">
            <Row className="justify-content-center mx-0">
              <Col xs={12} className="px-0">
                <div className="hero-content-wrapper w-100 py-5">
                  <Container>
                    <Row className="justify-content-center">
                      <Col xl={9} lg={10} className="text-center">
                        <Badge bg="danger" className="mb-3 px-3 py-2 text-uppercase">
                          SISTEMA LLAVE EN MANO 4 EN 1 · TECNOLOGÍA SIKA
                        </Badge>

                        <h1 className="display-4 fw-bold mb-3 text-white">
                          <span className="d-block">PISOS INDUSTRIALES DE ALTA RESISTENCIA</span>
                          <span className="text-red">SIN CONTRATAR MÚLTIPLES PROVEEDORES</span>
                        </h1>

                        <p className="hero-subtitle lead mb-4 text-white">
                          <strong className="d-block">SISTEMA DRM 360™: TODO EN UNA SOLA FIRMA</strong>
                          <span className="d-block opacity-90">
                            Estudio Geotécnico + Movimiento y Compactación + Hormigón SikaFiber®-48 + Llaneado Láser + Garantía FullCover™
                          </span>
                        </p>

                        <ul
                          className="hero-features-list list-unstyled mb-4 text-start mx-auto"
                          style={{ maxWidth: '520px' }}
                        >
                          <li className="mb-2 d-flex align-items-center">
                            <FaCheck className="text-danger me-2 flex-shrink-0" />
                            <span className="text-white">
                              Eliminamos reclamos cruzados entre suelero, hormigonera y llaneador
                            </span>
                          </li>
                          <li className="mb-2 d-flex align-items-center">
                            <FaCheck className="text-danger me-2 flex-shrink-0" />
                            <span className="text-white">
                              Sin tiempos muertos ni sobreprecios por desincronización de obra
                            </span>
                          </li>
                          <li className="mb-2 d-flex align-items-center">
                            <FaCheck className="text-danger me-2 flex-shrink-0" />
                            <span className="text-white">
                              Ensayos de resistencia a 7 y 28 días en laboratorio propio DAROM LAB
                            </span>
                          </li>
                        </ul>

                        <div className="d-flex flex-column flex-sm-row justify-content-center align-items-center gap-3 mb-2">
                          <ContactButton
                            text="SOLICITAR DIAGNÓSTICO SIN CARGO"
                            sourceComponent="pisos_hero_cta"
                            className="px-4 py-3 shadow-lg"
                          />
                          <Button
                            variant="outline-light"
                            size="lg"
                            href="#paquetes-drm360"
                            className="px-4 py-3 fw-bold"
                          >
                            VER PAQUETES DRM 360™
                          </Button>
                        </div>

                        <GoogleRatingBadge />
                      </Col>
                    </Row>
                  </Container>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </section>

      {/* 2. BENEFICIOS PRINCIPALES Y TRAYECTORIA */}
      <section className="py-5 bg-white">
        <Container>
          <Row className="align-items-center g-4">
            <Col md={6} className="pe-md-5">
              <Badge bg="danger" className="mb-2 px-3 py-2">
                INFRAESTRUCTURA INDUSTRIAL PROPIA
              </Badge>
              <h2 className="fw-bold mb-3">
                MÁS DE <span className="text-red">3.000.000 m²</span> CONSTRUIDOS EN ZONA SUR
              </h2>
              <p className="text-muted mb-4">
                Diseñamos y ejecutamos pisos para naves logísticas, depósitos con racks de gran altura, plantas fabriles y playas de maniobras desde nuestra planta en <strong>{SEDES.plantaIndustrial.predio}</strong>:
              </p>
              <ul className="features-list mb-4 list-unstyled">
                <li className="mb-2 d-flex align-items-start">
                  <FaCheck className="text-danger mt-1 me-2 flex-shrink-0" />
                  <span>Trazabilidad de probetas en {DAROM_LAB_INFO.nombre} (IRAM 1524 / 1546)</span>
                </li>
                <li className="mb-2 d-flex align-items-start">
                  <FaCheck className="text-danger mt-1 me-2 flex-shrink-0" />
                  <span>Cemento Loma Negra y tecnología de refuerzo SikaFiber®-48</span>
                </li>
                <li className="mb-2 d-flex align-items-start">
                  <FaCheck className="text-danger mt-1 me-2 flex-shrink-0" />
                  <span>Responsabilidad técnica integral y garantía escrita FullCover™</span>
                </li>
              </ul>
              <ContactButton
                text="CONOCER EL MÉTODO DRM 360™"
                sourceComponent="pisos_stats_cta"
              />
            </Col>
            <Col md={6}>
              <Row className="stats-row g-3">
                {[
                  { value: '+45', label: 'Años desde 1978' },
                  { value: '+3000', label: 'Proyectos abastecidos' },
                  { value: '4 en 1', label: 'Una sola firma responsable' },
                  { value: '5–10 años', label: 'Garantía escrita FullCover™' }
                ].map((item, idx) => (
                  <Col sm={6} key={idx}>
                    <div className="stat-card p-4 border rounded-4 shadow-sm bg-light h-100 text-center">
                      <div className="h2 text-red fw-bold mb-1">{item.value}</div>
                      <p className="mb-0 text-dark small fw-semibold">{item.label}</p>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 3. MATRIZ TÉCNICA DE INGENIERÍA DRM 360™ (TABLA HTML CITABLE POR IA) */}
      <section className="py-5 bg-light border-top border-bottom">
        <Container>
          <div className="text-center mb-4">
            <Badge bg="dark" className="mb-2 px-3 py-2">
              INGENIERÍA Y CONTROL DE CALIDAD
            </Badge>
            <h2 className="fw-bold mb-2">
              ESPECIFICACIÓN TÉCNICA DEL SISTEMA <span className="text-red">DRM 360™</span>
            </h2>
            <p className="text-muted mx-auto mb-0" style={{ maxWidth: '820px' }}>
              Cada capa del piso industrial se ejecuta bajo protocolos verificables de geotecnia, dosificación en planta y ensayos de laboratorio propio.
            </p>
          </div>

          <div className="table-responsive shadow-sm rounded-4 border bg-white mb-4">
            <Table hover className="mb-0 align-middle">
              <thead className="table-dark">
                <tr>
                  <th className="py-3 px-3">Etapa / Capa del Piso</th>
                  <th className="py-3 px-3">Especificación Constructiva Darom SA</th>
                  <th className="py-3 px-3">Normativa / Verificación</th>
                </tr>
              </thead>
              <tbody>
                {drm360TechSpecs.map((row, idx) => (
                  <tr key={idx}>
                    <td className="fw-bold text-danger px-3 text-nowrap">{row.layer}</td>
                    <td className="small text-dark px-3">{row.spec}</td>
                    <td className="small fw-semibold text-secondary px-3">{row.control}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>

          <div className="bg-white p-4 rounded-4 border shadow-sm d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-3">
            <div className="d-flex align-items-start">
              <FaVials className="text-danger me-3 mt-1 flex-shrink-0" size={22} />
              <div className="small text-muted">
                <strong className="text-dark d-block mb-1">
                  Integración Real con Nuestras Unidades Propias de Suelos y Hormigón
                </strong>
                No tercerizamos la base ni la planta elaboradora: todo se coordina desde nuestra operación en PITEC Florencio Varela y nuestra oficina en Downtown Greenville (Hudson).
              </div>
            </div>
            <div className="d-flex flex-wrap gap-2 flex-shrink-0">
              <Button as={Link} to="/services/suelos/" variant="outline-dark" size="sm" className="fw-bold">
                Ver Suelos CIRSOC 401 <FaArrowRight className="ms-1" size={11} />
              </Button>
              <Button as={Link} to="/services/hormigon/" variant="outline-dark" size="sm" className="fw-bold">
                Ver DAROM LAB y Bombeo <FaArrowRight className="ms-1" size={11} />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. SOLUCIONES / PAQUETES DRM 360™ */}
      <section id="paquetes-drm360" className="py-5 bg-dark">
        <Container>
          <div className="text-center mb-5">
            <Badge bg="danger" className="mb-2 px-3 py-2">
              MODALIDADES DE CONTRATACIÓN
            </Badge>
            <h2 className="fw-bold text-white mb-2">
              SOLUCIONES INTEGRALES <span className="text-red">DRM 360™</span>
            </h2>
            <p className="text-light opacity-75 mb-0">
              Elegí el nivel de cobertura según la exigencia operativa y carga de tu nave industrial
            </p>
          </div>

          <Row className="g-4">
            {paquetesData.map((paquete) => (
              <Col lg={4} key={paquete.id}>
                <div
                  className={`paquete-card p-4 h-100 text-dark bg-white rounded-4 shadow d-flex flex-column ${
                    paquete.premium ? 'border border-danger border-3 position-relative' : ''
                  }`}
                >
                  {paquete.premium && (
                    <div className="position-absolute top-0 start-50 translate-middle badge bg-danger rounded-pill px-3 py-2">
                      MÁS ELEGIDO EN NAVES
                    </div>
                  )}
                  <h3 className="text-red fw-bold h4 mb-2 mt-2">{paquete.title}</h3>
                  <p className="fw-semibold text-muted small mb-3">"{paquete.subtitle}"</p>
                  <ul className="mb-4 list-unstyled text-dark small flex-grow-1">
                    {paquete.features.map((feature, i) => (
                      <li key={i} className="mb-2 d-flex align-items-start">
                        <FaCheck className="text-danger mt-1 me-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto">
                    <div className="garantia-box mb-3 bg-light p-3 rounded-3 border">
                      <h4 className="text-red fs-6 fw-bold mb-1">
                        <FaShieldAlt className="me-1" /> GARANTÍA TÉCNICA
                      </h4>
                      <p className="small mb-0 text-dark">{paquete.garantia}</p>
                    </div>
                    <ContactButton
                      text="COTIZAR ESTE PAQUETE"
                      message={paquete.message}
                      sourceComponent={`pisos_pkg_${paquete.id}`}
                      variant={paquete.premium ? 'danger' : 'outline-danger'}
                      className="w-100 my-0"
                    />
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 5. SISTEMA 4-EN-1 PASO A PASO */}
      <section className="py-5 bg-white">
        <Container className="text-center">
          <Badge bg="danger" className="mb-2 px-3 py-2">
            METODOLOGÍA INTEGRADA
          </Badge>
          <h2 className="mb-3 fw-bold">
            DRM 360™: 4 Etapas Críticas Bajo una Sola Responsabilidad
          </h2>
          <p className="text-muted mb-5 mx-auto" style={{ maxWidth: '720px' }}>
            Olvidate de coordinar cuatro proveedores distintos. Gestionamos el ciclo completo asegurando planicidad, resistencia y plazos de entrega.
          </p>

          <Row className="g-4 justify-content-center">
            {[
              {
                num: '1',
                title: 'Estudio Geotécnico',
                desc: 'Sondeos SPT (Norma ASTM D 1586) y perfiles estratigráficos bajo CIRSOC 401 para definir la capacidad portante real.'
              },
              {
                num: '2',
                title: 'Movimiento y Compactación',
                desc: 'Aporte de tosca calcárea, nivelación topográfica láser y compactación mecánica controlada por capas.'
              },
              {
                num: '3',
                title: 'Hormigón Sika + Bombeo',
                desc: 'Dosificación con macrofibra SikaFiber®-48, DAROM LAB, flota propia de 11 bombas, pesada electrónica y GPS.'
              },
              {
                num: '4',
                title: 'Llaneado y FullCover™',
                desc: 'Nivelación láser, curado, sellado de juntas y cobertura escrita en una sola firma.'
              }
            ].map((step) => (
              <Col lg={3} md={6} key={step.num}>
                <div className="bg-light p-4 rounded-4 shadow-sm h-100 border text-center">
                  <div
                    className="bg-danger text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3 fw-bold"
                    style={{ width: '44px', height: '44px', fontSize: '1.2rem' }}
                  >
                    {step.num}
                  </div>
                  <h3 className="h5 text-danger fw-bold">{step.title}</h3>
                  <p className="text-muted small mb-0">{step.desc}</p>
                </div>
              </Col>
            ))}
          </Row>

          <div className="mt-5">
            <img
              src="/Gemini_Generated_Image_9jdci99jdci99jdc.jpeg"
              alt="Esquema del proceso integral DRM 360 para pisos industriales Darom SA"
              className="img-fluid rounded-4 shadow"
              loading="lazy"
              decoding="async"
              style={{ maxHeight: '400px', objectFit: 'cover' }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/portadapisosindustriales.png';
              }}
            />
          </div>
        </Container>
      </section>

      {/* 6. PROYECTOS RECIENTES */}
      <section className="py-5 bg-light border-top">
        <Container>
          <div className="text-center mb-5">
            <Badge bg="danger" className="mb-2 px-3 py-2">
              OBRAS EJECUTADAS
            </Badge>
            <h2 className="fw-bold mb-0">
              PROYECTOS <span className="text-red">RECIENTES</span>
            </h2>
          </div>

          <div className="d-md-none">
            <Carousel indicators={false} interval={null} variant="dark">
              {[...Array(Math.ceil(obras.length / 2))].map((_, index) => (
                <Carousel.Item key={index}>
                  <div className="d-flex justify-content-center px-2">
                    {obras.slice(index * 2, index * 2 + 2).map((obra, idx) => (
                      <div key={idx} className="mx-1" style={{ width: '48%' }}>
                        <div className="obra-card rounded-3 overflow-hidden shadow-sm bg-white border">
                          <img
                            src={obra.src}
                            alt={obra.alt}
                            className="img-fluid w-100"
                            style={{ height: '155px', objectFit: 'cover' }}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Carousel.Item>
              ))}
            </Carousel>
          </div>

          <Row className="g-3 obra-gallery d-none d-md-flex">
            {obras.map((obra, idx) => (
              <Col md={4} sm={6} key={idx}>
                <div className="obra-card rounded-4 overflow-hidden shadow-sm bg-white border h-100">
                  <img
                    src={obra.src}
                    alt={obra.alt}
                    className="img-fluid w-100"
                    style={{ height: '225px', objectFit: 'cover' }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </Col>
            ))}
          </Row>

          <div className="text-center mt-5">
            <ContactButton
              text="CONSULTAR POR MI PROYECTO INDUSTRIAL"
              sourceComponent="pisos_gallery_cta"
            />
          </div>
        </Container>
      </section>

      {/* 7. CÓMO EMPEZAR EN 3 PASOS */}
      <section className="py-5 bg-white border-top">
        <Container className="text-center">
          <h2 className="mb-3 fw-bold">Cómo Iniciar tu Piso Industrial en 3 Pasos</h2>
          <p className="text-muted mb-5">
            Acompañamos a tu ingeniería o dirección de obra desde el relevamiento inicial hasta la puesta en marcha.
          </p>

          <Row className="g-4">
            <Col md={4}>
              <div className="bg-light p-4 rounded-4 shadow-sm h-100 border-top border-3 border-danger text-center">
                <div
                  className="bg-danger text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3 shadow fw-bold"
                  style={{ width: '50px', height: '50px', fontSize: '1.4rem' }}
                >
                  1
                </div>
                <h3 className="h5 fw-bold text-dark">Agendá tu Diagnóstico</h3>
                <p className="text-muted small mb-0">
                  Escribinos por WhatsApp y coordinamos visita técnica sin cargo para relevar superficie, cargas y accesos.
                </p>
              </div>
            </Col>

            <Col md={4}>
              <div className="bg-light p-4 rounded-4 shadow-sm h-100 border-top border-3 border-danger text-center">
                <div
                  className="bg-danger text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3 shadow fw-bold"
                  style={{ width: '50px', height: '50px', fontSize: '1.4rem' }}
                >
                  2
                </div>
                <h3 className="h5 fw-bold text-dark">Recibí tu Propuesta Técnica</h3>
                <p className="text-muted small mb-0">
                  Presentamos especificación de paquete estructural, cronograma cerrado y presupuesto llave en mano.
                </p>
              </div>
            </Col>

            <Col md={4}>
              <div className="bg-light p-4 rounded-4 shadow-sm h-100 border-top border-3 border-danger text-center">
                <div
                  className="bg-danger text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3 shadow fw-bold"
                  style={{ width: '50px', height: '50px', fontSize: '1.4rem' }}
                >
                  3
                </div>
                <h3 className="h5 fw-bold text-dark">Ejecución Sincronizada</h3>
                <p className="text-muted small mb-0">
                  Desplegamos flota propia de suelos, hormigón y llaneado con legajo único de ingreso a parque industrial.
                </p>
              </div>
            </Col>
          </Row>

          <div className="mt-4">
            <ContactButton
              text="AGENDAR DIAGNÓSTICO POR WHATSAPP"
              sourceComponent="pisos_steps_cta"
              className="px-4 py-3 shadow"
            />
          </div>
        </Container>
      </section>

      {/* 8. EMPRESAS Y MARCAS */}
      <section className="py-5 bg-light border-top">
        <Container>
          <h2 className="text-center fw-bold mb-2">
            CONSTRUCTORAS Y MARCAS LÍDERES QUE <span className="text-red">NOS ELIGEN</span>
          </h2>
          <p className="text-center text-muted small mb-4">
            Ejecución con tecnología de fabricantes líderes y respaldo comprobado en obras industriales, logísticas y viales.
          </p>

          <div className="suppliers-carousel-container">
            <div className="d-none d-md-block">
              <Carousel indicators={false} interval={3000} pause="hover" touch={true} variant="dark">
                {Array.from({ length: Math.ceil(suppliers.length / 6) }).map((_, slideIndex) => (
                  <Carousel.Item key={`desktop-${slideIndex}`}>
                    <Row className="justify-content-center g-4">
                      {suppliers.slice(slideIndex * 6, (slideIndex + 1) * 6).map((supplier, idx) => (
                        <Col key={`desktop-${slideIndex}-${idx}`} md={2} className="text-center">
                          <div className="supplier-card bg-white p-2 rounded shadow-sm border h-100 d-flex align-items-center justify-content-center">
                            <img
                              src={supplier.src}
                              alt={supplier.alt}
                              className="supplier-logo img-fluid opacity-75"
                              loading="lazy"
                              decoding="async"
                              style={{ maxHeight: '50px', objectFit: 'contain' }}
                            />
                          </div>
                        </Col>
                      ))}
                    </Row>
                  </Carousel.Item>
                ))}
              </Carousel>
            </div>

            <div className="d-block d-md-none">
              <Carousel indicators={false} interval={3000} pause="hover" touch={true} variant="dark">
                {Array.from({ length: Math.ceil(suppliers.length / 3) }).map((_, slideIndex) => (
                  <Carousel.Item key={`mobile-${slideIndex}`}>
                    <Row className="justify-content-center g-3">
                      {suppliers.slice(slideIndex * 3, (slideIndex + 1) * 3).map((supplier, idx) => (
                        <Col key={`mobile-${slideIndex}-${idx}`} xs={4} className="text-center">
                          <div className="supplier-card bg-white p-2 rounded shadow-sm border h-100 d-flex align-items-center justify-content-center">
                            <img
                              src={supplier.src}
                              alt={supplier.alt}
                              className="supplier-logo img-fluid opacity-75"
                              loading="lazy"
                              decoding="async"
                              style={{ maxHeight: '40px', objectFit: 'contain' }}
                            />
                          </div>
                        </Col>
                      ))}
                    </Row>
                  </Carousel.Item>
                ))}
              </Carousel>
            </div>
          </div>
        </Container>
      </section>

      {/* 9. TESTIMONIOS VERIFICADOS */}
      <section id="reviews" className="py-5 bg-white border-top">
        <Container>
          <div className="text-center mb-5">
            <h2 className="display-6 fw-bold mb-3">
              OPINIONES DE <span className="text-red">NUESTROS CLIENTES</span>
            </h2>
            <div className="d-flex justify-content-center">
              <div className="d-inline-flex align-items-center py-2 px-4 shadow-sm bg-light rounded-pill border">
                <FaGoogle className="text-danger me-2" size={20} />
                <div className="d-flex align-items-center mx-2 border-end border-secondary border-opacity-25 pe-3">
                  <span className="rating-value text-dark fw-bold fs-5 me-1">
                    {CONTACT_INFO.googleRating}
                  </span>
                  <FaStar className="text-warning" size={18} />
                </div>
                <span className="text-muted small ms-2 fw-semibold">
                  {CONTACT_INFO.googleReviewsLabel}
                </span>
              </div>
            </div>
          </div>

          <div className="d-none d-md-block">
            <Carousel indicators={false} interval={4500} variant="dark">
              {[...Array(Math.ceil(testimonios.length / 3))].map((_, i) => (
                <Carousel.Item key={i}>
                  <Row className="g-4 pb-4">
                    {testimonios.slice(i * 3, i * 3 + 3).map((testimonio, idx) => (
                      <Col md={4} key={`d-${i}-${idx}`}>
                        <div className="testimonio-card p-4 h-100 bg-light border rounded-4 shadow-sm text-center">
                          <div className="text-warning mb-2">
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                          </div>
                          <p className="fst-italic text-muted small">"{testimonio.text}"</p>
                          <p className="fw-bold mt-3 mb-0 text-dark">{testimonio.author}</p>
                          <div className="text-danger small fw-semibold">{testimonio.role}</div>
                        </div>
                      </Col>
                    ))}
                  </Row>
                </Carousel.Item>
              ))}
            </Carousel>
          </div>

          <div className="d-block d-md-none">
            <Carousel indicators={true} interval={4500} variant="dark">
              {testimonios.map((testimonio, idx) => (
                <Carousel.Item key={`m-${idx}`}>
                  <div className="testimonio-card p-4 mx-2 bg-light border rounded-4 shadow-sm text-center mb-5">
                    <div className="text-warning mb-2">
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                    </div>
                    <p className="fst-italic text-muted small">"{testimonio.text}"</p>
                    <p className="fw-bold mt-3 mb-0 text-dark">{testimonio.author}</p>
                    <div className="text-danger small fw-semibold">{testimonio.role}</div>
                  </div>
                </Carousel.Item>
              ))}
            </Carousel>
          </div>
        </Container>
      </section>

      {/* 10. PREGUNTAS FRECUENTES TÉCNICAS (GEO / IA) */}
      <section className="py-5 bg-light border-top">
        <Container>
          <div className="text-center mb-4">
            <Badge bg="danger" className="mb-2 px-3 py-2">
              PREGUNTAS FRECUENTES
            </Badge>
            <h2 className="fw-bold mb-2">
              CONSULTAS SOBRE <span className="text-red">PISOS INDUSTRIALES DRM 360™</span>
            </h2>
          </div>
          <Row>
            <Col lg={9} className="mx-auto">
              <Accordion defaultActiveKey="0" className="shadow-sm rounded-3 overflow-hidden">
                {pisosFaqs.map((faq, idx) => (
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

      {/* 11. CTA FINAL */}
      <section className="py-5 bg-danger text-white">
        <Container className="text-center">
          <h2 className="mb-4 fw-bold">¿LISTO PARA PROYECTAR TU PISO INDUSTRIAL SIN RIESGOS?</h2>
          <div className="lead mb-4 mx-auto" style={{ maxWidth: '680px' }}>
            <CheckListItem text="Diagnóstico técnico y relevamiento inicial sin cargo" />
            <CheckListItem text="Sin retrasos ni reclamos cruzados por coordinación de gremios" />
            <CheckListItem text="Ensayos de laboratorio propio DAROM LAB y tecnología Sika" />
            <CheckListItem text="Sistema 4 en 1 con garantía escrita unificada FullCover™" />
          </div>
          <div className="d-flex flex-column align-items-center">
            <ContactButton
              text="COTIZAR PISO INDUSTRIAL POR WHATSAPP"
              sourceComponent="pisos_bottom_cta"
              variant="dark"
              className="px-5 py-3 shadow"
            />
            <span className="small text-white opacity-90 mt-2">
              WhatsApp Comercial Directo: <strong>{CONTACT_INFO.whatsappDisplay}</strong>
            </span>
          </div>
        </Container>
      </section>
    </Container>
  );
}

export default Pisos;