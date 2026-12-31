import React, { useContext, useState, useEffect, useRef, useMemo } from 'react';
import {
    Container,
    Row,
    Col,
    Button,
    Card,
    Carousel,
    Badge,
    Table,
    Accordion
} from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { CartContext } from '../contexts/CartContext';
import {
    FaWhatsapp,
    FaCheck,
    FaTruck,
    FaBuilding,
    FaSearch,
    FaMapMarkerAlt,
    FaStar,
    FaGoogle,
    FaInfoCircle,
    FaShoppingCart,
    FaArrowRight,
    FaClipboardCheck,
    FaShieldAlt,
    FaFileAlt
} from 'react-icons/fa';
import SearchBar from './SearchBar';
import { Helmet } from 'react-helmet';
import {
    CONTACT_INFO,
    SEDES,
    SITE_URL,
    getWhatsAppUrl,
    trackLeadConversion
} from '../config/daromConfig';
import {
    materiales,
    subrubroNames,
    zonasCobertura,
    ITEMS_PER_PAGE
} from '../data/materialesData';
import './Materiales.css';

// --------------------------------------------------------
// DATOS TÉCNICOS Y COMERCIALES (GEO / SEO)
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

const pilaresComerciales = [
    {
        icon: <FaShieldAlt className="text-danger" size={22} />,
        title: 'Acopio y Precio por Volumen',
        text: 'Fijás valores competitivos por el paquete de obra gruesa y recibís entregas escalonadas, evitando pérdidas, humedad o falta de espacio en el terreno.'
    },
    {
        icon: <FaTruck className="text-danger" size={22} />,
        title: 'Flota Propia de Hidrogrúas',
        text: 'Contamos con una de las flotas propias más completas de Zona Sur: camiones con hidrogrúas, paletizados y volcadores directos desde planta PITEC Varela.'
    },
    {
        icon: <FaClipboardCheck className="text-danger" size={22} />,
        title: 'Un Solo Proveedor de Cota Cero a Techo',
        text: 'Unificá Suelos + Materiales + Hormigón Elaborado en una sola cuenta comercial, con flota y documentación al día para ingresar a cualquier obra.'
    }
];

const obraGruesaStages = [
    {
        stage: '1. Cota Cero, Suelo y Fundaciones',
        materials: 'Suelo seleccionado (tosca), piedra partida, arena a granel o bolsón, cemento, film de polietileno, hidrófugos químicos, impermeabilizantes y hierro estructural ADN 420.',
        brands: 'Loma Negra · Acindar · Acerbrag · Sika · Legatec',
        synergy: 'Integrable con Estudio Geotécnico, Movimiento de Suelos y Hormigón de Platea.'
    },
    {
        stage: '2. Estructura Resistente y Losas',
        materials: 'Barras de hierro aletado (6 a 25 mm), mallas electrosoldadas, alambre recocido, cemento Portland, viguetas pretensadas, bloques de EPS para techo/casetones y auxiliares de hormigón.',
        brands: 'Acindar · Acerbrag · Loma Negra · Tensolite · Mastropor',
        synergy: 'Coordinación directa con coladas de Hormigón Elaborado H-21 / H-25 / H-30 y Bombeo.'
    },
    {
        stage: '3. Mampostería, Cerramientos e Impermeabilización',
        materials: 'Ladrillos cerámicos huecos (8, 12, 18), portantes y comunes, bloques, cales hidráulicas, cemento de albañilería, morteros premezclados, membranas y aislantes.',
        brands: 'Fanelli · Ctibor · Loma Negra · Weber · Kartonsec · Sika',
        synergy: 'Descargas paletizadas con hidrogrúas propias según avance de obra para no saturar el terreno.'
    }
];

const testimonios = [
    {
        text: 'Estoy terminando mi casa, y el 100% de los materiales, hormigón y movimiento de suelos lo hice con ellos. El nivel de servicio que tienen es excelente.',
        author: 'Roman Sapia',
        tag: 'Obra Gruesa Integral - Casa Completa',
        rating: 5
    },
    {
        text: 'Excelente. Desde el sector de ventas, logística y técnico es simplemente impecable, super profesionales. Todo es detallado y prolijo desde el principio hasta el final.',
        author: 'Fernando Miquelarena',
        tag: 'Abastecimiento de Materiales',
        rating: 5
    },
    {
        text: 'Desde el 1er momento la atención fue de 10. Se acordó día y hora y salió más que bien. Una logística impecable.',
        author: 'Diego nf02',
        tag: 'Programación y Entrega en Obra',
        rating: 5
    },
    {
        text: 'Quería agradecer a todo el equipo de DAROM. Desde la atención telefónica hasta todo el personal afectado al servicio de descarga. Excelente todo.',
        author: 'Marcelo Diaz',
        tag: 'Descarga con Flota Propia',
        rating: 5
    },
    {
        text: 'Excelente servicio. Desde la compra hasta la entrega. El envío fue rapidísimo y siempre sabiendo en qué momento despachan camiones. Un lujo.',
        author: 'Vicentini Aldana',
        tag: 'Seguimiento de Despacho',
        rating: 5
    },
    {
        text: 'Excelente servicio y atención. Fui atendida por Ángeles, súper predispuesta en todo momento, me asesoró muy bien con el pedido.',
        author: 'Natalia Saux',
        tag: 'Asesoramiento de Cómputo',
        rating: 5
    }
];

const materialesFaqs = [
    {
        question: '¿Cómo cotizo rápido si ya tengo el cómputo de materiales de mi arquitecto o maestro mayor de obra?',
        answer:
            'Podés enviarnos tu planilla directamente por WhatsApp en Excel, PDF o foto sin necesidad de cargar producto por producto en la web. Nuestro equipo comercial procesa el listado, optimiza cantidades por pallet o equipo completo y te devuelve la propuesta con opciones de entrega inmediata o acopio.'
    },
    {
        question: '¿Venden materiales para propietarios que construyen una vivienda o ampliación?',
        answer:
            'Sí. Abastecemos con precios competitivos por volumen tanto a empresas constructoras, desarrolladores y sub-distribuidores como a propietarios, arquitectos y contratistas que ejecutan una vivienda desde cero o ampliación estructural. Trabajamos por volumen de etapa constructiva y acopio, no venta minorista de ferretería suelta.'
    },
    {
        question: '¿Cómo funciona el sistema de Acopio Programado de materiales gruesos?',
        answer:
            'Congelás condiciones comerciales por el paquete de materiales gruesos de tu obra (cemento, hierro, mallas, ladrillos, hidrófugos, viguetas, EPS y áridos) y programamos las descargas con nuestra flota de camiones con hidrogrúas a medida que tu cuadrilla avanza de fundaciones a losas y mampostería.'
    },
    {
        question: '¿Qué marcas de materiales de construcción comercializan de forma directa?',
        answer:
            'Trabajamos con fabricantes líderes certificados para obra gruesa y estructural: Loma Negra (cemento Portland, albañilería y cales), Red Acindar y Acerbrag (hierro aletado ADN 420, mallas electrosoldadas y alambres), Tensolite y Mastropor (viguetas pretensadas y bloques/casetones de EPS para losas), Sika, Weber, Legatec y Kartonsec (hidrófugos, impermeabilizantes, membranas, aislantes y morteros técnicos), y Cerámica Fanelli y Ctibor (ladrillos cerámicos huecos y portantes).'
    },
    {
        question: '¿Comercializan grifería, sanitarios, pintura, cerámicas o electricidad?',
        answer:
            'No. Darom SA se especializa exclusivamente en materiales de obra gruesa e ingeniería estructural. No comercializamos materiales de terminación (excluimos grifería, sanitarios, pintura, cerámicas, porcelanatos, pisos interiores residenciales y materiales eléctricos).'
    },
    {
        question: '¿Puedo unificar los materiales gruesos con el hormigón elaborado y el movimiento de suelo?',
        answer:
            'Sí, es nuestro principal diferencial en Zona Sur GBA y Gran La Plata. Al centralizar estudio y movimiento de suelo con tosca, materiales gruesos y hormigón elaborado con bombeo en Darom SA, contás con un solo responsable logístico, flota propia habilitada con ART y seguros al día, y entregas sincronizadas sin tiempos muertos.'
    }
];

const materialesPageSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Service',
            '@id': `${SITE_URL}/services/materiales#service`,
            name: 'Corralón Mayorista de Obra Gruesa: Materiales por Volumen y Acopio',
            url: `${SITE_URL}/services/materiales/`,
            provider: { '@id': `${SITE_URL}/#organization` },
            serviceType: 'Corralón Mayorista y Acopio de Materiales de Obra Gruesa',
            areaServed: zonasCobertura,
            description:
                'Corralón mayorista de materiales gruesos de construcción por volumen y acopio programado (Loma Negra, Red Acindar, Acerbrag, Sika, Weber, Tensolite, Mastropor, Legatec, Kartonsec, Fanelli y Ctibor) con flota propia de camiones con hidrogrúas y volcadores en Zona Sur GBA y Gran La Plata. Exclusivo obra gruesa; no incluye terminaciones.',
            hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Etapas de Abastecimiento de Obra Gruesa Darom SA',
                itemListElement: obraGruesaStages.map((item) => ({
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Service',
                        name: item.stage,
                        description: `${item.materials} Marcas: ${item.brands}.`
                    }
                }))
            }
        },
        {
            '@type': 'FAQPage',
            mainEntity: materialesFaqs.map((faq) => ({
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

const normalizeString = (str = '') =>
    str
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();

// --------------------------------------------------------
// SUB-COMPONENTES
// --------------------------------------------------------
const GoogleRatingBadge = () => (
    <div className="d-flex justify-content-center w-100 mt-3">
        <a
            href="#reviews"
            className="d-inline-flex align-items-center text-decoration-none py-2 px-4 shadow bg-white rounded-pill"
            style={{ transition: 'transform 0.2s', width: 'auto', whiteSpace: 'nowrap' }}
        >
            <FaGoogle className="text-danger me-2" size={18} />
            <div className="d-flex align-items-center mx-2 border-end border-secondary border-opacity-25 pe-3">
                <span className="fw-bold fs-6 me-1" style={{ color: '#212529' }}>
                    {CONTACT_INFO.googleRating}
                </span>
                <FaStar className="text-warning" size={16} />
            </div>
            <span className="small ms-2 fw-bold" style={{ color: '#495057' }}>
                {CONTACT_INFO.googleReviewsLabel}
            </span>
        </a>
    </div>
);

// --------------------------------------------------------
// COMPONENTE PRINCIPAL (MATERIALES)
// --------------------------------------------------------
function Materiales() {
    const { addToCart, cart = [] } = useContext(CartContext);
    const subrubroKeys = useMemo(() => Object.keys(materiales), []);

    const [selectedSubrubro, setSelectedSubrubro] = useState(() => {
        if (typeof window !== 'undefined') {
            const saved = window.localStorage.getItem('selectedSubrubro');
            if (saved && materiales[saved]) return saved;
        }
        return subrubroKeys[0] || 'hidrofugos';
    });

    const [visibleProducts, setVisibleProducts] = useState(ITEMS_PER_PAGE);
    const [searchQuery, setSearchQuery] = useState('');
    const [clientType, setClientType] = useState('obra_completa'); // 'obra_completa' | 'mayorista'
    const [isLoading, setIsLoading] = useState(false);
    const [animateHero, setAnimateHero] = useState(false);
    const [justAddedId, setJustAddedId] = useState(null);
    const productGridRef = useRef(null);

    const totalCartItems = useMemo(
        () => cart.reduce((acc, item) => acc + (item.quantity || 1), 0),
        [cart]
    );

    const cartCountById = useMemo(
        () =>
            cart.reduce((acc, item) => {
                acc[item.id] = (acc[item.id] || 0) + (item.quantity || 1);
                return acc;
            }, {}),
        [cart]
    );

    useEffect(() => {
        window.scrollTo(0, 0);
        const heroTimeout = setTimeout(() => setAnimateHero(true), 100);
        return () => clearTimeout(heroTimeout);
    }, []);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            window.localStorage.setItem('selectedSubrubro', selectedSubrubro);
        }
    }, [selectedSubrubro]);

    const handleSubrubroSelect = (subrubro) => {
        setIsLoading(true);
        setSelectedSubrubro(subrubro);
        setVisibleProducts(ITEMS_PER_PAGE);
        setSearchQuery('');

        setTimeout(() => {
            setIsLoading(false);
            if (productGridRef.current) {
                productGridRef.current.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }, 200);
    };

    const handleLoadMore = () => {
        setVisibleProducts((prev) => prev + ITEMS_PER_PAGE);
    };

    const handleSearch = (query) => {
        setSearchQuery(query);
        setVisibleProducts(ITEMS_PER_PAGE);
    };

    const handleAddToCart = (material) => {
        addToCart(material);
        setJustAddedId(material.id);
        setTimeout(() => {
            setJustAddedId((current) => (current === material.id ? null : current));
        }, 1200);
    };

    const isGlobalSearch = searchQuery.trim().length > 0;

    const filteredProducts = useMemo(() => {
        const query = normalizeString(searchQuery.trim());
        if (!query) {
            return (materiales[selectedSubrubro] || []).map((item) => ({
                ...item,
                _subrubroKey: selectedSubrubro
            }));
        }

        return Object.entries(materiales).flatMap(([key, items]) =>
            (items || [])
                .filter((material) => normalizeString(material.name).includes(query))
                .map((item) => ({
                    ...item,
                    _subrubroKey: key
                }))
        );
    }, [selectedSubrubro, searchQuery]);

    const getHeroWhatsappUrl = () => {
        const msg =
            clientType === 'mayorista'
                ? 'Hola Darom SA, quiero solicitar cotización mayorista / por volumen de materiales gruesos para constructora o empresa.'
                : 'Hola Darom SA, estoy construyendo una vivienda / obra completa y quiero cotizar materiales gruesos por volumen y plan de acopio.';
        return getWhatsAppUrl(msg);
    };

    const handleHeroWhatsAppClick = () => {
        trackLeadConversion({
            service: 'materiales_volumen',
            sourceComponent: 'materiales_hero_cta',
            projectType: clientType === 'mayorista' ? 'edificio' : 'casa_desde_cero',
            isIntegralProject: true
        });
    };

    const handleSegmentWhatsAppClick = (segment) => {
        trackLeadConversion({
            service: 'materiales_volumen',
            sourceComponent: `materiales_segment_${segment}`,
            projectType: segment === 'mayorista' ? 'edificio' : 'casa_desde_cero',
            isIntegralProject: true
        });
    };

    const handleCoverageWhatsAppClick = () => {
        trackLeadConversion({
            service: 'materiales_logistica',
            sourceComponent: 'materiales_coverage_cta',
            isIntegralProject: false
        });
    };

    const renderCarouselItems = (items) => {
        const itemsPerSlide = 4;
        return Array.from({ length: Math.ceil(items.length / itemsPerSlide) }, (_, i) => (
            <Carousel.Item key={i}>
                <Row className="justify-content-center align-items-center">
                    {items
                        .slice(i * itemsPerSlide, i * itemsPerSlide + itemsPerSlide)
                        .map((item, idx) => (
                            <Col md={3} sm={6} xs={6} key={idx} className="mb-2">
                                <Card className="supplier-card text-center border-0 bg-transparent">
                                    <Card.Img
                                        variant="top"
                                        src={item.src}
                                        alt={item.alt}
                                        className="supplier-logo img-fluid"
                                        loading="lazy"
                                        decoding="async"
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = '/ultimologodarom.png';
                                        }}
                                        style={{
                                            maxHeight: '80px',
                                            objectFit: 'contain',
                                            transition: 'all 0.3s ease'
                                        }}
                                    />
                                </Card>
                            </Col>
                        ))}
                </Row>
            </Carousel.Item>
        ));
    };

    return (
        <div className="materiales-container">
            <Helmet>
                <title>
                    Corralón Mayorista de Obra Gruesa y Acopio en Zona Sur y La Plata | Darom SA
                </title>
                <meta
                    name="description"
                    content="Corralón mayorista de materiales gruesos por volumen y acopio programado en Zona Sur GBA y La Plata. Loma Negra, Acindar, Acerbrag, Sika, Weber, Tensolite, Fanelli y Ctibor con amplia flota propia de hidrogrúas y volcadores para obras, edificios e industrias."
                />
                <link rel="canonical" href={`${SITE_URL}/services/materiales/`} />
                <link rel="preload" as="image" href="/portadacoralon.JPG" />
                <script type="application/ld+json">{materialesPageSchema}</script>
            </Helmet>

            {/* HERO SECTION */}
            <div
                className={`heroc-section ${animateHero ? 'animate-in' : ''}`}
                style={{ backgroundImage: 'url(/portadacoralon.JPG)' }}
            >
                <Container>
                    <div className="heroc-content text-center">
                        <Row className="justify-content-center">
                            <Col lg={10} xl={9}>
                                <div className="mb-3 animate-delay-1 d-flex justify-content-center gap-2 flex-wrap">
                                    <Badge bg="danger" className="py-2 px-3 fs-6 badge-darom shadow-sm">
                                        CORRALÓN MAYORISTA DE OBRA GRUESA
                                    </Badge>
                                    <Badge bg="dark" className="py-2 px-3 fs-6 shadow-sm border border-light border-opacity-25">
                                        ACOPIO Y FLOTA PROPIA DE HIDROGRÚAS
                                    </Badge>
                                    <Badge bg="light" text="dark" className="py-2 px-3 fs-6 shadow-sm">
                                        ZONA SUR GBA Y LA PLATA
                                    </Badge>
                                </div>

                                <h1 className="animate-delay-2">
                                    MATERIALES GRUESOS POR VOLUMEN<br />
                                    <span className="hero-highlight">Y ACOPIO PROGRAMADO EN OBRA</span>
                                </h1>

                                <p className="lead animate-delay-3">
                                    Precios competitivos directos por volumen, acopio por etapa y descargas con nuestra flota de hidrogrúas para <strong>viviendas completas, obras particulares, edificios e industrias</strong>.
                                    <br />
                                    <span className="hero-subtitle">
                                        Loma Negra · Acindar · Acerbrag · Sika · Weber · Tensolite · Mastropor · Fanelli · Ctibor
                                    </span>
                                </p>

                                {/* Panel Único de Conversión por Perfil */}
                                <div className="client-selector animate-delay-4 bg-dark bg-opacity-75 p-4 rounded-4 border border-light border-opacity-25 backdrop-blur shadow-lg">
                                    <div className="text-center mb-2">
                                        <small className="text-light fw-bold tracking-wider">
                                            ELEGÍ LA ESCALA DE TU PEDIDO PARA COTIZAR:
                                        </small>
                                    </div>

                                    <div className="d-flex flex-column flex-sm-row justify-content-center gap-3 mb-3">
                                        <Button
                                            variant={clientType === 'obra_completa' ? 'danger' : 'outline-light'}
                                            onClick={() => setClientType('obra_completa')}
                                            className={`fw-bold px-4 py-3 rounded-3 shadow-sm ${
                                                clientType !== 'obra_completa' ? 'opacity-75' : ''
                                            }`}
                                            style={{ flex: '1', maxWidth: '320px' }}
                                        >
                                            <FaBuilding className="me-2" size={18} />
                                            CASA DESDE CERO / OBRA PARTICULAR
                                        </Button>
                                        <Button
                                            variant={clientType === 'mayorista' ? 'danger' : 'outline-light'}
                                            onClick={() => setClientType('mayorista')}
                                            className={`fw-bold px-4 py-3 rounded-3 shadow-sm ${
                                                clientType !== 'mayorista' ? 'opacity-75' : ''
                                            }`}
                                            style={{ flex: '1', maxWidth: '320px' }}
                                        >
                                            <FaTruck className="me-2" size={18} />
                                            CONSTRUCTORA / MAYORISTA
                                        </Button>
                                    </div>

                                    <p className="small text-light opacity-90 mb-3 mx-auto" style={{ maxWidth: '680px' }}>
                                        {clientType === 'mayorista'
                                            ? 'Precios directos por pallet o equipo completo, despacho continuo con hidrogrúas propias desde planta PITEC Varela y cuenta unificada con Hormigón y Suelos.'
                                            : 'Precios por volumen con Acopio Programado: congelás valores, cuidás tu presupuesto y recibís cada descarga con nuestras hidrogrúas a medida que avanza tu obra.'}
                                    </p>

                                    <div className="d-flex flex-column flex-md-row align-items-center justify-content-center gap-3 pt-3 border-top border-light border-opacity-25">
                                        <Button
                                            size="lg"
                                            variant="danger"
                                            href={getHeroWhatsappUrl()}
                                            onClick={handleHeroWhatsAppClick}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-4 py-3 fw-bold shadow-lg d-flex align-items-center justify-content-center text-white"
                                        >
                                            <FaWhatsapp className="me-2" size={22} />
                                            {clientType === 'mayorista'
                                                ? 'ENVIAR CÓMPUTO / LISTA MAYORISTA'
                                                : 'COTIZAR OBRA Y PLAN DE ACOPIO'}
                                        </Button>

                                        <Button
                                            variant="outline-light"
                                            size="lg"
                                            href="#productos"
                                            className="px-4 py-3 fw-bold d-flex align-items-center justify-content-center"
                                        >
                                            <FaSearch className="me-2" />
                                            ARMAR LISTA EN CATÁLOGO
                                        </Button>
                                    </div>

                                    <div className="mt-3 pt-2 small text-light opacity-75">
                                        Mesa comercial directa:{' '}
                                        <a
                                            href={getHeroWhatsappUrl()}
                                            onClick={handleHeroWhatsAppClick}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-white fw-bold text-decoration-none contact-phone-hover"
                                        >
                                            {CONTACT_INFO.whatsappDisplay}
                                        </a>{' '}
                                        · Podés adjuntar tu planilla en Excel, PDF o foto.
                                    </div>

                                    <GoogleRatingBadge />
                                </div>
                            </Col>
                        </Row>
                    </div>
                </Container>
            </div>

            {/* DIFERENCIALES COMERCIALES + MATRIZ POR ETAPA DE OBRA GRUESA */}
            <section className="py-5 bg-white border-bottom">
                <Container>
                    <Row className="g-3 mb-5">
                        {pilaresComerciales.map((pilar, idx) => (
                            <Col md={4} key={idx}>
                                <div className="p-4 rounded-4 bg-light border h-100">
                                    <div className="d-flex align-items-center gap-2 mb-2">
                                        {pilar.icon}
                                        <h2 className="h6 fw-bold text-dark mb-0">{pilar.title}</h2>
                                    </div>
                                    <p className="small text-muted mb-0 lh-base">{pilar.text}</p>
                                </div>
                            </Col>
                        ))}
                    </Row>

                    <div className="text-center mb-4">
                        <Badge bg="danger" className="mb-2 px-3 py-2">
                            SOLUCIÓN INTEGRAL DE COTA CERO A ESTRUCTURA
                        </Badge>
                        <h2 className="section-title display-6 fw-bold mb-2">
                            Qué Abastecemos en Cada Etapa de tu Obra
                        </h2>
                        <p className="text-muted mx-auto mb-0" style={{ maxWidth: '820px' }}>
                            Resolvé materiales pesados, suelo compactado y hormigón elaborado sin coordinar cuatro proveedores distintos.
                        </p>
                    </div>

                    <div className="table-responsive shadow-sm rounded-4 border mb-4">
                        <Table hover className="mb-0 align-middle">
                            <thead className="table-dark">
                                <tr>
                                    <th className="py-3 px-3">Etapa Constructiva</th>
                                    <th className="py-3 px-3">Materiales Gruesos Provistos</th>
                                    <th className="py-3 px-3">Marcas Oficiales</th>
                                    <th className="py-3 px-3">Integración Darom SA</th>
                                </tr>
                            </thead>
                            <tbody>
                                {obraGruesaStages.map((row, idx) => (
                                    <tr key={idx}>
                                        <td className="fw-bold text-danger px-3">{row.stage}</td>
                                        <td className="small text-dark px-3">{row.materials}</td>
                                        <td className="small fw-semibold text-dark px-3 text-nowrap">
                                            {row.brands}
                                        </td>
                                        <td className="small text-muted px-3">{row.synergy}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </div>

                    {/* Delimitación precisa de alcance + cruce con las otras 3 unidades */}
                    <div className="bg-light p-4 rounded-4 border d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-3">
                        <div className="d-flex align-items-start">
                            <FaInfoCircle className="text-danger me-3 mt-1 flex-shrink-0" size={20} />
                            <div className="small text-muted">
                                <strong className="text-dark">Especialistas exclusivos en Obra Gruesa:</strong>{' '}
                                proveemos todos los insumos estructurales desde fundaciones hasta techos y cerramientos.{' '}
                                <strong className="text-dark">No comercializamos terminaciones</strong>{' '}
                                (grifería, sanitarios, pintura, cerámicas, porcelanatos ni electricidad).
                            </div>
                        </div>
                        <div className="d-flex flex-wrap gap-2 flex-shrink-0">
                            <Button
                                as={Link}
                                to="/services/hormigon/"
                                variant="outline-dark"
                                size="sm"
                                className="fw-bold"
                            >
                                Hormigón y Bombeo <FaArrowRight className="ms-1" size={12} />
                            </Button>
                            <Button
                                as={Link}
                                to="/services/suelos/"
                                variant="outline-dark"
                                size="sm"
                                className="fw-bold"
                            >
                                Estudio y Suelos <FaArrowRight className="ms-1" size={12} />
                            </Button>
                            <Button
                                as={Link}
                                to="/services/pisos/"
                                variant="outline-dark"
                                size="sm"
                                className="fw-bold"
                            >
                                Pisos Industriales <FaArrowRight className="ms-1" size={12} />
                            </Button>
                        </div>
                    </div>
                </Container>
            </section>

            {/* CATÁLOGO INTERACTIVO PARA ARMAR LISTA DE COTIZACIÓN */}
            <section id="productos" className="categories-section py-5 bg-light" ref={productGridRef}>
                <Container>
                    <div className="text-center mb-4">
                        <h2 className="section-title display-5 fw-bold">
                            Catálogo de Materiales Gruesos
                        </h2>
                        <p className="lead text-muted fs-5">
                            Armá tu lista online por rubro o buscá el insumo directo para cotizar por volumen
                        </p>
                    </div>

                    {totalCartItems > 0 && (
                        <div className="bg-dark text-white p-3 rounded-4 shadow-sm mb-4 d-flex flex-column flex-sm-row align-items-center justify-content-between gap-3 border-start border-4 border-danger">
                            <div className="d-flex align-items-center">
                                <FaShoppingCart className="text-danger me-3" size={22} />
                                <div>
                                    <strong className="d-block">
                                        Tenés {totalCartItems}{' '}
                                        {totalCartItems === 1 ? 'unidad cargada' : 'unidades cargadas'} en tu Lista de Cotización
                                    </strong>
                                    <span className="small text-light opacity-75">
                                        Ajustá cantidades finales y enviala directo a ventas en un clic.
                                    </span>
                                </div>
                            </div>
                            <Button
                                as={Link}
                                to="/cart"
                                variant="danger"
                                className="fw-bold px-4 py-2 text-nowrap"
                            >
                                VER Y ENVIAR LISTA ({totalCartItems})
                            </Button>
                        </div>
                    )}

                    <div className="category-selector mb-4">
                        <div className="text-center mb-3">
                            <h3 className="h6 category-subtitle fw-bold text-muted">
                                SELECCIONÁ UN RUBRO
                            </h3>
                        </div>
                        <div className="d-flex flex-wrap justify-content-center gap-2">
                            {subrubroKeys.map((subrubro) => (
                                <Button
                                    key={subrubro}
                                    variant={
                                        !isGlobalSearch && selectedSubrubro === subrubro
                                            ? 'danger'
                                            : 'outline-dark'
                                    }
                                    onClick={() => handleSubrubroSelect(subrubro)}
                                    className="text-uppercase fw-bold px-4 py-2 category-btn rounded-pill"
                                >
                                    {subrubroNames[subrubro] || subrubro}
                                </Button>
                            ))}
                        </div>
                    </div>

                    <div className="search-bar-container mb-4 mx-auto" style={{ maxWidth: '620px' }}>
                        <SearchBar value={searchQuery} onSearch={handleSearch} />
                        {isGlobalSearch && (
                            <div className="text-center mt-2 small text-muted">
                                Mostrando <strong>{filteredProducts.length}</strong> resultados para{' '}
                                <strong>"{searchQuery}"</strong>.{' '}
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery('')}
                                    className="btn btn-link btn-sm p-0 text-danger fw-bold text-decoration-none"
                                >
                                    Volver a {subrubroNames[selectedSubrubro] || selectedSubrubro}
                                </button>
                            </div>
                        )}
                    </div>

                    {isLoading && (
                        <div className="text-center py-5">
                            <div className="spinner-border text-danger" role="status">
                                <span className="visually-hidden">Cargando...</span>
                            </div>
                            <p className="mt-3 text-muted fw-bold">Actualizando rubro...</p>
                        </div>
                    )}

                    {!isLoading && (
                        <Row className="g-4">
                            {filteredProducts.slice(0, visibleProducts).map((material) => {
                                const isJustAdded = justAddedId === material.id;
                                const qtyInCart = cartCountById[material.id] || 0;

                                return (
                                    <Col
                                        xs={12}
                                        sm={6}
                                        md={4}
                                        lg={3}
                                        key={`${material._subrubroKey}-${material.id}`}
                                    >
                                        <Card className="product-card h-100 border-0">
                                            <div className="product-badge">
                                                {clientType === 'mayorista' ? 'VOLUMEN MAYORISTA' : 'STOCK DE OBRA'}
                                            </div>
                                            {qtyInCart > 0 && (
                                                <div
                                                    className="product-badge bg-dark text-white"
                                                    style={{ top: '45px' }}
                                                >
                                                    EN TU LISTA: {qtyInCart}
                                                </div>
                                            )}
                                            <div className="product-image-container overflow-hidden">
                                                <Card.Img
                                                    variant="top"
                                                    src={material.img}
                                                    alt={`${material.name} - Corralón Mayorista Darom SA`}
                                                    loading="lazy"
                                                    decoding="async"
                                                    onError={(e) => {
                                                        e.target.onerror = null;
                                                        e.target.src = '/ultimologodarom.png';
                                                    }}
                                                    className="product-image"
                                                />
                                            </div>
                                            <Card.Body className="d-flex flex-column p-4">
                                                <span className="badge bg-light text-muted border align-self-start mb-2">
                                                    {subrubroNames[material._subrubroKey] || material._subrubroKey}
                                                </span>
                                                <Card.Title as="h4" className="h6 product-title mb-3 fw-bold">
                                                    {material.name}
                                                </Card.Title>
                                                <div className="mt-auto pt-3 border-top">
                                                    <Button
                                                        variant={isJustAdded || qtyInCart > 0 ? 'dark' : 'danger'}
                                                        onClick={() => handleAddToCart(material)}
                                                        className="w-100 fw-bold py-2 btn-darom-primary d-flex justify-content-center align-items-center"
                                                    >
                                                        {isJustAdded ? (
                                                            '¡Agregado!'
                                                        ) : qtyInCart > 0 ? (
                                                            <>
                                                                <FaCheck className="me-2 text-danger" />
                                                                En lista ({qtyInCart}) · Sumar +1
                                                            </>
                                                        ) : (
                                                            'Agregar a Cotización'
                                                        )}
                                                    </Button>
                                                </div>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                );
                            })}
                        </Row>
                    )}

                    {!isLoading && visibleProducts < filteredProducts.length && (
                        <div className="text-center mt-5">
                            <Button
                                variant="outline-danger"
                                onClick={handleLoadMore}
                                className="fw-bold px-5 py-3 rounded-pill btn-darom-outline text-danger border-danger"
                            >
                                Ver más materiales ({filteredProducts.length - visibleProducts} restantes)
                            </Button>
                        </div>
                    )}

                    {!isLoading && totalCartItems > 0 && (
                        <div className="text-center mt-4 pt-3">
                            <Button
                                as={Link}
                                to="/cart"
                                variant="danger"
                                size="lg"
                                className="fw-bold px-5 py-3 rounded-pill shadow"
                            >
                                <FaShoppingCart className="me-2" />
                                REVISAR Y ENVIAR MI LISTA ({totalCartItems})
                            </Button>
                        </div>
                    )}

                    {!isLoading && filteredProducts.length === 0 && (
                        <div className="text-center py-5 bg-white rounded-4 shadow-sm border">
                            <FaSearch size={40} className="text-muted mb-3 opacity-50" />
                            <h3 className="h4 fw-bold text-dark">No figura con ese nombre en el catálogo rápido</h3>
                            <p className="text-muted mx-auto mb-3" style={{ maxWidth: '540px' }}>
                                Trabajamos exclusivamente línea completa de obra gruesa (sin grifería, pintura ni electricidad). Si buscás una medida o insumo estructural puntual, consultanos directo por WhatsApp.
                            </p>
                            <Button
                                variant="danger"
                                href={getHeroWhatsappUrl()}
                                onClick={handleHeroWhatsAppClick}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="fw-bold px-4 py-2"
                            >
                                <FaWhatsapp className="me-2" />
                                Consultar Stock por WhatsApp
                            </Button>
                        </div>
                    )}
                </Container>
            </section>

            {/* VÍA RÁPIDA: COTIZACIÓN EXPRESS CON CÓMPUTO MÉTRICO */}
            <section className="cta-section py-5 bg-white border-top">
                <Container>
                    <Row className="text-center mb-5">
                        <Col lg={8} className="mx-auto">
                            <Badge bg="danger" className="mb-2 px-3 py-2">
                                <FaFileAlt className="me-1" /> VÍA RÁPIDA SIN CARGAR ÍTEM POR ÍTEM
                            </Badge>
                            <h2 className="text-dark mb-3 display-6 fw-bold">
                                ¿Ya Tenés el Cómputo de tu Arquitecto o Jefe de Obra?
                            </h2>
                            <p className="text-muted mb-0">
                                Envianos tu planilla en Excel, PDF o foto y recibí el presupuesto optimizado por pallet, equipo y etapas de entrega.
                            </p>
                        </Col>
                    </Row>
                    <Row className="g-4 justify-content-center">
                        <Col md={6} lg={5}>
                            <Card className="h-100 cta-card p-4 p-lg-5 border shadow-sm">
                                <Card.Body className="d-flex flex-column">
                                    <div className="d-flex align-items-center gap-3 mb-3">
                                        <FaBuilding size={34} className="text-danger flex-shrink-0" />
                                        <h3 className="h4 fw-bold mb-0 text-dark">
                                            Viviendas desde Cero y Obras Particulares
                                        </h3>
                                    </div>
                                    <ul className="list-unstyled small text-muted mb-4 flex-grow-1 lh-lg">
                                        <li className="mb-2">
                                            <FaCheck className="text-danger me-2" />
                                            <strong>Precios por volumen y Acopio:</strong> congelás valores y recibís solo lo que necesitás en cada etapa constructiva.
                                        </li>
                                        <li className="mb-2">
                                            <FaCheck className="text-danger me-2" />
                                            <strong>Descarga con hidrogrúas propias:</strong> entregas rápidas y prolijas al pie de obra con flota y documentación al día.
                                        </li>
                                        <li>
                                            <FaCheck className="text-danger me-2" />
                                            <strong>Paquete integral:</strong> opción de sumar movimiento de suelo con tosca y hormigón elaborado de platea o losa.
                                        </li>
                                    </ul>
                                    <Button
                                        variant="danger"
                                        size="lg"
                                        href={getWhatsAppUrl(
                                            'Hola Darom SA, tengo el cómputo para una vivienda / obra completa y quiero cotizar materiales gruesos por volumen y plan de acopio.'
                                        )}
                                        onClick={() => handleSegmentWhatsAppClick('obra_completa')}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="fw-bold w-100 py-3 btn-darom-primary d-flex justify-content-center align-items-center"
                                    >
                                        <FaWhatsapp className="me-2" size={20} />
                                        ENVIAR CÓMPUTO DE OBRA
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={6} lg={5}>
                            <Card
                                className="h-100 cta-card p-4 p-lg-5 border shadow-sm"
                                style={{ borderTop: '4px solid #212529' }}
                            >
                                <Card.Body className="d-flex flex-column">
                                    <div className="d-flex align-items-center gap-3 mb-3">
                                        <FaTruck size={34} className="text-danger flex-shrink-0" />
                                        <h3 className="h4 fw-bold mb-0 text-dark">
                                            Constructoras, Edificios e Industrias
                                        </h3>
                                    </div>
                                    <ul className="list-unstyled small text-muted mb-4 flex-grow-1 lh-lg">
                                        <li className="mb-2">
                                            <FaCheck className="text-danger me-2" />
                                            <strong>Escala mayorista:</strong> cotización por equipo directo de fábrica o entregas paletizadas continuas con hidrogrúas.
                                        </li>
                                        <li className="mb-2">
                                            <FaCheck className="text-danger me-2" />
                                            <strong>Cumplimiento de cronograma:</strong> despacho desde planta industrial PITEC sin roturas de stock.
                                        </li>
                                        <li>
                                            <FaCheck className="text-danger me-2" />
                                            <strong>Cuenta corporativa B2B:</strong> centralizá acero, cemento, mampostería, hormigón H-21/H-30 y pisos DRM 360™.
                                        </li>
                                    </ul>
                                    <Button
                                        variant="dark"
                                        size="lg"
                                        href={getWhatsAppUrl(
                                            'Hola Darom SA, me comunico de una empresa constructora / desarrollo para cotizar volumen mayorista de materiales gruesos.'
                                        )}
                                        onClick={() => handleSegmentWhatsAppClick('mayorista')}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="fw-bold w-100 py-3 d-flex justify-content-center align-items-center shadow-sm"
                                    >
                                        <FaWhatsapp className="me-2" size={20} />
                                        COTIZAR CUENTA CONSTRUCTORA / B2B
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* COBERTURA, FLOTA DE HIDROGRÚAS Y DOBLE SEDE */}
            <section className="coverage-section py-5 bg-light border-top">
                <Container>
                    <Row className="align-items-center g-5">
                        <Col lg={7}>
                            <Badge bg="danger" className="mb-2 px-3 py-2">
                                LA FLOTA PROPIA MÁS COMPLETA DE ZONA SUR
                            </Badge>
                            <h2 className="section-title mb-3 display-6 fw-bold">
                                Entregas con Hidrogrúas Propias en Zona Sur y Gran La Plata
                            </h2>
                            <p className="text-muted mb-4">
                                Operamos sin intermediarios con nuestra propia flota de <strong>camiones con hidrogrúas, unidades paletizadas y volcadores</strong> desde nuestro centro logístico en <strong>{SEDES.plantaIndustrial.predio}</strong>, con atención comercial en <strong>{SEDES.oficinaComercial.edificio} ({SEDES.oficinaComercial.localidad})</strong>.
                            </p>
                            <Row className="g-3">
                                {zonasCobertura.map((zona, index) => (
                                    <Col xs={6} sm={4} key={index}>
                                        <div className="d-flex align-items-center p-3 bg-white rounded-3 border h-100 shadow-sm">
                                            <FaMapMarkerAlt className="text-danger me-2 flex-shrink-0" />
                                            <span className="fw-semibold text-dark small">{zona}</span>
                                        </div>
                                    </Col>
                                ))}
                            </Row>
                        </Col>
                        <Col lg={5}>
                            <div className="bg-white p-4 p-lg-5 rounded-4 text-center border shadow-sm h-100 d-flex flex-column justify-content-center">
                                <div className="bg-light rounded-circle d-inline-flex p-4 mx-auto mb-3 border">
                                    <FaTruck size={36} className="text-danger" />
                                </div>
                                <h3 className="h4 fw-bold text-dark mb-3">
                                    Flota y Documentación al Día para Ingresar a Cualquier Obra
                                </h3>
                                <p className="text-muted mb-4 small lh-lg">
                                    Todas nuestras unidades y choferes cuentan con seguros, VTV y ART vigentes para ingresar y descargar sin trabas ni demoras en obras urbanas, desarrollos privados, industrias y parques industriales de toda la región.
                                </p>
                                <Button
                                    variant="outline-danger"
                                    size="lg"
                                    href={getWhatsAppUrl(
                                        'Hola Darom SA, quiero confirmar logística de entrega con hidrogrúas y acopio de materiales gruesos en mi localidad.'
                                    )}
                                    onClick={handleCoverageWhatsAppClick}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="fw-bold px-4 py-3 rounded-pill mx-auto"
                                    style={{ maxWidth: '310px' }}
                                >
                                    CONSULTAR ENTREGA EN MI ZONA
                                </Button>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* MARCAS LÍDERES Y CONSTRUCTORAS */}
            <section className="suppliers-section py-5 bg-white border-top">
                <Container>
                    <h2 className="section-title mb-2 text-center display-6 fw-bold">
                        Marcas Líderes y <span className="text-danger">Constructoras que Abastecemos</span>
                    </h2>
                    <p className="text-muted text-center small mb-5">
                        Distribuidores de fabricantes de primera línea y proveedores habituales de grandes constructoras en Zona Sur GBA y Gran La Plata.
                    </p>
                    <Carousel
                        indicators={false}
                        controls={suppliers.length > 4}
                        variant="dark"
                        className="px-4"
                    >
                        {renderCarouselItems(suppliers)}
                    </Carousel>
                </Container>
            </section>

            {/* TESTIMONIOS REALES */}
            <section id="reviews" className="testimonials-section py-5 bg-light border-top">
                <Container>
                    <div className="text-center mb-5">
                        <h2 className="section-title display-6 fw-bold mb-3">
                            Obras Reales Abastecidas en Tiempo y Forma
                        </h2>
                        <div className="d-flex justify-content-center">
                            <div className="d-inline-flex align-items-center py-2 px-4 shadow-sm bg-white rounded-pill border">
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
                            <Carousel
                                indicators={true}
                                interval={6000}
                                pause="hover"
                                variant="dark"
                                className="pb-5"
                            >
                                {testimonios.map((testimonio, index) => (
                                    <Carousel.Item key={index}>
                                        <div className="testimonial-card text-center p-4 p-md-5 bg-white">
                                            <div className="rating mb-4">
                                                {[...Array(testimonio.rating)].map((_, i) => (
                                                    <FaStar key={i} className="text-warning fs-4 mx-1" />
                                                ))}
                                            </div>
                                            <blockquote className="testimonial-text fs-5 mb-4 fst-italic text-muted">
                                                "{testimonio.text}"
                                            </blockquote>
                                            <div className="testimonial-author">
                                                <strong className="fs-5 text-dark">
                                                    {testimonio.author}
                                                </strong>
                                                <div className="text-danger small fw-bold mt-1">
                                                    <FaCheck className="me-1" />{' '}
                                                    {testimonio.tag}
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
                                    <FaGoogle className="me-2 text-danger" /> Ver Todas las Reseñas en Google Maps
                                </Button>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* PREGUNTAS FRECUENTES (GEO / MOTORES DE IA) */}
            <section className="py-5 bg-white border-top">
                <Container>
                    <div className="text-center mb-4">
                        <Badge bg="danger" className="mb-2 px-3 py-2">
                            PREGUNTAS FRECUENTES
                        </Badge>
                        <h2 className="section-title display-6 fw-bold mb-2">
                            Dudas Habituales sobre Acopio, Marcas y Pedidos por Volumen
                        </h2>
                    </div>
                    <Row>
                        <Col lg={9} className="mx-auto">
                            <Accordion defaultActiveKey="0" className="shadow-sm rounded-3 overflow-hidden">
                                {materialesFaqs.map((faq, idx) => (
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
        </div>
    );
}

export default Materiales;