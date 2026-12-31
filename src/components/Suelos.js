import React, { useEffect } from 'react';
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
  FaCheck,
  FaRuler,
  FaTruck,
  FaUsers,
  FaCompressArrowsAlt,
  FaTimes,
  FaShieldAlt,
  FaGoogle,
  FaStar,
  FaLayerGroup,
  FaArrowRight,
  FaClipboardCheck
} from 'react-icons/fa';
import { Helmet } from 'react-helmet';
import {
  CONTACT_INFO,
  SEDES,
  SITE_URL,
  getWhatsAppUrl,
  trackLeadConversion
} from '../config/daromConfig';
import './Suelos.css';

// --------------------------------------------------------
// 1. SUB-COMPONENTES PUROS
// --------------------------------------------------------
const ContactButton = ({
  text = 'HABLAR CON UN ASESOR',
  message = 'Hola Darom SA, necesito asesoramiento y cotización para Estudio y Movimiento de Suelos en mi obra.',
  sourceComponent = 'suelos_cta',
  projectType = 'casa_desde_cero',
  isIntegral = true,
  variant = 'danger',
  className = ''
}) => {
  const handleClick = () => {
    trackLeadConversion({
      service: 'suelos',
      sourceComponent,
      projectType,
      isIntegralProject: isIntegral
    });
  };

  return (
    <Button
      href={getWhatsAppUrl(message)}
      onClick={handleClick}
      target="_blank"
      rel="noopener noreferrer"
      className={`darom-cta-button ${variant} darom-track-button fw-bold ${className}`}
      variant={variant}
    >
      <FaWhatsapp className="me-2" size={20} /> {text}
    </Button>
  );
};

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
    text: 'Estoy terminando mi casa, y el 100% de los materiales, hormigón y movimiento de suelos lo hice con ellos. El nivel de servicio que tienen es excelente.',
    author: 'Roman Sapia',
    role: 'Obra Integral - Suelos, Hormigón y Materiales'
  },
  {
    text: 'Los mejores! Compré todo el hierro, ladrillos y materiales para mi casa. Llené la platea y 3 losas de hormigón con ellos, todo impecable. Destaco la atención, productos y servicio de entrega.',
    author: 'Pablo Laurito',
    role: 'Vivienda desde Cero'
  },
  {
    text: 'Muy buena atención. Eficacia, rapidez y puntualidad en la entrega. Excelente logística para satisfacer las necesidades de sus clientes.',
    author: 'Sebastian Godoy',
    role: 'Empresa Constructora'
  },
  {
    text: 'Excelente servicio de atención, entregas sin demoras y seguimiento de pedidos. Respuesta inmediata y asesoramiento técnico especializado.',
    author: 'Grupo Varsovia',
    role: 'Desarrolladora'
  },
  {
    text: 'Cumplieron con los tiempos y lo pactado. Destaco la excelente predisposición y programación impecable de Guillermo.',
    author: 'Laura Scandroglio',
    role: 'Dirección de Obra'
  },
  {
    text: 'La atención y comunicación son impecables. Gran predisposición para resolver problemas técnicos. Altamente recomendable.',
    author: 'Arq. De los Santos',
    role: 'Estudio de Arquitectura'
  },
  {
    text: 'Excelente servicio. Comunicación clara y logística eficiente para obras de gran envergadura.',
    author: 'Claudio Castiglia',
    role: 'Obra Civil / Industrial'
  },
  {
    text: 'Atención rápida y soluciones a medida para proyectos arquitectónicos complejos.',
    author: 'Goldir',
    role: 'Constructora'
  },
  {
    text: 'Equipo confiable y detallista. Materiales y ejecución de primera calidad para estructuras exigentes.',
    author: 'German Luiso',
    role: 'Proyecto Estructural'
  }
];

const fasesEstudio = [
  {
    step: '01',
    title: 'Relevamiento del Lote',
    text: 'Evaluación inicial del terreno, planificación de puntos de sondeo y gestión de documentación completa para el permiso de acceso.'
  },
  {
    step: '02',
    title: 'Perforaciones y SPT',
    text: 'Ensayo Normal de Penetración SPT (Norma ASTM D 1586) con cuchara Modificada de Terzaghi a -0,50 m, -1,00 m y cada metro, muestras en PVC hermético y medición piezométrica de napa freática.'
  },
  {
    step: '03',
    title: 'Ensayos de Laboratorio',
    text: 'Determinación de contenido natural de humedad, límite líquido, límite plástico, granulometría por lavado sobre tamiz Nº 200 y clasificación por Sistema Unificado de Casagrande.'
  },
  {
    step: '04',
    title: 'Informe CIRSOC 401',
    text: 'Memoria técnica con croquis de sondeos, perfiles estratigráficos, tensiones admisibles, sistemas de fundación factibles y recomendaciones para pileta, arcillas expansivas y movimiento de suelos.'
  }
];

const geotechnicalMatrix = [
  {
    assay: 'Perforaciones y Ensayo SPT',
    norm: 'CIRSOC 401 · ASTM D 1586',
    purpose:
      'Ejecución con cuchara Modificada de Terzaghi (-0,50 m, -1,00 m y cada metro), muestras selladas en tubos de PVC herméticos y medición precisa de nivel freático.',
    application: 'Viviendas desde cero en barrios cerrados, piletas, edificios y naves industriales.'
  },
  {
    assay: 'Ensayos Físicos y Clasificación',
    norm: 'Tamiz Nº 200 · Sistema Unificado de Casagrande',
    purpose:
      'Contenido natural de humedad, límite líquido, límite plástico, fracción de limo más arcilla por lavado sobre tamiz Nº 200 y clasificación de todos los estratos.',
    application: 'Prevención de patologías en plateas y tratamiento de arcillas expansivas de Zona Sur.'
  },
  {
    assay: 'Muestras Clase 2 y Memoria Técnica',
    norm: 'CIRSOC 401 (Punto 4.4.2, Tablas 4.1 y 4.2)',
    purpose:
      'Determinación indirecta de parámetros de corte a partir de propiedades índices y SPT, perfiles estratigráficos, tensiones admisibles y sistemas de fundación factibles.',
    application: 'Cálculo estructural, presentaciones municipales y requisitos de barrios cerrados.'
  },
  {
    assay: 'Movimiento de Suelos y Aporte de Tosca',
    norm: 'Ejecución según recomendaciones geotécnicas',
    purpose:
      'Destape de suelo vegetal, apertura de caja, aporte de suelo seleccionado (tosca), nivelación topográfica láser y compactación mecánica controlada por capas.',
    application: 'Preparación de base para plateas residenciales, obras civiles y pisos industriales DRM 360™.'
  }
];

const equiposMovimiento = [
  {
    name: 'Excavadora Hidráulica',
    spec: 'Cuchara de 1,2 m³ para destape de suelo vegetal, excavación de bases, zanjas de infraestructura y desmontes controlados.',
    img: '/portadamov6.jpg'
  },
  {
    name: 'Bulldozer de Alto Rendimiento',
    spec: 'Motor de 350 HP para desmonte, apertura de caja, empuje de grandes volúmenes y perfilado de terrenos complejos.',
    img: '/portadamov4.jpg'
  },
  {
    name: 'Compactadora Vibratoria Pesada',
    spec: 'Fuerza de compactación de 13 toneladas para consolidación homogénea de suelo seleccionado (tosca) por capas controladas.',
    img: '/portadamovofi.jpg'
  }
];

const garantiasData = [
  {
    icon: <FaRuler />,
    title: 'Nivelación Topográfica Láser',
    text: 'Control altimétrico láser en excavación, aporte de tosca y terminación de cancha según proyecto civil.'
  },
  {
    icon: <FaCompressArrowsAlt />,
    title: 'Compactación Mecánica Controlada',
    text: 'Aporte de suelo seleccionado (tosca) por capas y compactación con rodillo vibratorio pesado de 13 toneladas según las recomendaciones geotécnicas.'
  },
  {
    icon: <FaShieldAlt />,
    title: 'Rigor CIRSOC 401 y Municipal',
    text: 'Informes geotécnicos aptos para cálculo estructural, habilitaciones municipales y barrios cerrados.'
  },
  {
    icon: <FaClipboardCheck />,
    title: 'Documentación Completa de Ingreso',
    text: 'Nómina de perforistas, seguro de accidentes personales con cláusula de no repetición, antecedentes penales, seguros del vehículo y legajo rubricado por Ing. en Seguridad e Higiene.'
  },
  {
    icon: <FaTruck />,
    title: 'Flota Pesada y Tosca Propia',
    text: 'Aporte y perfilado de suelo seleccionado con camiones volcadores y maquinaria vial sin subcontrataciones.'
  },
  {
    icon: <FaUsers />,
    title: 'Continuidad sin Culpa Cruzada',
    text: 'Integrá estudio geotécnico + movimiento de suelos + hormigón elaborado de platea + hierro y mallas bajo un único respaldo técnico.'
  }
];

const suelosFaqs = [
  {
    question: '¿Por qué es clave hacer un estudio geotécnico antes de construir en Hudson, Berazategui, Quilmes o La Plata?',
    answer:
      'En el corredor Sur del Gran Buenos Aires y Gran La Plata predominan suelos pampeanos con arcillas expansivas (que se hinchan con lluvia y se contraen en sequía) y zonas bajas o costeras con napas freáticas cercanas a la superficie. Un estudio bajo Reglamento CIRSOC 401 con sondeos SPT (Norma ASTM D 1586) permite definir con precisión los sistemas de fundación factibles, las profundidades de cimentación y sus tensiones admisibles, evitando grietas estructurales y sobrecostos.'
  },
  {
    question: '¿Qué incluye el Estudio de Suelos (DAROM GEO) y cuál es el plazo estimado?',
    answer:
      'Incluye trabajos de campaña con perforaciones y Ensayo Normal de Penetración SPT (Norma ASTM D 1586) con cuchara Modificada de Terzaghi, recuperación de muestras Clase 2 en tubos de PVC herméticos, medición de nivel freático, ensayos de laboratorio (contenido natural de humedad, límite líquido, límite plástico, análisis granulométrico por lavado sobre tamiz Nº 200 y clasificación por Sistema Unificado de Casagrande) e informe técnico bajo Reglamento CIRSOC 401 con croquis de sondeos, perfiles estratigráficos, tensiones admisibles y recomendaciones para fundación, pileta, arcillas expansivas y movimiento de suelos. El plazo previsto es de 12 días desde el inicio de campaña.'
  },
  {
    question: '¿En qué consiste el movimiento de suelos con aporte de suelo seleccionado (tosca)?',
    answer:
      'Luego del destape de la tierra vegetal orgánica y la apertura de caja, el relleno se ejecuta por capas controladas de tosca calcárea, perfiladas con nivelación topográfica láser y compactadas mecánicamente con rodillo vibratorio pesado de 13 toneladas, siguiendo las recomendaciones geotécnicas del estudio previo antes de armar la platea o el pavimento.'
  },
  {
    question: '¿Puedo contratar el estudio y movimiento de suelos junto con el hormigón de platea y materiales gruesos?',
    answer:
      'Sí. En Darom SA resolvemos de forma integrada el estudio geotécnico, el movimiento de suelos con aporte de tosca, la provisión de hormigón elaborado certificado (DAROM LAB) con bombeo y el abastecimiento de materiales gruesos (film de polietileno, hierro Acindar, mallas, cemento y ladrillos). Esto elimina conflictos de responsabilidad entre contratistas y acelera el cronograma de obra.'
  }
];

const suelosPageSchema = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/services/suelos#service`,
      name: 'Estudio Geotécnico y Movimiento de Suelos Darom',
      url: `${SITE_URL}/services/suelos/`,
      provider: { '@id': `${SITE_URL}/#organization` },
      serviceType: 'Ingeniería Geotécnica, Excavación, Aporte de Tosca y Movimiento de Suelos',
      areaServed: [
        'Guillermo Enrique Hudson',
        'Berazategui',
        'Florencio Varela',
        'Quilmes',
        'La Plata',
        'City Bell',
        'Avellaneda',
        'Zona Sur Gran Buenos Aires'
      ],
      description:
        'Estudios de suelos bajo Reglamento CIRSOC 401 (SPT Norma ASTM D 1586, humedad natural, límites líquido y plástico, lavado sobre tamiz Nº 200 y clasificación por Sistema Unificado de Casagrande) y movimiento de suelos con maquinaria propia, aporte de tosca, nivelación láser y compactación mecánica controlada.',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Paquetes de Estudio y Movimiento de Suelos Darom SA',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Estudio Básico SUELODRM™',
              description:
                'Estudio geotécnico bajo Reglamento CIRSOC 401 (SPT ASTM D 1586) con 2 perforaciones de 6 m en el sector vivienda y 1 perforación de 3 m en el sector pileta, ensayos de laboratorio (Casagrande) y recomendación de fundación.'
            }
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Estudio INDUSTRIALDRM™',
              description:
                'Análisis geotécnico bajo Reglamento CIRSOC 401 con perforaciones SPT (ASTM D 1586) dimensionadas según proyecto, detección de napa freática y parámetros de fundación para naves industriales y edificios.'
            }
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Solución Integral SUELO360™',
              description:
                'Estudio geotécnico CIRSOC 401 + excavación, aporte de tosca, nivelación láser y compactación mecánica controlada.'
            }
          }
        ]
      }
    },
    {
      '@type': 'FAQPage',
      mainEntity: suelosFaqs.map((faq) => ({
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
// 3. COMPONENTE PRINCIPAL (SUELOS)
// --------------------------------------------------------
function Suelos() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="darom-body suelos-page">
      <Helmet>
        <title>Estudio y Movimiento de Suelos en Zona Sur GBA | CIRSOC 401 y ASTM D 1586 | Darom SA</title>
        <meta
          name="description"
          content="Estudios geotécnicos bajo Reglamento CIRSOC 401 (SPT Norma ASTM D 1586 y clasificación Casagrande) y movimiento de suelos con maquinaria propia, aporte de tosca, nivelación láser y compactación mecánica controlada en Hudson, Berazategui, Varela, Quilmes y La Plata."
        />
        <meta
          name="keywords"
          content="estudio de suelos zona sur, estudio geotécnico CIRSOC 401, sondeos SPT ASTM D 1586, movimiento de suelos hudson berazategui la plata, aporte de tosca, clasificación Casagrande, preparación de plateas, Darom SA"
        />
        <meta property="og:title" content="Estudio Geotécnico CIRSOC 401 y Movimiento de Suelos | Darom SA" />
        <meta
          property="og:description"
          content="Ingeniería geotécnica bajo Reglamento CIRSOC 401 (SPT ASTM D 1586) y movimiento de suelos con flota pesada propia en Zona Sur GBA y La Plata."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}/services/suelos/`} />
        <meta property="og:image" content={`${SITE_URL}/portadamov1.jpg`} />
        <link rel="canonical" href={`${SITE_URL}/services/suelos/`} />
        <link rel="preload" as="image" href="/portadamov1.jpg" />
        <script type="application/ld+json">{suelosPageSchema}</script>
      </Helmet>

      {/* --- Sección Hero --- */}
      <section className="darom-hero-section position-relative">
        <div
          className="darom-hero-image position-absolute w-100 h-100"
          style={{
            backgroundImage: `url('/portadamov1.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div
          className="position-absolute w-100 h-100"
          style={{
            background:
              'linear-gradient(135deg, rgba(15,15,15,0.82) 0%, rgba(20,20,20,0.68) 50%, rgba(15,15,15,0.86) 100%)',
            zIndex: 1
          }}
        />

        <div className="darom-hero-overlay position-relative" style={{ zIndex: 2 }}>
          <Container>
            <Row className="justify-content-center">
              <Col lg={10} className="text-center">
                <Badge bg="danger" className="mb-3 px-3 py-2 text-uppercase">
                  DAROM GEO · ESTUDIO Y MOVIMIENTO DE SUELOS · ZONA SUR Y LA PLATA
                </Badge>

                <h1 className="text-white display-4 fw-bold mb-3">
                  <span className="d-block">COTA CERO CERTIFICADA:</span>
                  <span className="text-danger">ESTUDIO GEOTÉCNICO</span> Y MOVIMIENTO DE SUELOS
                </h1>

                <p className="text-white lead fs-4 mb-4">
                  Preparamos la base exacta para casas desde cero en countries, edificios y naves industriales bajo <strong>Reglamento CIRSOC 401</strong>, sondeos <strong>SPT (ASTM D 1586)</strong> y movimiento de suelos con flota propia.
                </p>

                <div
                  className="benefits-container p-4 rounded-4 mb-4 mx-auto"
                  style={{
                    maxWidth: '780px',
                    backgroundColor: 'rgba(0, 0, 0, 0.45)',
                    backdropFilter: 'blur(6px)',
                    border: '1px solid rgba(255, 255, 255, 0.14)'
                  }}
                >
                  <ul className="list-unstyled fs-6 row g-3 text-start mb-0">
                    <li className="col-md-6 d-flex align-items-start text-white">
                      <FaCheck className="text-danger mt-1 me-2 flex-shrink-0" />
                      <span>Sondeos SPT (Norma ASTM D 1586), estratigrafía y medición de nivel freático</span>
                    </li>
                    <li className="col-md-6 d-flex align-items-start text-white">
                      <FaCheck className="text-danger mt-1 me-2 flex-shrink-0" />
                      <span>Excavación, desmonte, aporte de tosca y nivelación topográfica láser</span>
                    </li>
                    <li className="col-md-6 d-flex align-items-start text-white">
                      <FaCheck className="text-danger mt-1 me-2 flex-shrink-0" />
                      <span>Ensayos de laboratorio, clasificación Casagrande y compactación mecánica controlada</span>
                    </li>
                    <li className="col-md-6 d-flex align-items-start text-white">
                      <FaCheck className="text-danger mt-1 me-2 flex-shrink-0" />
                      <span>Legajo completo de ingreso e integración con hormigón y materiales gruesos</span>
                    </li>
                  </ul>
                </div>

                <div className="d-flex flex-column flex-sm-row justify-content-center align-items-center gap-3 mb-3">
                  <ContactButton
                    text="COTIZAR ESTUDIO / MOVIMIENTO"
                    sourceComponent="suelos_hero_cta"
                    className="btn-lg px-4 py-3 fw-bold shadow-lg"
                  />
                  <Button
                    variant="outline-light"
                    size="lg"
                    href="#paquetes-suelos"
                    className="px-4 py-3 fw-bold"
                  >
                    VER PAQUETES SUELODRM™
                  </Button>
                </div>

                <GoogleRatingBadge />
              </Col>
            </Row>
          </Container>
        </div>
      </section>

      {/* --- Prueba Social --- */}
      <section className="py-4 bg-light border-bottom">
        <Container>
          <h2 className="h5 text-center fw-bold text-uppercase mb-1 text-dark">
            Constructoras y Marcas Líderes que <span className="text-danger">Acompañan Nuestras Obras</span>
          </h2>
          <p className="text-center text-muted small mb-3">
            Ingeniería de suelos y provisión de insumos junto a fabricantes líderes y grandes empresas de infraestructura.
          </p>

          <div className="suppliers-carousel-container">
            <div className="d-none d-md-block">
              <Carousel indicators={false} interval={3000} pause="hover" touch={true} variant="dark">
                {Array.from({ length: Math.ceil(suppliers.length / 6) }).map((_, slideIndex) => (
                  <Carousel.Item key={`desktop-${slideIndex}`}>
                    <Row className="justify-content-center g-4">
                      {suppliers.slice(slideIndex * 6, (slideIndex + 1) * 6).map((supplier, idx) => (
                        <Col key={`desktop-${slideIndex}-${idx}`} md={2} className="text-center">
                          <div className="supplier-card bg-white p-2 rounded shadow-sm">
                            <img
                              src={supplier.src}
                              alt={supplier.alt}
                              className="supplier-logo img-fluid"
                              loading="lazy"
                              decoding="async"
                              style={{ maxHeight: '55px', objectFit: 'contain' }}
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
                          <div className="supplier-card bg-white p-2 rounded shadow-sm">
                            <img
                              src={supplier.src}
                              alt={supplier.alt}
                              className="supplier-logo img-fluid"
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

      {/* --- Sección Riesgos en Suelos de Zona Sur --- */}
      <section className="darom-section darom-section-dark py-5 bg-dark text-white">
        <Container>
          <div className="text-center mb-4">
            <Badge bg="danger" className="mb-2 px-3 py-2">
              PREVENCIÓN ESTRUCTURAL
            </Badge>
            <h2 className="darom-section-title text-white fw-bold mb-2">
              RIESGOS DE CONSTRUIR SIN ESTUDIO GEOTÉCNICO Y PREPARACIÓN CONTROLADA
            </h2>
            <p className="text-light opacity-75 mx-auto mb-0" style={{ maxWidth: '780px' }}>
              En Hudson, Berazategui, Quilmes, Florencio Varela y La Plata, la presencia de arcillas expansivas pampeanas y napas altas vuelve crítica la validación previa del terreno.
            </p>
          </div>
          <Row className="g-4 my-2">
            {[
              'Fisuras y asentamientos diferenciales en plateas y mamposterías por arcillas expansivas',
              'Humedad ascendente o subpresión por napas freáticas no detectadas a tiempo',
              'Sobrecostos severos por sobredimensionar o recalzar fundaciones mal calculadas',
              'Observaciones o rechazos en aprobaciones de planos municipales y reglamentos de countries'
            ].map((problema, idx) => (
              <Col md={3} sm={6} key={idx}>
                <div className="darom-problem-card text-center h-100 p-4 bg-black bg-opacity-50 border border-danger border-opacity-50 rounded-3 shadow">
                  <FaTimes className="text-danger mb-3" size={28} />
                  <p className="mb-0 text-white small lh-base">{problema}</p>
                </div>
              </Col>
            ))}
          </Row>
          <div className="text-center mt-4">
            <ContactButton
              text="PREVENIR RIESGOS EN MI TERRENO"
              sourceComponent="suelos_risks_cta"
              message="Hola Darom SA, quiero consultar por un estudio geotécnico / preparación de terreno para evitar problemas de fundación."
            />
          </div>
        </Container>
      </section>

      {/* --- Sección Estudio Geotécnico Certificado (CIRSOC 401) --- */}
      <section className="darom-section darom-section-gray py-5 bg-light">
        <Container>
          <Row className="align-items-center g-4">
            <Col md={6}>
              <Badge bg="danger" className="mb-2 px-3 py-2">
                INGENIERÍA GEOTÉCNICA · DAROM GEO
              </Badge>
              <h2 className="fw-bold mb-3 text-dark">
                ESTUDIO DE SUELOS BAJO <span className="text-danger">REGLAMENTO CIRSOC 401</span>
              </h2>
              <p className="text-muted mb-3">
                Relevamos las características físicas y mecánicas de cada estrato del terreno para que tu ingeniero calculista o arquitecto dimensione la fundación exacta con seguridad y economía:
              </p>
              <ul className="mb-4 list-unstyled">
                <li className="mb-2 d-flex align-items-start">
                  <FaCheck className="text-danger mt-1 me-2 flex-shrink-0" />
                  <span>
                    <strong>Reglamento CIRSOC 401:</strong> Cumplimiento integral de la normativa argentina vigente, encuadrando los testigos recuperados como Muestras Clase 2 (punto 4.4.2, Tablas 4.1 y 4.2).
                  </span>
                </li>
                <li className="mb-2 d-flex align-items-start">
                  <FaCheck className="text-danger mt-1 me-2 flex-shrink-0" />
                  <span>
                    <strong>Sondeos SPT (Norma ASTM D 1586):</strong> Ensayo Normal de Penetración con cuchara Modificada de Terzaghi, muestras en tubos de PVC herméticos y medición piezométrica de napa freática.
                  </span>
                </li>
                <li className="mb-2 d-flex align-items-start">
                  <FaCheck className="text-danger mt-1 me-2 flex-shrink-0" />
                  <span>
                    <strong>Ensayos de Laboratorio (Casagrande):</strong> Contenido natural de humedad, límite líquido, límite plástico, granulometría por lavado sobre tamiz Nº 200 y clasificación por Sistema Unificado de Casagrande.
                  </span>
                </li>
                <li className="d-flex align-items-start">
                  <FaCheck className="text-danger mt-1 me-2 flex-shrink-0" />
                  <span>
                    <strong>Informe y Memoria Técnica:</strong> Croquis de sondeos, perfiles estratigráficos, tensiones admisibles, sistemas de fundación factibles y recomendaciones para pileta, arcillas expansivas y movimiento de suelos.
                  </span>
                </li>
              </ul>
              <ContactButton
                text="SOLICITAR ESTUDIO GEOTÉCNICO"
                sourceComponent="suelos_geotecnia_cta"
                message="Hola Darom SA, quiero cotizar un Estudio de Suelos bajo CIRSOC 401 para mi proyecto."
              />
            </Col>
            <Col md={6}>
              <img
                src="/estudiosuelo.jpg"
                alt="Perforación geotécnica SPT (ASTM D 1586) bajo Reglamento CIRSOC 401 en Zona Sur - Darom SA"
                className="img-fluid rounded-4 shadow-lg w-100"
                loading="lazy"
                decoding="async"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* --- Matriz Técnica Normativa (HTML Citable por IAs) --- */}
      <section className="py-5 bg-white border-top border-bottom">
        <Container>
          <div className="text-center mb-4">
            <Badge bg="dark" className="mb-2 px-3 py-2">
              PROTOCOLO NORMATIVO CIRSOC 401 / ASTM D 1586
            </Badge>
            <h2 className="darom-section-title fw-bold mb-2">
              ENSAYOS GEOTÉCNICOS Y <span className="text-danger">PREPARACIÓN DEL TERRENO</span>
            </h2>
            <p className="text-muted mx-auto mb-0" style={{ maxWidth: '820px' }}>
              Cada etapa de campaña, laboratorio y movimiento de tierras responde a criterios técnicos verificables para viviendas, edificios y naves industriales.
            </p>
          </div>

          <div className="table-responsive shadow-sm rounded-4 border">
            <Table hover className="mb-0 align-middle">
              <thead className="table-dark">
                <tr>
                  <th className="py-3 px-3">Ensayo / Etapa</th>
                  <th className="py-3 px-3">Normativa / Referencia</th>
                  <th className="py-3 px-3">Qué Evalúa o Ejecuta</th>
                  <th className="py-3 px-3">Aplicación en Obra</th>
                </tr>
              </thead>
              <tbody>
                {geotechnicalMatrix.map((row, idx) => (
                  <tr key={idx}>
                    <td className="fw-bold text-danger px-3">{row.assay}</td>
                    <td className="small fw-semibold text-dark px-3 text-nowrap">{row.norm}</td>
                    <td className="small text-muted px-3">{row.purpose}</td>
                    <td className="small text-dark px-3">{row.application}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Container>
      </section>

      {/* --- Etapas del Estudio Geotécnico --- */}
      <section className="darom-section darom-section-light py-5 bg-light">
        <Container>
          <h2 className="darom-section-title text-center fw-bold mb-5">
            ETAPAS DEL <span className="text-danger">ESTUDIO GEOTÉCNICO</span>
          </h2>
          <Row className="g-4">
            {fasesEstudio.map((fase, idx) => (
              <Col md={3} sm={6} key={idx} className="text-center">
                <div className="bg-white p-4 rounded-4 shadow-sm border h-100">
                  <div
                    className="bg-danger text-white rounded-circle d-inline-flex justify-content-center align-items-center mb-3 shadow fw-bold"
                    style={{ width: '56px', height: '56px', fontSize: '1.1rem' }}
                  >
                    {fase.step}
                  </div>
                  <h3 className="h5 fw-bold text-dark mb-2">{fase.title}</h3>
                  <p className="text-muted small mb-0">{fase.text}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* --- Sección Movimiento de Suelos y Tosca --- */}
      <section className="darom-section darom-section-dark py-5 bg-dark text-white">
        <Container>
          <Row className="align-items-center g-4">
            <Col md={6} className="order-md-2 ps-md-5">
              <Badge bg="danger" className="mb-2 px-3 py-2">
                EJECUCIÓN CON FLOTA PROPIA
              </Badge>
              <h2 className="fw-bold mb-3 text-white">
                MOVIMIENTO DE SUELOS Y <span className="text-danger">TOSCA COMPACTADA</span>
              </h2>
              <p className="text-light opacity-90 mb-4">
                Ejecutamos la preparación integral del terreno con maquinaria vial propia, evitando demoras de subcontratistas y preparando la base según el estudio geotécnico antes de hormigonar:
              </p>
              <ul className="mb-4 list-unstyled">
                <li className="mb-2 d-flex align-items-start">
                  <FaCheck className="text-danger mt-1 me-2 flex-shrink-0" />
                  <span>Destape de suelo vegetal, excavación de cajas, zapatas y zanjas</span>
                </li>
                <li className="mb-2 d-flex align-items-start">
                  <FaCheck className="text-danger mt-1 me-2 flex-shrink-0" />
                  <span>Provisión, distribución y perfilado de suelo seleccionado (tosca calcárea) por capas</span>
                </li>
                <li className="mb-2 d-flex align-items-start">
                  <FaCheck className="text-danger mt-1 me-2 flex-shrink-0" />
                  <span>Nivelación topográfica láser para cotas y pendientes de proyecto</span>
                </li>
                <li className="d-flex align-items-start">
                  <FaCheck className="text-danger mt-1 me-2 flex-shrink-0" />
                  <span>Compactación mecánica controlada por capas con rodillo vibratorio pesado de 13 toneladas</span>
                </li>
              </ul>
              <ContactButton
                variant="danger"
                text="COTIZAR MOVIMIENTO DE SUELOS"
                sourceComponent="suelos_movimiento_cta"
                message="Hola Darom SA, quiero cotizar movimiento de suelos / aporte de tosca y compactación para mi obra."
              />
            </Col>
            <Col md={6} className="order-md-1">
              <img
                src="/portadamov5.jpg"
                alt="Maquinaria pesada de Darom SA ejecutando movimiento de suelos y nivelación láser"
                className="img-fluid rounded-4 shadow-lg border border-secondary w-100"
                loading="lazy"
                decoding="async"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* --- Flota Pesada Propia --- */}
      <section className="darom-section darom-section-gray py-5 bg-light">
        <Container>
          <div className="text-center mb-5">
            <Badge bg="danger" className="mb-2 px-3 py-2">
              EQUIPAMIENTO VIAL PROPIO
            </Badge>
            <h2 className="darom-section-title fw-bold mb-0">
              NUESTRA <span className="text-danger">FLOTA DE MOVIMIENTO</span>
            </h2>
          </div>
          <Row className="g-4">
            {equiposMovimiento.map((equipo, idx) => (
              <Col md={4} key={idx}>
                <div className="darom-card darom-card-danger text-center bg-white p-3 rounded-4 shadow-sm border h-100">
                  <img
                    src={equipo.img}
                    alt={`${equipo.name} - Flota propia Darom SA`}
                    className="img-fluid mb-3 rounded-3 shadow-sm w-100"
                    style={{ height: '210px', objectFit: 'cover' }}
                    loading="lazy"
                    decoding="async"
                  />
                  <h3 className="h5 fw-bold text-dark mb-2">{equipo.name}</h3>
                  <p className="text-muted small mb-0">{equipo.spec}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* --- Garantías Operativas --- */}
      <section className="darom-section darom-section-light py-5 bg-white border-top">
        <Container>
          <h2 className="darom-section-title text-center fw-bold mb-5">
            RESPALDO TÉCNICO Y <span className="text-danger">GARANTÍAS EN OBRA</span>
          </h2>
          <Row className="g-4">
            {garantiasData.map((item, index) => (
              <Col md={4} key={index}>
                <div className="darom-card darom-card-danger text-center h-100 p-4 shadow-sm border rounded-4 bg-light">
                  <div className="darom-card-icon text-danger mb-3" style={{ fontSize: '2.2rem' }}>
                    {item.icon}
                  </div>
                  <h3 className="h5 fw-bold text-dark mb-2">{item.title}</h3>
                  <p className="text-muted small mb-0">{item.text}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* --- Paquetes SUELODRM™ (100% Rojo, Negro y Blanco - Sin Amarillo) --- */}
      <section id="paquetes-suelos" className="darom-section darom-section-light py-5 bg-light border-top">
        <Container>
          <div className="text-center mb-5">
            <Badge bg="danger" className="mb-2 px-3 py-2">
              SOLUCIONES A MEDIDA
            </Badge>
            <h2 className="darom-section-title fw-bold mb-2">
              PAQUETES DE <span className="text-danger">ESTUDIO Y SUELOS</span>
            </h2>
            <p className="text-muted mb-0">
              Elegí el alcance técnico según la escala y carga estructural de tu obra
            </p>
          </div>

          <Row className="g-4">
            <Col lg={4}>
              <div className="darom-package-card bg-white border p-4 rounded-4 shadow-sm h-100 d-flex flex-column">
                <h3 className="h4 fw-bold text-dark mb-2">1. Estudio Básico SUELODRM™</h3>
                <p className="fw-bold text-danger small mb-3">
                  Estudio geotécnico CIRSOC 401 para obras residenciales
                </p>
                <ul className="mb-4 flex-grow-1 list-unstyled text-muted small">
                  <li className="mb-2">
                    <FaCheck className="text-danger me-2" />2 sondeos SPT de 6 m en vivienda + 1 de 3 m en pileta (ASTM D 1586)
                  </li>
                  <li className="mb-2">
                    <FaCheck className="text-danger me-2" />Humedad natural, límites líquido/plástico, tamiz Nº 200 y Casagrande
                  </li>
                  <li className="mb-2">
                    <FaCheck className="text-danger me-2" />Medición de nivel freático, perfiles estratigráficos y tensiones admisibles
                  </li>
                  <li className="mb-2">
                    <FaCheck className="text-danger me-2" />Informe técnico CIRSOC 401 y documentación de ingreso (plazo: 12 días)
                  </li>
                </ul>
                <div className="mt-auto">
                  <p className="fw-bold small text-dark bg-light p-2 rounded text-center border mb-3">
                    Ideal para: Casas desde cero en countries y lotes urbanos
                  </p>
                  <ContactButton
                    text="COTIZAR SUELODRM™"
                    sourceComponent="suelos_pkg_basico"
                    projectType="casa_desde_cero"
                    message="Hola Darom SA, quiero cotizar el Paquete 1 (Estudio Básico SUELODRM™) para una vivienda."
                    className="w-100"
                  />
                </div>
              </div>
            </Col>

            <Col lg={4}>
              <div className="darom-package-card bg-white border border-2 border-danger p-4 rounded-4 shadow-lg h-100 d-flex flex-column position-relative">
                <div className="position-absolute top-0 start-50 translate-middle badge bg-danger rounded-pill px-3 py-2">
                  ALTA EXIGENCIA
                </div>
                <h3 className="h4 fw-bold text-dark mb-2 mt-2">2. Estudio INDUSTRIALDRM™</h3>
                <p className="fw-bold text-danger small mb-3">
                  Análisis geotécnico profundo para grandes cargas
                </p>
                <ul className="mb-4 flex-grow-1 list-unstyled text-muted small">
                  <li className="mb-2">
                    <FaCheck className="text-danger me-2" />Perforaciones SPT (ASTM D 1586) dimensionadas según proyecto
                  </li>
                  <li className="mb-2">
                    <FaCheck className="text-danger me-2" />Ensayos físicos de laboratorio y clasificación por Sistema Unificado de Casagrande
                  </li>
                  <li className="mb-2">
                    <FaCheck className="text-danger me-2" />Medición piezométrica de napas freáticas y parámetros de corte
                  </li>
                  <li className="mb-2">
                    <FaCheck className="text-danger me-2" />Informe bajo Reglamento CIRSOC 401 y legajo rubricado de Seguridad e Higiene
                  </li>
                </ul>
                <div className="mt-auto">
                  <p className="fw-bold small text-dark bg-light p-2 rounded text-center border mb-3">
                    Ideal para: Naves industriales, edificios y playas logísticas
                  </p>
                  <ContactButton
                    text="COTIZAR INDUSTRIALDRM™"
                    sourceComponent="suelos_pkg_industrial"
                    projectType="nave_industrial"
                    message="Hola Darom SA, quiero cotizar el Paquete 2 (Estudio INDUSTRIALDRM™) para una nave industrial / edificio."
                    className="w-100"
                  />
                </div>
              </div>
            </Col>

            <Col lg={4}>
              <div className="darom-package-card bg-dark text-white border border-danger p-4 rounded-4 shadow-lg h-100 d-flex flex-column">
                <h3 className="h4 fw-bold text-white mb-2">3. SOLUCIÓN SUELO360™</h3>
                <p className="fw-bold text-danger small mb-3">
                  Estudio Geotécnico + Movimiento de Suelos y Aporte de Tosca
                </p>
                <ul className="mb-4 flex-grow-1 list-unstyled text-light opacity-90 small">
                  <li className="mb-2">
                    <FaCheck className="text-danger me-2" />Estudio geotécnico completo bajo Reglamento CIRSOC 401 (SPT ASTM D 1586)
                  </li>
                  <li className="mb-2">
                    <FaCheck className="text-danger me-2" />Excavación, aporte de tosca y nivelación topográfica láser
                  </li>
                  <li className="mb-2">
                    <FaCheck className="text-danger me-2" />Compactación mecánica controlada por capas con rodillo vibratorio de 13 tn
                  </li>
                  <li className="mb-2">
                    <FaCheck className="text-danger me-2" />Responsabilidad técnica unificada y coordinación directa con platea
                  </li>
                </ul>
                <div className="mt-auto">
                  <p className="fw-bold small bg-white bg-opacity-10 p-2 rounded text-center text-white border border-danger border-opacity-50 mb-3">
                    Solución integral llave en mano de cota cero
                  </p>
                  <ContactButton
                    text="COTIZAR SUELO360™"
                    sourceComponent="suelos_pkg_360"
                    projectType="nave_industrial"
                    message="Hola Darom SA, quiero cotizar la Solución Integral SUELO360™ (Estudio CIRSOC 401 + Movimiento de Suelos y Tosca)."
                    className="w-100"
                  />
                </div>
              </div>
            </Col>
          </Row>

          {/* Sinergia Obra Gruesa Integral */}
          <div className="bg-white p-4 rounded-4 border shadow-sm mt-5">
            <Row className="align-items-center g-3">
              <Col lg={7}>
                <div className="d-flex align-items-start">
                  <FaLayerGroup className="text-danger me-3 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="h5 fw-bold text-dark mb-1">
                      ¿Seguís con la Platea, la Estructura o un Piso Industrial?
                    </h3>
                    <p className="small text-muted mb-0">
                      Evitá reclamos cruzados entre el suelero y la hormigonera. En Darom SA conectamos tu terreno preparado directamente con el hormigón elaborado de planta PITEC, los materiales gruesos o nuestro sistema de pisos industriales.
                    </p>
                  </div>
                </div>
              </Col>
              <Col lg={5} className="d-flex flex-wrap justify-content-lg-end gap-2">
                <Button as={Link} to="/services/hormigon/" variant="outline-dark" size="sm" className="fw-bold">
                  Hormigón y Bombeo <FaArrowRight className="ms-1" size={11} />
                </Button>
                <Button as={Link} to="/services/materiales/" variant="outline-dark" size="sm" className="fw-bold">
                  Materiales Gruesos <FaArrowRight className="ms-1" size={11} />
                </Button>
                <Button as={Link} to="/services/pisos/" variant="outline-danger" size="sm" className="fw-bold">
                  Pisos DRM 360™ <FaArrowRight className="ms-1" size={11} />
                </Button>
              </Col>
            </Row>
          </div>
        </Container>
      </section>

      {/* --- Testimonios Verificados --- */}
      <section id="reviews" className="darom-section darom-section-light py-5 bg-white border-top">
        <Container>
          <div className="text-center mb-5">
            <h2 className="darom-section-title fw-bold mb-3">
              EXPERIENCIAS EN <span className="text-danger">OBRAS REALES</span>
            </h2>
            <div className="d-flex justify-content-center">
              <div className="d-inline-flex align-items-center py-2 px-4 shadow-sm bg-light rounded-pill border">
                <FaGoogle className="text-danger me-2" size={20} />
                <div className="d-flex align-items-center mx-2 border-end border-secondary border-opacity-25 pe-3">
                  <span className="text-dark fw-bold fs-5 me-1">{CONTACT_INFO.googleRating}</span>
                  <FaStar className="text-warning" size={18} />
                </div>
                <span className="text-muted small ms-2 fw-semibold">
                  {CONTACT_INFO.googleReviewsLabel}
                </span>
              </div>
            </div>
          </div>

          <div className="d-none d-md-block">
            <Carousel indicators={false} interval={5000} variant="dark">
              {[...Array(Math.ceil(testimonios.length / 3))].map((_, i) => (
                <Carousel.Item key={`d-${i}`}>
                  <Row className="g-4 pb-4">
                    {testimonios.slice(i * 3, i * 3 + 3).map((testimonio, idx) => (
                      <Col md={4} key={`desktop-${i}-${idx}`}>
                        <div className="darom-testimonial-card h-100 p-4 text-center bg-light border rounded-4 shadow-sm">
                          <div className="text-warning mb-3">
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                          </div>
                          <p className="fst-italic text-muted small mb-4">"{testimonio.text}"</p>
                          <p className="fw-bold text-dark mb-0">{testimonio.author}</p>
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
                  <div
                    className="darom-testimonial-card mx-auto p-4 text-center bg-light border rounded-4 shadow-sm mb-5"
                    style={{ maxWidth: '92%' }}
                  >
                    <div className="text-warning mb-3">
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                    </div>
                    <p className="fst-italic text-muted small mb-4">"{testimonio.text}"</p>
                    <p className="fw-bold text-dark mb-0">{testimonio.author}</p>
                    <div className="text-danger small fw-semibold">{testimonio.role}</div>
                  </div>
                </Carousel.Item>
              ))}
            </Carousel>
          </div>
        </Container>
      </section>

      {/* --- Preguntas Frecuentes Técnicas (GEO / IA) --- */}
      <section className="py-5 bg-light border-top">
        <Container>
          <div className="text-center mb-4">
            <Badge bg="danger" className="mb-2 px-3 py-2">
              PREGUNTAS FRECUENTES
            </Badge>
            <h2 className="darom-section-title fw-bold mb-2">
              CONSULTAS SOBRE <span className="text-danger">GEOTECNIA Y MOVIMIENTO</span>
            </h2>
          </div>
          <Row>
            <Col lg={9} className="mx-auto">
              <Accordion defaultActiveKey="0" className="shadow-sm rounded-3 overflow-hidden">
                {suelosFaqs.map((faq, idx) => (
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

      {/* --- CTA Final --- */}
      <section className="darom-section bg-danger text-white py-5">
        <Container className="text-center">
          <h2 className="mb-3 fw-bold display-6">
            ¿ARRANCÁS TU OBRA DESDE CERO EN ZONA SUR O LA PLATA?
          </h2>
          <p className="lead mb-4 mx-auto" style={{ maxWidth: '760px' }}>
            Atención comercial desde <strong>{SEDES.oficinaComercial.edificio} ({SEDES.oficinaComercial.localidad})</strong> y despacho operativo desde <strong>PITEC Florencio Varela</strong>.
          </p>
          <div className="d-flex flex-column align-items-center">
            <ContactButton
              text="COTIZAR POR WHATSAPP AHORA"
              variant="dark"
              sourceComponent="suelos_bottom_cta"
              className="px-5 py-3 shadow-sm fs-5"
            />
            <span className="small text-white opacity-90 mt-3">
              WhatsApp Comercial Directo: <strong>{CONTACT_INFO.whatsappDisplay}</strong>
            </span>
          </div>
        </Container>
      </section>
    </div>
  );
}

export default Suelos;