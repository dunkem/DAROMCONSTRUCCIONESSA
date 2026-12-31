import React, { useRef, useState, useEffect, useMemo } from 'react';
import {
  Container,
  Row,
  Col,
  Button,
  Carousel,
  Table,
  Form,
  Badge,
  Accordion
} from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {
  FaWhatsapp,
  FaCheckCircle,
  FaPlay,
  FaPause,
  FaStar,
  FaGoogle,
  FaCheck,
  FaCalculator,
  FaVials,
  FaClipboardCheck,
  FaLayerGroup,
  FaArrowRight
} from 'react-icons/fa';
import { Helmet } from 'react-helmet';
import {
  CONTACT_INFO,
  SEDES,
  SITE_URL,
  DAROM_LAB_INFO,
  ENABLE_ISO_9001_HORMIGON,
  MIN_MIXER_VOLUME_M3,
  getWhatsAppUrl,
  trackLeadConversion
} from '../config/daromConfig';
import portada from './portada.webp';
import './Hormigon.css';

// --------------------------------------------------------
// 1. DATOS TÉCNICOS Y COMERCIALES (GEO / SEO)
// --------------------------------------------------------
const benefits = [
  {
    src: '/elegirnoslaboratorio.png',
    title: 'LABORATORIO DAROM LAB',
    description:
      'Muestreo en planta y obra con rotura de probetas a 7 y 28 días (IRAM 1524/1546) en prensa digital calibrada UTEST UTC-4712.'
  },
  {
    src: '/elegirnosticket.png',
    title: 'TICKET DE PESADA ELECTRÓNICA',
    description:
      'Dosificación automatizada con comprobante exacto de pesada por carga para verificar volumen y proporción de materiales.'
  },
  {
    src: '/elegirnoscargaprecintada.png',
    title: 'CARGA PRECINTADA INVIOLABLE',
    description:
      'Precinto físico de seguridad colocado al salir de nuestra planta en PITEC para resguardar la mezcla durante todo el traslado.'
  },
  {
    src: '/elegirnosseguimiento.png',
    title: 'RASTREO SATELITAL GPS',
    description:
      'Seguimiento en tiempo real del mixer desde planta hasta tu obra para sincronizar cuadrillas y equipos de bombeo sin demoras.'
  }
];

const hormigonTechnicalMatrix = [
  {
    category: 'H-8 / H-13',
    type: 'No Estructural / Limpieza',
    slump: 'Asentamiento 8 a 12 cm (Directo)',
    applications:
      'Hormigón de limpieza bajo fundaciones, contrapisos sobre terreno natural, nivelaciones y rellenos no estructurales.',
    normative: 'IRAM 1666 / CIRSOC 200 vigente'
  },
  {
    category: 'H-17 / H-21',
    type: 'Estructural Residencial y Bombeable',
    slump: 'Asentamiento 10 a 18 cm (Directo o Bombeable)',
    applications:
      'Plateas de fundación, zapatas, vigas de encadenado, columnas y losas para viviendas desde cero, obras particulares y obra civil.',
    normative: 'CIRSOC 200 vigente / IRAM 1666'
  },
  {
    category: 'H-25 / H-30',
    type: 'Estructural Media y Alta Exigencia',
    slump: 'Asentamiento 12 a 19 cm (Piedra 6/20 Bombeable)',
    applications:
      'Edificios multifamiliares, vigas aéreas, tabiques, cabezales de pilotes, piscinas, pavimentos urbanos y pisos industriales.',
    normative: 'CIRSOC 200 vigente / IRAM 1524-1546'
  },
  {
    category: 'H-35 / H-38 / H-47',
    type: 'Alta Resistencia e Infraestructura',
    slump: 'Diseño reológico con aditivos superfluidificantes',
    applications:
      'Naves logísticas de carga pesada, estructuras pretensadas/postensadas, obras viales, puentes y ambientes de alta agresividad.',
    normative: 'CIRSOC 200 vigente (Durabilidad)'
  },
  {
    category: 'RDC 100 a RDC 300',
    type: 'Relleno de Densidad Controlada',
    slump: 'Fluido autonivelante (sin vibrado)',
    applications:
      'Tapado rápido de zanjas, tendidos sanitarios/pluviales, rellenos bajo pavimentos y nivelación uniforme sin compactación mecánica.',
    normative: 'Dosificación controlada en planta'
  },
  {
    category: 'Gunitados y Especiales',
    type: 'H-21 a H-38 Proyectables / A Medida',
    slump: 'Con fibras Sika, hidrófugos, livianos o vistos',
    applications:
      'Proyección neumática en taludes y piscinas, submuraciones impermeables, hormigón arquitectónico visto y losas con macrofibra estructural.',
    normative: 'IRAM 1666 / Tecnología Sika'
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

const stats = [
  { value: '+45', label: 'Años desde 1978' },
  { value: '+3000', label: 'Obras abastecidas' },
  { value: 'H8-H47', label: 'Rango estructural' },
  { value: '7 y 28d', label: 'Ensayos DAROM LAB' }
];

const pumpingEquipment = [
  {
    src: '/bombaarrastre.png',
    alt: 'Bomba estacionaria de arrastre CIFA SP 750 - Flota propia de 11 bombas Darom SA'
  },
  {
    src: '/bombapluma.png',
    alt: 'Camión Bomba Pluma SX36/32 para hormigonado en altura - Flota propia Darom SA'
  }
];

const testimonios = [
  {
    text: 'Excelente experiencia. Muy organizado, con seguimiento GPS del trayecto del camión, y el conductor, súper amable y muy colaborativo para facilitar la descarga. Recomiendo!',
    author: 'Sebastian Leis',
    project: 'Hormigón Elaborado con Rastreo GPS',
    rating: 5
  },
  {
    text: 'Los mejores! Llené la platea y 3 losas de hormigón de ellos, todo 10 puntos! Se destaca la atención, los productos y el servicio de entrega!',
    author: 'Pablo Laurito',
    project: 'Platea y 3 Losas - Vivienda Completa',
    rating: 5
  },
  {
    text: 'Super puntuales y están siempre al contacto con vos! Ya hormigonamos unas 6 veces y siempre llegaron en horario, un lujo!',
    author: 'Ricardo Ramos',
    project: '6 Coladas Programadas',
    rating: 5
  },
  {
    text: 'Excelente atención y logística. Fueron puntuales y organizados. Salió perfecto el trabajo, volveremos a contratarlos seguramente.',
    author: 'Construcciones La Plata',
    project: 'Empresa Constructora',
    rating: 5
  },
  {
    text: 'Un poco ajustado el cálculo del hormigón que llevaba y no alcanzó, pero lo solucionaron con una rapidez increíble. Muy recomendable!! Calidad y cordialidad.',
    author: 'Patri Desvoignes',
    project: 'Respuesta Rápida desde Planta',
    rating: 5
  },
  {
    text: 'Excelente servicio de parte de todo el equipo de Darom, desde la recepción del pedido hasta su finalización. El equipo de bombeo muy amable.',
    author: 'Daniel Bobadilla',
    project: 'Hormigón Elaborado + Servicio de Bombeo',
    rating: 5
  }
];

const hormigonFaqs = [
  {
    question: '¿Qué resistencia de hormigón necesito para una platea, losa o piso industrial?',
    answer:
      'Como criterio habitual en obra (siempre sujeto al cálculo de tu ingeniero o arquitecto): H-8 o H-13 se emplean en contrapisos y hormigón de limpieza; H-21 es el estándar más utilizado en plateas, encadenados, columnas y losas de viviendas; H-25 y H-30 se especifican en edificios, vigas exigidas, piscinas, pavimentos y pisos industriales; y H-35 a H-47 en infraestructura pesada o ambientes agresivos bajo Reglamento CIRSOC 200 vigente.'
  },
  {
    question: '¿Cuándo conviene contratar Bomba Pluma y cuándo Bomba de Arrastre estacionaria?',
    answer:
      'Operamos una flota propia de 11 bombas de hormigón entre equipos pluma y estacionarios. La Bomba Pluma (incluyendo equipos SX36/32 de hasta 130 m³/h) cuenta con brazo hidráulico articulado ideal para hormigonar losas en altura, edificios y grandes superficies con rapidez. La Bomba Estacionaria de Arrastre (incluyendo modelos CIFA SP 750 de 50-100 m³/h) trabaja mediante tendido de cañerías por suelo, siendo la solución óptima en obras con cables bajos o arboleda, frentes angostos o coladas a gran distancia horizontal hacia el fondo del lote.'
  },
  {
    question: '¿Cómo certifica DAROM LAB la resistencia real del hormigón entregado?',
    answer:
      'Nuestro Departamento de Calidad (DAROM LAB) realiza toma de muestras tanto en despacho de Planta como en Obra, identificadas por Nro. de Remito, ID de Laboratorio y sector colado. Las probetas se moldean y curan según normas IRAM 1524 e IRAM 1546, ensayándose a compresión a 7 días (resistencia temprana) y 28 días (resistencia de aceptación) en prensa digital UTEST modelo UTC-4712 con calibración metrológica anual vigente.'
  },
  {
    question: '¿En qué zonas entregan hormigón elaborado y cómo evitan demoras en obra?',
    answer:
      'Despachamos directamente desde nuestra planta industrial en PITEC (Florencio Varela), cubriendo radios óptimos de fraguado hacia Guillermo E. Hudson, Berazategui, Florencio Varela, Quilmes, La Plata, City Bell, Gonnet, Avellaneda, Lanús, Almirante Brown y CABA Sur. Todos los mixers cuentan con precinto de planta, ticket de pesada electrónica y rastreo GPS en tiempo real.'
  },
  {
    question: '¿Puedo unificar el hormigón con la compra de hierro, mallas y movimiento de suelo?',
    answer:
      'Sí. En Darom SA podés centralizar el estudio y movimiento de suelo con tosca compactada, el hierro estructural Acindar / mallas electrosoldadas / film / ladrillos y el hormigón elaborado con bombeo. Esto agiliza el ingreso a cualquier obra con flota propia y documentación (ART y seguros) al día.'
  }
];

const PROJECT_OPTIONS = [
  {
    value: 'casa_desde_cero',
    label: 'Casa desde cero / Obra Particular',
    suggestedResistance: 'H-21 Bombeable (Platea / Losa / Vigas)'
  },
  {
    value: 'edificio',
    label: 'Edificio Multifamiliar / Obra Comercial',
    suggestedResistance: 'H-25 / H-30 Bombeable Estructural'
  },
  {
    value: 'nave_industrial',
    label: 'Nave Logística / Piso Industrial / Playón',
    suggestedResistance: 'H-30 Industrial / Con Fibra Sika'
  },
  {
    value: 'platea_losa',
    label: 'Platea o Losa puntual',
    suggestedResistance: 'H-21 Bombeable (Platea / Losa / Vigas)'
  },
  {
    value: 'refaccion_menor',
    label: 'Contrapiso / Ampliación o Refacción menor',
    suggestedResistance: 'H-13 / H-17 Convencional'
  }
];

const hormigonPageSchema = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/services/hormigon#service`,
      name: 'Hormigón Elaborado Certificado y Servicio de Bombeo',
      url: `${SITE_URL}/services/hormigon/`,
      provider: { '@id': `${SITE_URL}/#organization` },
      serviceType: 'Elaboración y Bombeo de Hormigón Estructural',
      areaServed: [
        'Guillermo Enrique Hudson',
        'Berazategui',
        'Florencio Varela',
        'Quilmes',
        'La Plata',
        'Avellaneda',
        'Lanús',
        'Zona Sur Gran Buenos Aires'
      ],
      description: `Producción de hormigón elaborado H-8 a H-47, RDC 100-300 y hormigones especiales bajo Reglamento CIRSOC 200 vigente e IRAM 1666 en planta PITEC Florencio Varela. Control tecnológico propio en DAROM LAB (IRAM 1524/1546 a 7 y 28 días en prensa UTEST UTC-4712) y servicio de bombeo con flota propia de 11 bombas entre plumas (SX36/32) y estacionarias (CIFA SP 750).${
        ENABLE_ISO_9001_HORMIGON ? ' Gestión de Calidad certificada ISO 9001.' : ''
      }`,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Catálogo de Hormigones Elaborados y Bombeo Darom SA',
        itemListElement: hormigonTechnicalMatrix.map((item) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: `Hormigón ${item.category} (${item.type})`,
            description: `${item.applications} Normativa: ${item.normative}.`
          }
        }))
      }
    },
    {
      '@type': 'FAQPage',
      mainEntity: hormigonFaqs.map((faq) => ({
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
// 2. SUB-COMPONENTES
// --------------------------------------------------------
const ContactButton = ({
  text = 'CONTACTAR ASESOR',
  message = 'Hola Darom SA, vi su página de Hormigón Elaborado y quiero solicitar una cotización.',
  sourceComponent = 'hormigon_cta',
  variant = 'danger',
  size = 'lg',
  className = '',
  center = false,
  isIntegral = false
}) => {
  const handleClick = () => {
    trackLeadConversion({
      service: 'hormigon',
      sourceComponent,
      isIntegralProject: isIntegral
    });
  };

  const btn = (
    <Button
      href={getWhatsAppUrl(message)}
      onClick={handleClick}
      target="_blank"
      rel="noopener noreferrer"
      className={`hormigon-cta-button fw-bold shadow-sm ${className}`}
      variant={variant}
      size={size}
    >
      <FaWhatsapp className="me-2" size={20} /> {text}
    </Button>
  );

  return center ? <div className="text-center my-3">{btn}</div> : btn;
};

const GoogleRatingBadge = ({ className = '' }) => (
  <a
    href="#reviews"
    className={`d-inline-flex align-items-center text-decoration-none py-2 px-4 shadow-sm bg-white rounded-pill google-rating-badge ${className}`}
    style={{ transition: 'transform 0.2s', whiteSpace: 'nowrap' }}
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
);

const QualityBadges = () => (
  <div className="loma-negra-badge">
    <p className="badge-label">CALIDAD CIRSOC 200 Y DAROM LAB</p>
    <div className="d-flex align-items-center justify-content-center gap-3">
      <img
        src="/logolomanegra.png"
        alt="Cemento Loma Negra - Aliado Darom SA"
        decoding="async"
        style={{ height: '40px', objectFit: 'contain' }}
      />
      <div className="vr text-white opacity-50" style={{ minHeight: '30px' }}></div>
      <img
        src="/CADHE-Logo.png"
        alt="Miembro CADHE - Cámara Argentina del Hormigón Elaborado"
        decoding="async"
        style={{ height: '40px', objectFit: 'contain' }}
      />
    </div>
  </div>
);

const BenefitCard = ({ benefit, index, isActive, onHover }) => (
  <div
    className={`hormigon-benefit-card h-100 ${isActive ? 'active' : ''}`}
    onMouseEnter={() => onHover(index)}
    onTouchStart={() => onHover(index)}
  >
    <div className="hormigon-benefit-logo-container">
      <img
        src={benefit.src}
        alt={benefit.title}
        className="hormigon-benefit-img"
        loading="lazy"
        decoding="async"
      />
    </div>
    <h3 className="hormigon-benefit-title">{benefit.title}</h3>
    <p className="hormigon-benefit-text">{benefit.description}</p>
  </div>
);

// --------------------------------------------------------
// CALCULADORA INTERACTIVA DE M³ (CON CUIDADO DE PÍXEL ADS)
// --------------------------------------------------------
const ConcreteCalculator = () => {
  const [calcMode, setCalcMode] = useState('dimensions'); // 'dimensions' | 'direct'
  const [projectType, setProjectType] = useState('casa_desde_cero');
  const [lengthM, setLengthM] = useState('10');
  const [widthM, setWidthM] = useState('8');
  const [thicknessCm, setThicknessCm] = useState('18');
  const [directM3, setDirectM3] = useState('14');
  const [includeMargin, setIncludeMargin] = useState(true);
  const [resistance, setResistance] = useState('H-21 Bombeable (Platea / Losa / Vigas)');
  const [pumpType, setPumpType] = useState('Bomba Pluma');
  const [locality, setLocality] = useState('');
  const [includeCrossSell, setIncludeCrossSell] = useState(false);

  const handleProjectChange = (e) => {
    const newProject = e.target.value;
    setProjectType(newProject);
    const found = PROJECT_OPTIONS.find((opt) => opt.value === newProject);
    if (found) {
      setResistance(found.suggestedResistance);
    }
  };

  const calculation = useMemo(() => {
    let netM3 = 0;
    if (calcMode === 'dimensions') {
      const l = parseFloat(lengthM) || 0;
      const w = parseFloat(widthM) || 0;
      const t = (parseFloat(thicknessCm) || 0) / 100;
      netM3 = l * w * t;
    } else {
      netM3 = parseFloat(directM3) || 0;
    }

    const totalM3 = includeMargin ? netM3 * 1.05 : netM3;
    const roundedNet = Math.max(0, Number(netM3.toFixed(2)));
    const roundedTotal = Math.max(0, Number(totalM3.toFixed(1)));
    const estimatedMixers = roundedTotal > 0 ? Math.ceil(roundedTotal / 8) : 0;

    return {
      netM3: roundedNet,
      totalM3: roundedTotal,
      estimatedMixers
    };
  }, [calcMode, lengthM, widthM, thicknessCm, directM3, includeMargin]);

  const projectLabel =
    PROJECT_OPTIONS.find((p) => p.value === projectType)?.label || 'Obra';

  const whatsappCalculatorMessage = useMemo(() => {
    const dimensionsDetail =
      calcMode === 'dimensions'
        ? `(${lengthM || 0}m x ${widthM || 0}m x ${thicknessCm || 0}cm${
            includeMargin ? ' + 5% margen técnico' : ''
          })`
        : '(cómputo directo)';

    const localityText = locality.trim() ? ` | Localidad: ${locality.trim()}` : '';
    const crossSellText = includeCrossSell
      ? ' | También quiero cotizar materiales gruesos (hierro/cemento/ladrillos) o movimiento de suelos para esta obra.'
      : '';

    return `Hola Darom SA, calculé mi colada en la web y quiero cotizar: Proyecto: ${projectLabel} | Volumen estimado: ${calculation.totalM3} m³ ${dimensionsDetail} | Hormigón: ${resistance} | Descarga: ${pumpType}${localityText}${crossSellText}`;
  }, [
    calcMode,
    lengthM,
    widthM,
    thicknessCm,
    includeMargin,
    locality,
    includeCrossSell,
    projectLabel,
    calculation.totalM3,
    resistance,
    pumpType
  ]);

  const handleCalculatorSubmit = () => {
    const isIntegral =
      includeCrossSell ||
      ['casa_desde_cero', 'edificio', 'nave_industrial'].includes(projectType);

    trackLeadConversion({
      service: 'hormigon_calculadora',
      sourceComponent: 'hormigon_m3_calculator',
      volumeM3: calculation.totalM3,
      projectType,
      isIntegralProject: isIntegral
    });
  };

  return (
    <div className="bg-white rounded-4 shadow-lg border overflow-hidden">
      <div className="bg-dark text-white p-4 border-bottom border-4 border-danger d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2">
        <div>
          <Badge bg="danger" className="mb-2">
            HERRAMIENTA DE CÓMPUTO RÁPIDO
          </Badge>
          <h2 className="h3 fw-bold mb-0 text-white">
            <FaCalculator className="text-danger me-2" />
            Calculadora de m³ de Hormigón y Bombeo
          </h2>
        </div>
        <span className="small text-light opacity-75">
          Calculá tu volumen y enviá el pedido directo a Mesa de Despacho
        </span>
      </div>

      <div className="p-4 p-lg-5">
        <Row className="g-4 align-items-stretch">
          <Col lg={7}>
            <Row className="g-3">
              <Col md={12}>
                <Form.Label className="fw-bold text-dark small text-uppercase">
                  1. Tipo de Proyecto
                </Form.Label>
                <Form.Select value={projectType} onChange={handleProjectChange}>
                  {PROJECT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </Form.Select>
              </Col>

              <Col md={12}>
                <div className="d-flex flex-wrap gap-2 mt-1">
                  <Button
                    type="button"
                    size="sm"
                    variant={calcMode === 'dimensions' ? 'danger' : 'outline-dark'}
                    className="fw-bold"
                    onClick={() => setCalcMode('dimensions')}
                  >
                    Calcular por Medidas (Largo × Ancho × Espesor)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={calcMode === 'direct' ? 'danger' : 'outline-dark'}
                    className="fw-bold"
                    onClick={() => setCalcMode('direct')}
                  >
                    Ya tengo los m³ del plano
                  </Button>
                </div>
              </Col>

              {calcMode === 'dimensions' ? (
                <>
                  <Col xs={6} sm={4}>
                    <Form.Label className="fw-bold text-dark small">Largo (m)</Form.Label>
                    <Form.Control
                      type="number"
                      min="0.5"
                      step="0.1"
                      value={lengthM}
                      onChange={(e) => setLengthM(e.target.value)}
                    />
                  </Col>
                  <Col xs={6} sm={4}>
                    <Form.Label className="fw-bold text-dark small">Ancho (m)</Form.Label>
                    <Form.Control
                      type="number"
                      min="0.5"
                      step="0.1"
                      value={widthM}
                      onChange={(e) => setWidthM(e.target.value)}
                    />
                  </Col>
                  <Col xs={12} sm={4}>
                    <Form.Label className="fw-bold text-dark small">Espesor (cm)</Form.Label>
                    <Form.Control
                      type="number"
                      min="4"
                      step="1"
                      value={thicknessCm}
                      onChange={(e) => setThicknessCm(e.target.value)}
                    />
                    <div className="d-flex gap-1 mt-1">
                      {['10', '15', '20'].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setThicknessCm(preset)}
                          className="btn btn-light border btn-sm py-0 px-2 small text-muted"
                        >
                          {preset}cm
                        </button>
                      ))}
                    </div>
                  </Col>
                </>
              ) : (
                <Col md={12}>
                  <Form.Label className="fw-bold text-dark small">
                    Volumen estimado según cómputo (m³)
                  </Form.Label>
                  <Form.Control
                    type="number"
                    min="1"
                    step="0.5"
                    value={directM3}
                    onChange={(e) => setDirectM3(e.target.value)}
                  />
                </Col>
              )}

              <Col md={12}>
                <Form.Check
                  type="checkbox"
                  id="calc-waste-margin"
                  checked={includeMargin}
                  onChange={(e) => setIncludeMargin(e.target.checked)}
                  label="Sumar +5% de margen técnico recomendado (compensa asentamiento de encofrados/terreno)"
                  className="small text-muted"
                />
              </Col>

              <Col md={6}>
                <Form.Label className="fw-bold text-dark small text-uppercase">
                  2. Resistencia / Mezcla
                </Form.Label>
                <Form.Select
                  value={resistance}
                  onChange={(e) => setResistance(e.target.value)}
                >
                  <option value="H-21 Bombeable (Platea / Losa / Vigas)">
                    H-21 Bombeable (Platea / Losa / Vigas)
                  </option>
                  <option value="H-25 / H-30 Bombeable Estructural">
                    H-25 / H-30 Bombeable Estructural
                  </option>
                  <option value="H-30 Industrial / Con Fibra Sika">
                    H-30 / H-35 Industrial / Con Fibra Sika
                  </option>
                  <option value="H-17 Estructural Liviano">
                    H-17 Estructural Liviano / Encadenados
                  </option>
                  <option value="H-13 / H-8 Convencional">
                    H-13 / H-8 Contrapiso o Limpieza
                  </option>
                  <option value="RDC Relleno de Densidad Controlada">
                    RDC 100-300 (Relleno Fluido Autonivelante)
                  </option>
                  <option value="Consultar con ingeniería Darom">
                    Necesito recomendación técnica
                  </option>
                </Form.Select>
              </Col>

              <Col md={6}>
                <Form.Label className="fw-bold text-dark small text-uppercase">
                  3. Sistema de Descarga
                </Form.Label>
                <Form.Select
                  value={pumpType}
                  onChange={(e) => setPumpType(e.target.value)}
                >
                  <option value="Bomba Pluma">Bomba Pluma (Altura / Gran alcance)</option>
                  <option value="Bomba de Arrastre">
                    Bomba de Arrastre (Cañería por suelo / Cables bajos o fondo de lote)
                  </option>
                  <option value="Directo de Mixer">Descarga Directa de Mixer (Canaleta)</option>
                  <option value="Consultar">Consultar qué equipo conviene</option>
                </Form.Select>
              </Col>

              <Col md={12}>
                <Form.Label className="fw-bold text-dark small">
                  Localidad / Barrio Cerrado / Parque Industrial (opcional)
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Ej: Hudson (Greenville / Abril), Quilmes, Berazategui, La Plata, Varela..."
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                />
              </Col>

              <Col md={12}>
                <div className="p-3 rounded-3 bg-light border border-danger border-opacity-25">
                  <Form.Check
                    type="checkbox"
                    id="calc-cross-sell"
                    checked={includeCrossSell}
                    onChange={(e) => setIncludeCrossSell(e.target.checked)}
                    label={
                      <span className="small fw-semibold text-dark">
                        Quiero cotizar también <strong>materiales gruesos</strong> (hierro Acindar, mallas, cemento, ladrillos) o <strong>movimiento de suelo/tosca</strong> para unificar proveedores en esta obra.
                      </span>
                    }
                  />
                </div>
              </Col>
            </Row>
          </Col>

          {/* Panel de Resultado y Conversión */}
          <Col lg={5}>
            <div className="bg-light rounded-4 p-4 h-100 border d-flex flex-column justify-content-between">
              <div>
                <div className="text-uppercase small fw-bold text-muted mb-1">
                  Volumen Estimado a Solicitar
                </div>
                <div className="display-4 fw-bold text-danger mb-1">
                  {calculation.totalM3} <span className="fs-3 text-dark">m³</span>
                </div>
                {calcMode === 'dimensions' && includeMargin && (
                  <div className="small text-muted mb-3">
                    Volumen geométrico neto: {calculation.netM3} m³ (+5% margen incluido)
                  </div>
                )}

                <hr />

                <ul className="list-unstyled small mb-3">
                  <li className="mb-2 d-flex justify-content-between">
                    <span className="text-muted">Mixers estimados (ref. 8 m³):</span>
                    <strong className="text-dark">
                      {calculation.estimatedMixers}{' '}
                      {calculation.estimatedMixers === 1 ? 'camión mixer' : 'camiones mixer'}
                    </strong>
                  </li>
                  <li className="mb-2 d-flex justify-content-between">
                    <span className="text-muted">Mezcla seleccionada:</span>
                    <strong className="text-dark text-end ms-2">{resistance}</strong>
                  </li>
                  <li className="mb-2 d-flex justify-content-between">
                    <span className="text-muted">Modalidad de colada:</span>
                    <strong className="text-dark">{pumpType}</strong>
                  </li>
                  <li className="d-flex justify-content-between">
                    <span className="text-muted">Control incluido:</span>
                    <strong className="text-dark">Pesada + Precinto + GPS</strong>
                  </li>
                </ul>

                {calculation.totalM3 > 0 && calculation.totalM3 < MIN_MIXER_VOLUME_M3 && (
                  <div className="p-2 rounded bg-white border small text-muted mb-3">
                    <strong>Nota logística:</strong> Para pedidos menores a {MIN_MIXER_VOLUME_M3} m³ se verifica disponibilidad zonal y flete mínimo de planta.
                  </div>
                )}
              </div>

              <div>
                <Button
                  variant="danger"
                  size="lg"
                  href={getWhatsAppUrl(whatsappCalculatorMessage)}
                  onClick={handleCalculatorSubmit}
                  target="_blank"
                  rel="noopener noreferrer"
                  disabled={calculation.totalM3 <= 0}
                  className="w-100 py-3 fw-bold shadow-sm d-flex align-items-center justify-content-center"
                >
                  <FaWhatsapp className="me-2" size={22} />
                  COTIZAR {calculation.totalM3 > 0 ? `${calculation.totalM3} M³` : ''} POR WHATSAPP
                </Button>
                <div className="text-center small text-muted mt-2">
                  Atención directa al <strong>{CONTACT_INFO.whatsappDisplay}</strong>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

// --------------------------------------------------------
// 3. COMPONENTE PRINCIPAL (HORMIGÓN)
// --------------------------------------------------------
function Hormigon() {
  const videoRef = useRef(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [activeBenefitIndex, setActiveBenefitIndex] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);

    // En escritorio diferimos el .mp4 para priorizar el LCP; en móvil 4G mostramos el poster .webp instantáneo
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
    <Container fluid className="px-0 hormigon-container">
      <Helmet>
        <title>Hormigón Elaborado y Bombeo en Zona Sur | Laboratorio DAROM LAB | Darom SA</title>
        <meta
          name="description"
          content="Hormigón elaborado certificado H-8 a H-47, RDC y especiales bajo Reglamento CIRSOC 200 vigente e IRAM 1666 en Hudson, Berazategui, Varela, Quilmes y La Plata. Laboratorio propio DAROM LAB (7 y 28 días) y flota propia de 11 bombas (plumas y estacionarias)."
        />
        <meta
          name="keywords"
          content="hormigón elaborado zona sur, precio m3 hormigón elaborado, bombeo de hormigón, bomba pluma, bomba de arrastre, hormigón H21 H25 H30, RDC relleno densidad controlada, CIRSOC 200, IRAM 1666, Darom SA, Hudson, Florencio Varela, Quilmes, La Plata"
        />
        <link rel="canonical" href={`${SITE_URL}/services/hormigon/`} />
        <link rel="preload" as="image" href={portada} />
        <script type="application/ld+json">{hormigonPageSchema}</script>
      </Helmet>

      {/* HERO SECTION OPTIMIZADO PARA LCP MÓVIL (4G EN OBRA) */}
      <section className="hormigon-hero-section position-relative">
        <div className="video-container">
          <video
            ref={videoRef}
            className="hormigon-hero-video"
            poster={portada}
            muted
            loop
            playsInline
            preload="none"
            onPlay={() => setIsVideoPlaying(true)}
            onPause={() => setIsVideoPlaying(false)}
          >
            {shouldLoadVideo && (
              <source src="/IMG-20241112132439373.mp4" type="video/mp4" />
            )}
          </video>

          <div className="video-overlay" />

          <button
            type="button"
            className="video-control-btn"
            onClick={toggleVideoPlayback}
            aria-label={isVideoPlaying ? 'Pausar video de planta y bombeo' : 'Reproducir video de planta y bombeo'}
          >
            {isVideoPlaying ? <FaPause /> : <FaPlay />}
          </button>
        </div>

        <div className="hormigon-hero-overlay d-flex align-items-center justify-content-center">
          <Container>
            <Row className="justify-content-center">
              <Col xs={12} lg={10} className="text-center">
                <div className="hormigon-hero-content-wrapper">
                  <h1 className="hormigon-hero-title display-3 fw-bold mb-3">
                    <span className="d-block hero-title-line">HORMIGÓN ELABORADO</span>
                    <span className="d-block hero-title-line">CERTIFICADO Y BOMBEO</span>
                    <span className="d-block text-red hero-title-line">EN ZONA SUR Y LA PLATA</span>
                  </h1>

                  <p className="hormigon-hero-subtitle lead mb-3 text-white">
                    Planta propia en PITEC (Florencio Varela), cemento <strong>Loma Negra</strong>, laboratorio interno <strong>DAROM LAB</strong> y flota propia de <strong>11 bombas</strong> (entre plumas y estacionarias).
                  </p>

                  <div className="hormigon-benefits-grid mb-4">
                    {[
                      'Reglamento CIRSOC 200 vigente e IRAM 1666',
                      'Ensayos a 7 y 28 días en DAROM LAB',
                      'Flota propia de 11 bombas (plumas y estacionarias)',
                      'Pesada electrónica, precinto y GPS en vivo'
                    ].map((benefit, idx) => (
                      <div key={idx} className="benefit-item">
                        <FaCheckCircle className="hormigon-check-icon text-red" />
                        <span className="text-white">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="d-flex flex-column flex-sm-row justify-content-center align-items-center gap-3 mb-3">
                    <ContactButton
                      text="COTIZAR POR WHATSAPP"
                      sourceComponent="hormigon_hero_cta"
                      message="Hola Darom SA, quiero solicitar presupuesto de Hormigón Elaborado / Bombeo para mi obra."
                    />
                    <Button
                      variant="outline-light"
                      size="lg"
                      href="#calculadora-m3"
                      className="hormigon-cta-button outline-light shadow-sm fw-bold"
                    >
                      <FaCalculator className="me-2" />
                      CALCULAR M³ DE OBRA
                    </Button>
                  </div>

                  <div className="hero-badges-container">
                    <GoogleRatingBadge className="mb-2" />
                    <QualityBadges />
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </section>

      {/* CALCULADORA INTERACTIVA DE M³ */}
      <section id="calculadora-m3" className="py-5 bg-light border-bottom">
        <Container>
          <ConcreteCalculator />
        </Container>
      </section>

      {/* MATRIZ TÉCNICA DE TIPOS DE HORMIGÓN (TABLA HTML CITABLE POR IA) */}
      <section id="tipos-hormigon" className="hormigon-types-section py-5 bg-white">
        <Container>
          <div className="text-center mb-4">
            <Badge bg="danger" className="mb-2 px-3 py-2">
              CATÁLOGO TÉCNICO ESTRUCTURAL
            </Badge>
            <h2 className="hormigon-section-title text-center mb-3">
              RESISTENCIAS Y TIPOS DE <span className="hormigon-text-red">HORMIGÓN</span>
            </h2>
            <p className="text-muted mx-auto" style={{ maxWidth: '820px' }}>
              Elaboramos mezclas dosificadas electrónicamente desde <strong>H-8 hasta H-47</strong>, rellenos fluidos autonivelantes (<strong>RDC 100 a 300</strong>), gunitados y formulaciones con aditivos e hidrófugos conforme a la <strong>Norma IRAM 1666</strong> y al <strong>Reglamento CIRSOC 200 vigente</strong>.
            </p>
          </div>

          <div className="table-responsive shadow-sm rounded-4 border mb-4">
            <Table hover className="mb-0 align-middle">
              <thead className="table-dark">
                <tr>
                  <th className="py-3 px-3">Resistencia / Línea</th>
                  <th className="py-3 px-3">Clasificación</th>
                  <th className="py-3 px-3">Trabajabilidad / Colocación</th>
                  <th className="py-3 px-3">Aplicaciones Principales en Obra</th>
                  <th className="py-3 px-3">Marco Normativo</th>
                </tr>
              </thead>
              <tbody>
                {hormigonTechnicalMatrix.map((row, idx) => (
                  <tr key={idx}>
                    <td className="fw-bold text-danger px-3 text-nowrap">{row.category}</td>
                    <td className="fw-semibold text-dark px-3">{row.type}</td>
                    <td className="small text-muted px-3">{row.slump}</td>
                    <td className="small text-dark px-3">{row.applications}</td>
                    <td className="small fw-semibold text-secondary px-3 text-nowrap">
                      {row.normative}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>

          <div className="text-center">
            <ContactButton
              text="CONSULTAR DOSIFICACIÓN ESPECIAL"
              size="md"
              center={true}
              sourceComponent="hormigon_matrix_cta"
              message="Hola Darom SA, necesito asesoramiento técnico para definir la resistencia/dosificación de hormigón para mi proyecto."
            />
          </div>
        </Container>
      </section>

      {/* SECCIÓN DE AUTORIDAD TÉCNICA: DAROM LAB */}
      <section id="darom-lab" className="py-5 bg-dark text-white border-top border-bottom border-4 border-danger">
        <Container>
          <Row className="align-items-center g-4">
            <Col lg={7}>
              <Badge bg="danger" className="mb-3 px-3 py-2">
                CONTROL TECNOLÓGICO PROPIO
              </Badge>
              <h2 className="display-6 fw-bold text-white mb-3">
                <span className="text-danger">{DAROM_LAB_INFO.nombre}:</span> Trazabilidad y Ensayos Reales a 7 y 28 Días
              </h2>
              <p className="text-light opacity-90 mb-4">
                En obras estructurales no basta con prometer resistencia: hay que medirla y documentarla. Nuestro <strong>{DAROM_LAB_INFO.area}</strong> audita de forma continua la producción para respaldar a directores de obra, ingenieros calculistas y propietarios.
                {ENABLE_ISO_9001_HORMIGON
                  ? ' Operamos bajo Sistema de Gestión de Calidad certificado ISO 9001.'
                  : ''}
              </p>

              <Row className="g-3 mb-4">
                <Col md={6}>
                  <div className="p-3 rounded-3 bg-white bg-opacity-10 border border-white border-opacity-10 h-100">
                    <h3 className="h6 fw-bold text-white mb-2">
                      <FaVials className="text-danger me-2" />
                      Normas IRAM 1524 e IRAM 1546
                    </h3>
                    <p className="small text-light opacity-75 mb-0">
                      Moldeo, curado normalizado y ensayo de compresión sobre probetas de hormigón endurecido (100 mm y 150 mm) para verificar resistencia temprana (7 días) y de aceptación (28 días).
                    </p>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="p-3 rounded-3 bg-white bg-opacity-10 border border-white border-opacity-10 h-100">
                    <h3 className="h6 fw-bold text-white mb-2">
                      <FaClipboardCheck className="text-danger me-2" />
                      Doble Muestreo Planta + Obra
                    </h3>
                    <p className="small text-light opacity-75 mb-0">
                      Cada serie ensayada registra fecha de toma, ID de Laboratorio, Nro. de Remito, lugar de muestreo (Planta u Obra), sector estructural colado y control de asentamiento.
                    </p>
                  </div>
                </Col>
              </Row>

              <div className="p-3 rounded-3 bg-black bg-opacity-50 border border-danger border-opacity-50 small text-light">
                <strong className="text-white d-block mb-1">
                  Equipamiento con Calibración Metrológica Anual Certificada:
                </strong>
                {DAROM_LAB_INFO.equipamiento}
              </div>
            </Col>

            <Col lg={5}>
              <div className="bg-white text-dark p-4 rounded-4 shadow-lg">
                <div className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-3">
                  <div>
                    <span className="badge bg-danger mb-1">PROTOCOLO DE CALIDAD</span>
                    <h3 className="h5 fw-bold mb-0 text-dark">Ficha de Verificación DAROM LAB</h3>
                  </div>
                  <FaVials className="text-danger" size={28} />
                </div>

                <ul className="list-unstyled small mb-4">
                  <li className="mb-2 pb-2 border-bottom d-flex justify-content-between">
                    <span className="text-muted">Reglamento vigente:</span>
                    <strong className="text-dark">Reglamento CIRSOC 200 vigente</strong>
                  </li>
                  <li className="mb-2 pb-2 border-bottom d-flex justify-content-between">
                    <span className="text-muted">Especificación hormigón:</span>
                    <strong className="text-dark">Norma IRAM 1666</strong>
                  </li>
                  <li className="mb-2 pb-2 border-bottom d-flex justify-content-between">
                    <span className="text-muted">Ensayo compresión:</span>
                    <strong className="text-dark">IRAM 1524 / IRAM 1546</strong>
                  </li>
                  <li className="mb-2 pb-2 border-bottom d-flex justify-content-between">
                    <span className="text-muted">Prensa de ensayo:</span>
                    <strong className="text-dark">UTEST UTC-4712 (Digital LPI)</strong>
                  </li>
                  <li className="mb-2 pb-2 border-bottom d-flex justify-content-between">
                    <span className="text-muted">Edades de rotura:</span>
                    <strong className="text-dark">7 días y 28 días (MPa)</strong>
                  </li>
                  <li className="d-flex justify-content-between">
                    <span className="text-muted">Membresía técnica:</span>
                    <strong className="text-danger">Miembro Activo CADHE</strong>
                  </li>
                </ul>

                <ContactButton
                  text="SOLICITAR HORMIGÓN CERTIFICADO"
                  className="w-100"
                  size="md"
                  sourceComponent="hormigon_darom_lab_cta"
                  message="Hola Darom SA, necesito cotizar hormigón elaborado certificado con respaldo de laboratorio DAROM LAB."
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* BENEFICIOS ANTIFRAUDE Y TRAZABILIDAD */}
      <section className="hormigon-benefits-section py-5">
        <Container>
          <h2 className="hormigon-section-title text-center mb-5">
            GARANTÍAS DE <span className="hormigon-text-red">TRANSPARENCIA EN OBRA</span>
          </h2>
          <Row>
            {benefits.map((benefit, index) => (
              <Col lg={3} md={6} key={index} className="mb-4">
                <BenefitCard
                  benefit={benefit}
                  index={index}
                  isActive={activeBenefitIndex === index}
                  onHover={setActiveBenefitIndex}
                />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* SERVICIO DE BOMBEO PROFESIONAL */}
      <section className="hormigon-pumping-section py-5 bg-light border-top">
        <Container>
          <Row className="align-items-center g-4">
            <Col lg={6} className="order-lg-2 ps-lg-5">
              <Badge bg="danger" className="mb-2 px-3 py-2">
                FLOTA PROPIA DE 11 BOMBAS
              </Badge>
              <h2 className="hormigon-section-title mb-3">
                BOMBEO <span className="hormigon-text-red">PLUMA Y DE ARRASTRE</span>
              </h2>
              <p className="hormigon-section-subtitle mb-4 text-dark">
                Eliminá el riesgo de desincronización entre una hormigonera y una bomba alquilada a terceros. Operamos una flota propia de <strong>11 bombas de hormigón</strong> (entre plumas y estacionarias) coordinadas directamente desde nuestra planta:
              </p>

              <div className="bg-white p-3 rounded-3 shadow-sm border mb-3">
                <h3 className="h6 fw-bold text-danger mb-1">
                  Bombas Estacionarias de Arrastre — CIFA SP 750 (50 a 100 m³/h)
                </h3>
                <p className="small text-muted mb-0">
                  Ideales para obras en Hudson, Quilmes, Berazategui, Florencio Varela y La Plata con restricción de altura, cableado aéreo, accesos angostos o tendidos largos hacia el fondo del terreno.
                </p>
              </div>

              <div className="bg-white p-3 rounded-3 shadow-sm border mb-4">
                <h3 className="h6 fw-bold text-danger mb-1">
                  Camiones Bomba Pluma — SX36/32 (hasta 130 m³/h)
                </h3>
                <p className="small text-muted mb-0">
                  Brazo hidráulico articulado de gran alcance vertical y horizontal para losas en altura, edificios, plateas continuas y pavimentos industriales de alto rendimiento horario.
                </p>
              </div>

              <ContactButton
                variant="danger"
                text="COTIZAR HORMIGÓN + BOMBEO"
                center={true}
                sourceComponent="hormigon_pumping_cta"
                message="Hola Darom SA, quiero cotizar Hormigón Elaborado con servicio de Bombeo (Pluma / Arrastre)."
              />
            </Col>

            <Col lg={6} className="order-lg-1">
              <Carousel indicators={true} interval={3500} variant="dark">
                {pumpingEquipment.map((equipment, idx) => (
                  <Carousel.Item key={idx}>
                    <div className="pumping-image-container">
                      <img
                        src={equipment.src}
                        alt={equipment.alt}
                        className="hormigon-pumping-img"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </Carousel.Item>
                ))}
              </Carousel>
            </Col>
          </Row>
        </Container>
      </section>

      {/* STATS + OBRA GRUESA INTEGRAL (VENTA CRUZADA) */}
      <section className="hormigon-stats-section py-5">
        <Container>
          <Row className="align-items-center g-4">
            <Col lg={6} className="pe-lg-5">
              <Badge bg="danger" className="mb-3 px-3 py-2">
                PROVEEDOR INTEGRAL DE OBRA GRUESA
              </Badge>
              <h2 className="fw-bold mb-3 text-white">
                MÁS DE <span className="text-red">3.000.000 m²</span> ABASTECIDOS SIN INTERMEDIARIOS
              </h2>
              <p className="mb-4 text-white opacity-90">
                Antes y después de hormigonar tu platea o estructura, resolvemos el resto de la obra pesada con un único legajo de ingreso y logística unificada:
              </p>

              <div className="d-flex flex-column gap-2 mb-4">
                <Link
                  to="/services/suelos/"
                  className="text-decoration-none p-3 rounded-3 bg-white bg-opacity-10 text-white d-flex align-items-center justify-content-between border border-white border-opacity-10"
                >
                  <span>
                    <FaLayerGroup className="text-danger me-2" />
                    <strong>1. Estudio Geotécnico y Movimiento de Suelos / Tosca</strong>
                  </span>
                  <FaArrowRight className="text-danger flex-shrink-0 ms-2" />
                </Link>

                <Link
                  to="/services/materiales/"
                  className="text-decoration-none p-3 rounded-3 bg-white bg-opacity-10 text-white d-flex align-items-center justify-content-between border border-white border-opacity-10"
                >
                  <span>
                    <FaCheckCircle className="text-danger me-2" />
                    <strong>2. Hierro Acindar, Mallas, Cemento, Ladrillos y Acopio</strong>
                  </span>
                  <FaArrowRight className="text-danger flex-shrink-0 ms-2" />
                </Link>

                <Link
                  to="/services/pisos/"
                  className="text-decoration-none p-3 rounded-3 bg-white bg-opacity-10 text-white d-flex align-items-center justify-content-between border border-white border-opacity-10"
                >
                  <span>
                    <FaCheckCircle className="text-danger me-2" />
                    <strong>3. Pisos Industriales Llave en Mano DRM 360™</strong>
                  </span>
                  <FaArrowRight className="text-danger flex-shrink-0 ms-2" />
                </Link>
              </div>

              <ContactButton
                text="ARMAR PAQUETE INTEGRAL DE OBRA"
                sourceComponent="hormigon_cross_sell_cta"
                isIntegral={true}
                message="Hola Darom SA, quiero cotizar Hormigón Elaborado junto con materiales gruesos / movimiento de suelo para mi obra."
              />
            </Col>

            <Col lg={6}>
              <Row className="g-3">
                {stats.map((stat, idx) => (
                  <Col sm={6} key={idx}>
                    <div className="hormigon-stats-card">
                      <div className="hormigon-stats-value">{stat.value}</div>
                      <p className="hormigon-stats-label">{stat.label}</p>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      {/* TESTIMONIOS VERIFICADOS */}
      <section id="reviews" className="testimonials-section py-5 bg-white border-top">
        <Container>
          <div className="text-center mb-5">
            <h2 className="hormigon-section-title display-6 fw-bold mb-3">
              CLIENTES Y CONSTRUCTORAS QUE <span className="hormigon-text-red">CONFÍAN EN DAROM</span>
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
                        <div className="text-danger small fw-bold mt-1">
                          <FaCheck className="me-1" /> {testimonio.project}
                        </div>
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
                  <FaGoogle className="me-2 text-danger" /> Ver Reseñas en Google Maps
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* EMPRESAS Y ALIANZAS */}
      <section className="hormigon-suppliers-section py-5 bg-light border-top">
        <Container>
          <h2 className="text-center mb-2 text-dark fw-bold">
            CONSTRUCTORAS Y MARCAS LÍDERES QUE <span className="text-red">NOS ACOMPAÑAN</span>
          </h2>
          <p className="text-center text-muted small mb-5">
            Insumos certificados de primera línea y provisión continua de hormigón elaborado para grandes constructoras y obras de infraestructura.
          </p>
          <div className="suppliers-carousel-container">
            <Carousel indicators={false} interval={3000} pause="hover" touch={true} wrap={true} variant="dark">
              {Array.from({ length: Math.ceil(suppliers.length / 6) }).map((_, slideIndex) => (
                <Carousel.Item key={slideIndex}>
                  <Row className="justify-content-center g-4">
                    {suppliers.slice(slideIndex * 6, (slideIndex + 1) * 6).map((supplier, idx) => (
                      <Col key={`${slideIndex}-${idx}`} md={2} sm={4} xs={6} className="text-center">
                        <div className="supplier-card bg-white p-3 rounded-3 shadow-sm border border-light h-100 d-flex align-items-center justify-content-center">
                          <img
                            src={supplier.src}
                            alt={supplier.alt}
                            className="supplier-logo img-fluid opacity-75 hover-opacity-100 transition-all"
                            style={{ maxHeight: '60px', objectFit: 'contain' }}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                      </Col>
                    ))}
                  </Row>
                </Carousel.Item>
              ))}
            </Carousel>
          </div>
        </Container>
      </section>

      {/* PREGUNTAS FRECUENTES TÉCNICAS (GEO / IA) */}
      <section className="py-5 bg-white border-top">
        <Container>
          <div className="text-center mb-4">
            <Badge bg="danger" className="mb-2 px-3 py-2">
              PREGUNTAS FRECUENTES
            </Badge>
            <h2 className="hormigon-section-title mb-2">
              DUDAS TÉCNICAS SOBRE <span className="hormigon-text-red">HORMIGÓN Y BOMBEO</span>
            </h2>
          </div>
          <Row>
            <Col lg={9} className="mx-auto">
              <Accordion defaultActiveKey="0" className="shadow-sm rounded-3 overflow-hidden">
                {hormigonFaqs.map((faq, idx) => (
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

      {/* SECCIÓN PLANTA Y TRAYECTORIA */}
      <section className="hormigon-about-section py-5 bg-light border-top">
        <Container>
          <Row className="align-items-center">
            <Col md={6} className="pe-md-5">
              <h2 className="hormigon-section-title mb-4 text-dark">
                <span className="hormigon-text-red">+45 AÑOS</span> DE RESPALDO INDUSTRIAL EN ZONA SUR
              </h2>
              <p className="hormigon-section-subtitle mb-4 text-dark">
                Desde 1978 abastecemos obras residenciales, civiles e industriales desde nuestra planta en <strong>{SEDES.plantaIndustrial.predio}</strong> y nuestra oficina comercial en <strong>{SEDES.oficinaComercial.edificio} ({SEDES.oficinaComercial.localidad})</strong>.
              </p>
              <div className="hormigon-features-grid mb-4">
                {[
                  'Elaboración certificada bajo Reglamento CIRSOC 200 vigente e IRAM 1666',
                  'Planta dosificadora automatizada de alta capacidad horaria',
                  'Laboratorio propio DAROM LAB con prensa calibrada',
                  `Atención comercial directa por WhatsApp: ${CONTACT_INFO.whatsappDisplay}`
                ].map((feature, idx) => (
                  <div key={idx} className="feature-item">
                    <FaCheckCircle className="hormigon-check-icon text-red" />
                    <span className="text-dark">{feature}</span>
                  </div>
                ))}
              </div>
              <ContactButton
                text="PROGRAMAR COLADA CON UN ASESOR"
                center={true}
                sourceComponent="hormigon_footer_cta"
              />
            </Col>
            <Col md={6}>
              <div className="rounded-4 overflow-hidden shadow-lg mt-4 mt-md-0">
                <img
                  src="/IMG_3139.jpg"
                  alt="Planta dosificadora y flota de mixers de hormigón elaborado Darom SA en PITEC Florencio Varela"
                  className="img-fluid w-100"
                  style={{ objectFit: 'cover' }}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </Container>
  );
}

export default Hormigon;