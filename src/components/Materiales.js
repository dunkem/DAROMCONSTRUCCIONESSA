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
    FaHeadset,
    FaGoogle,
    FaInfoCircle,
    FaShoppingCart,
    FaArrowRight,
    FaClipboardCheck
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
    { src: '/logolomanegra.png', alt: 'Cemento y Cales Loma Negra', featured: true },
    { src: '/LOGOSIKA.png', alt: 'Sika Argentina - Hidrófugos y Aditivos' },
    { src: '/logoacindarofi.png', alt: 'Red Acindar - Hierros Estructurales y Mallas' },
    { src: '/logoweber.png', alt: 'Weber Saint-Gobain - Morteros y Aditivos' },
    { src: '/logofanelli.png', alt: 'Cerámica Fanelli - Ladrillos Huecos y Portantes' },
    { src: '/logoctibor.png', alt: 'Ladrillos Cerámicos Ctibor' },
    { src: '/logodafre.jpg', alt: 'Dafre' },
    { src: '/LOGOTECMA.PNG', alt: 'Tecma' },
    { src: '/logo varsovia.jpg', alt: 'Grupo Varsovia' },
    { src: '/logoeleprint.png', alt: 'Eleprint' },
    { src: '/logogoldir.png', alt: 'Goldir' },
    { src: '/dycasalogo.jpg', alt: 'DyCASA / IEB Construcciones' },
    { src: '/logoaubasa.png', alt: 'AUBASA' },
    { src: '/logopfisterer.png', alt: 'Pfisterer' },
    { src: '/posesalogo.jpg', alt: 'Pose S.A.' }
];

const obraGruesaStages = [
    {
        stage: '1. Cota Cero, Suelo y Fundaciones',
        materials: 'Suelo seleccionado (tosca), piedra partida, arena a granel o bolsón, film de polietileno, hidrófugos químicos e hierro estructural ADN 420.',
        brands: 'Red Acindar · Sika · Loma Negra',
        synergy: 'Integrable con Estudio Geotécnico, Movimiento de Suelos y Hormigón de Platea.'
    },
    {
        stage: '2. Estructura Resistente y Losas',
        materials: 'Barras de hierro aletado (6 a 25 mm), mallas electrosoldadas, alambre recocido, cemento Portland, viguetas pretensadas y bovedillas/bloques de techo.',
        brands: 'Red Acindar · Loma Negra · Tecma',
        synergy: 'Coordinación directa con coladas de Hormigón Elaborado H-21 / H-25 / H-30 y Bombeo.'
    },
    {
        stage: '3. Mampostería, Cerramientos y Revoques Gruesos',
        materials: 'Ladrillos cerámicos huecos (8, 12, 18), ladrillos portantes, ladrillos comunes, bloques, cales hidráulicas, cemento de albañilería y morteros impermeables.',
        brands: 'Fanelli · Ctibor · Loma Negra · Weber',
        synergy: 'Entregas paletizadas escalonadas según avance de obra para no saturar el lote.'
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
        text: 'Que decir? Desde el 1er momento la atención fue de 10! Dudas, preguntas todo y Martín siempre bien predispuesto! Se acordó día hora y salió más que bien! Una logística impecable!',
        author: 'Diego nf02',
        tag: 'Programación y Entrega en Obra',
        rating: 5
    },
    {
        text: 'Excelente. Desde el sector de ventas, logística y técnico es simplemente impecable, super profesionales. Todo es detallado y prolijo desde el principio hasta el final.',
        author: 'Fernando Miquelarena',
        tag: 'Abastecimiento de Materiales',
        rating: 5
    },
    {
        text: 'La verdad excelente servicio, desde la venta, la entrega y hasta la post venta. Unos genios, una empresa seria que están atentos y responden todos los msj. Los recomiendo siempre.',
        author: 'Suena El Nacho',
        tag: 'Atención Comercial y Logística',
        rating: 5
    },
    {
        text: 'Quería agradecer a todo el equipo de DAROM. Desde Martín por la atención telefónica hasta todo el personal afectado al servicio de descarga. ¡Excelente todo, muchas gracias!',
        author: 'Marcelo Diaz',
        tag: 'Descarga con Flota Propia',
        rating: 5
    },
    {
        text: 'Excelente atención en Darom. Iván súper atento en todo momento, materiales de calidad y entregas organizadas. Muy conformes con la compra.',
        author: 'Nara Larrosa',
        tag: 'Obra Residencial',
        rating: 5
    },
    {
        text: 'Excelente servicio. Desde la compra hasta la entrega. El envío fue rapidísimo y siempre sabiendo en qué momento despachan camiones! Un lujo.',
        author: 'Vicentini Aldana',
        tag: 'Seguimiento de Despacho',
        rating: 5
    },
    {
        text: 'Super recomiendo, excelente servicio y atención. Fui atendida por Ángeles, súper predispuesta en todo momento, me asesoró muy bien.',
        author: 'Natalia Saux',
        tag: 'Asesoramiento de Cómputo',
        rating: 5
    }
];

const materialesFaqs = [
    {
        question: '¿Venden materiales para propietarios que construyen una casa desde cero?',
        answer:
            'Sí. Abastecemos tanto a empresas constructoras, desarrolladores y sub-distribuidores como a propietarios y arquitectos que construyen una vivienda completa o ampliación estructural en barrios cerrados y lotes urbanos. Nuestro enfoque está orientado al abastecimiento por volumen de obra y acopio por etapas, no a ventas sueltas de ferretería chica.'
    },
    {
        question: '¿Cómo funciona el sistema de Acopio Inteligente de materiales gruesos?',
        answer:
            'Te permite fijar condiciones comerciales por el paquete de materiales gruesos de tu proyecto (cemento, hierro, mallas, ladrillos, hidrófugos, viguetas y áridos) y programar las descargas de manera escalonada a medida que avanza cada etapa constructiva. Así evitás pérdidas por humedad o roturas y no saturás el espacio reglamentario del lote en countries o edificios.'
    },
    {
        question: '¿Comercializan grifería, sanitarios, pintura, cerámicas o electricidad?',
        answer:
            'No. Darom SA se especializa exclusivamente en materiales de obra gruesa e ingeniería estructural. No comercializamos materiales de terminación (excluimos grifería, sanitarios, pintura, cerámicas, porcelanatos, pisos interiores residenciales y materiales eléctricos).'
    },
    {
        question: '¿Qué marcas de materiales de construcción distribuyen de forma directa?',
        answer:
            'Trabajamos con marcas líderes certificadas para obra estructural: Loma Negra (cemento Portland, albañilería y cales), Red Acindar (hierro aletado ADN 420, mallas electrosoldadas, clavos y alambres), Sika y Weber (hidrófugos químicos, aditivos y morteros técnicos), y Fanelli y Ctibor (ladrillos cerámicos huecos y portantes).'
    },
    {
        question: '¿Puedo coordinar la entrega de materiales gruesos junto con el hormigón elaborado y movimiento de suelo?',
        answer:
            'Sí, es una de nuestras mayores ventajas operativas en Zona Sur GBA y Gran La Plata. Al centralizar movimiento de suelo/tosca, materiales gruesos y hormigón elaborado con bombeo en Darom SA, contás con un solo interlocutor logístico, un único legajo de ART y seguros para ingresar al barrio cerrado o parque industrial, y programación sincronizada sin tiempos muertos.'
    }
];

const materialesPageSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Service',
            '@id': `${SITE_URL}/services/materiales#service`,
            name: 'Abastecimiento por Volumen y Acopio de Materiales Gruesos de Construcción',
            url: `${SITE_URL}/services/materiales`,
            provider: { '@id': `${SITE_URL}/#organization` },
            serviceType: 'Provisión por Volumen y Acopio de Materiales de Obra Gruesa',
            areaServed: zonasCobertura,
            description:
                'Distribución por volumen y acopio programado de materiales gruesos de construcción (hierro Acindar, cemento Loma Negra, hidrófugos Sika/Weber, ladrillos Fanelli/Ctibor, viguetas y áridos) para casas desde cero, barrios cerrados, edificios y naves industriales en Zona Sur GBA y La Plata. No incluye materiales de terminación.',
            hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Rubros de Obra Gruesa Darom SA',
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
    <div className="d-flex justify-content-center w-100 mt-4 mb-2">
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
        }, 1400);
    };

    const isGlobalSearch = searchQuery.trim().length > 0;

    // Si hay texto en el buscador, busca en TODOS los subrubros a la vez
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
                ? 'Hola Darom SA, quiero solicitar cotización por volumen / lista mayorista de materiales gruesos para constructora / empresa.'
                : 'Hola Darom SA, estoy construyendo una obra completa / casa desde cero y quiero cotizar materiales gruesos y opciones de acopio.';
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
                                <Card
                                    className={`supplier-card text-center border-0 bg-transparent ${
                                        item.featured ? 'featured-supplier' : ''
                                    }`}
                                >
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
                    Materiales Gruesos por Volumen y Acopio en Zona Sur GBA | Obras, Countries y Empresas | Darom SA
                </title>
                <meta
                    name="description"
                    content="Abastecimiento por volumen y acopio programado de materiales gruesos para casas desde cero, barrios cerrados, edificios y naves industriales en Zona Sur GBA y La Plata. Loma Negra, Red Acindar, Sika, Weber, Fanelli y Ctibor."
                />
                <meta
                    name="keywords"
                    content="materiales gruesos construcción zona sur, acopio de materiales construcción, venta mayorista materiales construcción, corralón obras countries hudson, hierro acindar, cemento loma negra, ladrillos fanelli ctibor, áridos bolsones, Darom SA"
                />
                <link rel="canonical" href={`${SITE_URL}/services/materiales`} />
                <link rel="preload" as="image" href="/portadacoralon.JPG" />
                <script type="application/ld+json">{materialesPageSchema}</script>
            </Helmet>

            {/* HERO SECTION - PALETA ROJO, NEGRO Y BLANCO */}
            <div
                className={`heroc-section ${animateHero ? 'animate-in' : ''}`}
                style={{ backgroundImage: 'url(/portadacoralon.JPG)' }}
            >
                <Container>
                    <div className="heroc-content text-center">
                        <Row className="justify-content-center">
                            <Col lg={10} xl={9}>
                                <div className="mb-4 animate-delay-1 d-flex justify-content-center gap-2 flex-wrap">
                                    <Badge bg="danger" className="py-2 px-3 fs-6 badge-darom shadow-sm">
                                        OBRA GRUESA POR VOLUMEN
                                    </Badge>
                                    <Badge bg="dark" className="py-2 px-3 fs-6 shadow-sm border border-light border-opacity-25">
                                        ACOPIO PROGRAMADO
                                    </Badge>
                                    <Badge bg="light" text="dark" className="py-2 px-3 fs-6 shadow-sm">
                                        ZONA SUR GBA Y LA PLATA
                                    </Badge>
                                </div>

                                <h1 className="animate-delay-2">
                                    MATERIALES GRUESOS Y ACOPIO<br />
                                    <span className="hero-highlight">PARA OBRAS, COUNTRIES Y EMPRESAS</span>
                                </h1>

                                <p className="lead animate-delay-3">
                                    <strong>Abastecimiento directo por volumen</strong> para casas desde cero en barrios cerrados, edificios, constructoras, naves industriales y sub-distribuidores.
                                    <br />
                                    <span className="hero-subtitle">
                                        Loma Negra · Red Acindar · Sika · Weber · Fanelli · Ctibor con logística propia desde PITEC Varela y atención en Hudson.
                                    </span>
                                </p>

                                {/* Selector de Perfil de Obra y CTA Principal */}
                                <div className="client-selector mb-4 animate-delay-4 bg-dark bg-opacity-75 p-4 rounded-4 border border-light border-opacity-25 backdrop-blur shadow-lg">
                                    <div className="text-center mb-3">
                                        <small className="text-light fw-bold tracking-wider">
                                            SELECCIONÁ EL PERFIL DE TU PROYECTO:
                                        </small>
                                    </div>
                                    <div className="d-flex flex-column flex-sm-row justify-content-center gap-3 mb-4">
                                        <Button
                                            variant={clientType === 'obra_completa' ? 'danger' : 'outline-light'}
                                            onClick={() => setClientType('obra_completa')}
                                            className={`fw-bold px-4 py-3 rounded-3 shadow-sm ${
                                                clientType !== 'obra_completa' ? 'opacity-75' : ''
                                            }`}
                                            style={{ flex: '1', maxWidth: '320px' }}
                                        >
                                            <FaBuilding className="me-2" size={18} />
                                            CASA DESDE CERO / COUNTRY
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
                                            <FaWhatsapp className="me-2" size={24} />
                                            {clientType === 'mayorista'
                                                ? 'SOLICITAR COTIZACIÓN MAYORISTA'
                                                : 'COTIZAR OBRA Y ACOPIO'}
                                        </Button>

                                        <Button
                                            variant="outline-light"
                                            size="lg"
                                            href="#productos"
                                            className="px-4 py-3 fw-bold d-flex align-items-center justify-content-center"
                                        >
                                            <FaSearch className="me-2" />
                                            ARMAR LISTA DE MATERIALES
                                        </Button>
                                    </div>

                                    <GoogleRatingBadge />
                                </div>

                                {/* Banner WhatsApp Comercial Centralizado */}
                                <div className="contact-info mt-4 p-3 animate-delay-8 bg-black bg-opacity-75 rounded-4 border border-light border-opacity-10 backdrop-blur shadow-lg">
                                    <Row className="align-items-center justify-content-center text-center">
                                        <Col>
                                            <div className="mb-1 d-flex justify-content-center align-items-center gap-2">
                                                <FaHeadset className="text-danger" size={16} />
                                                <span
                                                    className="text-light fw-bold"
                                                    style={{ letterSpacing: '1px', fontSize: '0.85rem' }}
                                                >
                                                    WHATSAPP COMERCIAL DIRECTO
                                                </span>
                                            </div>
                                            <a
                                                href={getHeroWhatsappUrl()}
                                                onClick={handleHeroWhatsAppClick}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-decoration-none"
                                            >
                                                <div
                                                    className="fw-bold display-6 text-white mb-1 contact-phone-hover"
                                                    style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}
                                                >
                                                    {CONTACT_INFO.whatsappDisplay}
                                                </div>
                                            </a>
                                            <div className="text-light opacity-75 small">
                                                Enviá tu cómputo o listado de obra gruesa para cotización rápida por volumen y plan de entregas.
                                            </div>
                                        </Col>
                                    </Row>
                                </div>
                            </Col>
                        </Row>
                    </div>
                </Container>
            </div>

            {/* BLOQUE GEO / COMERCIAL: MATRIZ POR ETAPA DE OBRA GRUESA Y ALCANCE DE CATÁLOGO */}
            <section className="py-5 bg-white border-bottom">
                <Container>
                    <div className="text-center mb-4">
                        <Badge bg="danger" className="mb-2 px-3 py-2">
                            PROVEEDOR INTEGRAL DE COTA CERO A ESTRUCTURA
                        </Badge>
                        <h2 className="section-title display-6 fw-bold mb-3">
                            Abastecimiento Planificado por Etapa Constructiva
                        </h2>
                        <p className="text-muted mx-auto mb-0" style={{ maxWidth: '840px' }}>
                            Unificá materiales gruesos, movimiento de suelo y hormigón elaborado con bombeo en una sola cuenta comercial, con un único legajo de ingreso (ART y seguros) para barrios cerrados y parques industriales.
                        </p>
                    </div>

                    <div className="table-responsive shadow-sm rounded-4 border mb-4">
                        <Table hover className="mb-0 align-middle">
                            <thead className="table-dark">
                                <tr>
                                    <th className="py-3 px-3">Etapa de Obra</th>
                                    <th className="py-3 px-3">Materiales Gruesos Provistos</th>
                                    <th className="py-3 px-3">Marcas Líderes</th>
                                    <th className="py-3 px-3">Ventaja Integrada Darom SA</th>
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

                    {/* Delimitación explícita anti-terminaciones */}
                    <div className="bg-light p-4 rounded-4 border d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-3">
                        <div className="d-flex align-items-start">
                            <FaInfoCircle className="text-danger me-3 mt-1 flex-shrink-0" size={22} />
                            <div className="small text-muted">
                                <strong className="text-dark d-block mb-1">
                                    Alcance Exclusivo en Obra Gruesa y Materiales Estructurales
                                </strong>
                                Comercializamos todos los insumos pesados desde la preparación del terreno hasta techos y mampostería.{' '}
                                <strong className="text-dark">
                                    No comercializamos materiales de terminación
                                </strong>{' '}
                                (no vendemos grifería, sanitarios, pintura, cerámicas, pisos interiores residenciales ni materiales eléctricos).
                            </div>
                        </div>
                        <div className="d-flex flex-wrap gap-2 flex-shrink-0">
                            <Button
                                as={Link}
                                to="/services/hormigon"
                                variant="outline-dark"
                                size="sm"
                                className="fw-bold"
                            >
                                Sumar Hormigón <FaArrowRight className="ms-1" size={12} />
                            </Button>
                            <Button
                                as={Link}
                                to="/services/suelos"
                                variant="outline-dark"
                                size="sm"
                                className="fw-bold"
                            >
                                Sumar Suelos <FaArrowRight className="ms-1" size={12} />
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
                            Seleccioná tus insumos por rubro o usá el buscador para armar tu pedido de cotización por volumen
                        </p>
                    </div>

                    {/* Barra activa de Lista de Cotización cuando hay ítems cargados */}
                    {totalCartItems > 0 && (
                        <div className="bg-dark text-white p-3 rounded-4 shadow-sm mb-4 d-flex flex-column flex-sm-row align-items-center justify-content-between gap-3 border-start border-4 border-danger">
                            <div className="d-flex align-items-center">
                                <FaShoppingCart className="text-danger me-3" size={22} />
                                <div>
                                    <strong className="d-block">
                                        Tenés {totalCartItems}{' '}
                                        {totalCartItems === 1 ? 'ítem cargado' : 'ítems cargados'} en tu Lista de Cotización
                                    </strong>
                                    <span className="small text-light opacity-75">
                                        Podés seguir sumando materiales o revisar las cantidades para enviarla.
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
                                FILTRAR POR RUBRO DE OBRA GRUESA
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
                                Mostrando <strong>{filteredProducts.length}</strong> coincidencias en todo el catálogo para{' '}
                                <strong>"{searchQuery}"</strong>.{' '}
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery('')}
                                    className="btn btn-link btn-sm p-0 text-danger fw-bold text-decoration-none"
                                >
                                    Ver solo {subrubroNames[selectedSubrubro] || selectedSubrubro}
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
                                return (
                                    <Col
                                        xs={12}
                                        sm={6}
                                        md={4}
                                        lg={3}
                                        key={`${material._subrubroKey}-${material.id}`}
                                    >
                                        <Card className="product-card h-100 border-0">
                                            <div className="product-badge">STOCK DE OBRA</div>
                                            {clientType === 'mayorista' && (
                                                <div
                                                    className="product-badge bg-dark text-white"
                                                    style={{ top: '45px' }}
                                                >
                                                    VOLUMEN MAYORISTA
                                                </div>
                                            )}
                                            <div className="product-image-container overflow-hidden">
                                                <Card.Img
                                                    variant="top"
                                                    src={material.img}
                                                    alt={`${material.name} - Materiales de obra gruesa Darom SA`}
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
                                                {isGlobalSearch && (
                                                    <span className="badge bg-light text-dark border align-self-start mb-2">
                                                        {subrubroNames[material._subrubroKey] ||
                                                            material._subrubroKey}
                                                    </span>
                                                )}
                                                <Card.Title as="h4" className="h6 product-title mb-3 fw-bold">
                                                    {material.name}
                                                </Card.Title>
                                                <div className="mt-auto pt-3 border-top">
                                                    <small className="text-dark fw-semibold d-block mb-3 d-flex align-items-center gap-2">
                                                        <FaCheck className="text-danger" /> Disponible por volumen / acopio
                                                    </small>
                                                    <Button
                                                        variant={isJustAdded ? 'dark' : 'danger'}
                                                        onClick={() => handleAddToCart(material)}
                                                        className="w-100 fw-bold py-2 btn-darom-primary d-flex justify-content-center align-items-center"
                                                    >
                                                        {isJustAdded
                                                            ? '¡Agregado a tu Lista!'
                                                            : 'Agregar a Cotización'}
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
                                Cargar más materiales ({filteredProducts.length - visibleProducts} restantes)
                            </Button>
                        </div>
                    )}

                    {!isLoading && filteredProducts.length === 0 && (
                        <div className="text-center py-5 bg-white rounded-4 shadow-sm border">
                            <FaSearch size={40} className="text-muted mb-3 opacity-50" />
                            <h3 className="h4 fw-bold text-dark">No encontramos ese ítem en el listado rápido</h3>
                            <p className="text-muted mx-auto mb-3" style={{ maxWidth: '540px' }}>
                                Recordá que nos especializamos en materiales de obra gruesa (no comercializamos terminaciones como grifería, pintura o electricidad). Si buscás un insumo estructural específico, consultanos directo por WhatsApp.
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
                                Consultar Cómputo por WhatsApp
                            </Button>
                        </div>
                    )}
                </Container>
            </section>

            {/* CTA SEGMENTADO SIN COLORES AMARILLOS (OBRA DESDE CERO VS EMPRESAS/MAYORISTA) */}
            <section className="cta-section py-5 bg-white border-top">
                <Container>
                    <Row className="text-center mb-5">
                        <Col lg={8} className="mx-auto">
                            <Badge bg="danger" className="mb-2 px-3 py-2">
                                COTIZACIÓN RÁPIDA CON CÓMPUTO
                            </Badge>
                            <h2 className="text-dark mb-3 display-6 fw-bold">
                                Soluciones Comerciales Según la Escala de tu Obra
                            </h2>
                            <p className="text-muted mb-0">
                                Enviá tu planilla de materiales o etapa constructiva directamente a nuestra mesa comercial
                            </p>
                        </Col>
                    </Row>
                    <Row className="g-4 justify-content-center">
                        <Col md={6} lg={5}>
                            <Card className="h-100 cta-card text-center p-4 p-lg-5 border shadow-sm">
                                <Card.Body className="d-flex flex-column">
                                    <FaBuilding size={46} className="text-danger mb-3 mx-auto" />
                                    <h3 className="h4 fw-bold mb-3 text-dark">
                                        Casas desde Cero y Barrios Cerrados
                                    </h3>
                                    <p className="text-muted mb-4 flex-grow-1 small lh-lg">
                                        Abastecimiento completo de obra gruesa con <strong>Acopio Inteligente</strong> por etapas, entregas coordinadas en countries y opción de unificar suelo y hormigón elaborado.
                                    </p>
                                    <Button
                                        variant="danger"
                                        size="lg"
                                        href={getWhatsAppUrl(
                                            'Hola Darom SA, estoy construyendo una casa desde cero / obra en barrio cerrado y quiero cotizar materiales gruesos y acopio.'
                                        )}
                                        onClick={() => handleSegmentWhatsAppClick('obra_completa')}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="fw-bold w-100 py-3 btn-darom-primary d-flex justify-content-center align-items-center"
                                    >
                                        <FaWhatsapp className="me-2" size={20} />
                                        COTIZAR CASA / OBRA COMPLETA
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={6} lg={5}>
                            <Card
                                className="h-100 cta-card text-center p-4 p-lg-5 border shadow-sm"
                                style={{ borderTop: '4px solid #212529' }}
                            >
                                <Card.Body className="d-flex flex-column">
                                    <FaTruck size={46} className="text-danger mb-3 mx-auto" />
                                    <h3 className="h4 fw-bold mb-3 text-dark">
                                        Constructoras, Edificios y Mayorista
                                    </h3>
                                    <p className="text-muted mb-4 flex-grow-1 small lh-lg">
                                        Precios por volumen, entregas paletizadas directas y programación continua para desarrolladoras, edificios, parques industriales y sub-distribuidores.
                                    </p>
                                    <Button
                                        variant="dark"
                                        size="lg"
                                        href={getWhatsAppUrl(
                                            'Hola Darom SA, me comunico de una empresa constructora / compra mayorista para solicitar cotización por volumen de materiales gruesos.'
                                        )}
                                        onClick={() => handleSegmentWhatsAppClick('mayorista')}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="fw-bold w-100 py-3 d-flex justify-content-center align-items-center shadow-sm"
                                    >
                                        <FaWhatsapp className="me-2" size={20} />
                                        SOLICITAR CUENTA MAYORISTA / B2B
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* COBERTURA Y DOBLE SEDE */}
            <section className="coverage-section py-5 bg-light border-top">
                <Container>
                    <Row className="align-items-center g-5">
                        <Col lg={7}>
                            <Badge bg="danger" className="mb-2 px-3 py-2">
                                LOGÍSTICA PROPIA CON RASTREO
                            </Badge>
                            <h2 className="section-title mb-3 display-6 fw-bold">
                                Distribución Directa en Zona Sur GBA y Gran La Plata
                            </h2>
                            <p className="text-muted mb-4">
                                Despachamos con camiones volcadores, unidades paletizadas e hidrogrúa desde nuestro centro logístico en <strong>{SEDES.plantaIndustrial.predio}</strong>, con atención comercial en <strong>{SEDES.oficinaComercial.edificio} ({SEDES.oficinaComercial.localidad})</strong>.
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
                                    <FaClipboardCheck size={36} className="text-danger" />
                                </div>
                                <h3 className="h4 fw-bold text-dark mb-3">
                                    Habilitación Lista para Countries y Parques Industriales
                                </h3>
                                <p className="text-muted mb-4 small lh-lg">
                                    Contamos con toda la documentación de flota, seguros y ART al día para entregas en barrios cerrados de Hudson, Berazategui, Quilmes, Canning, City Bell y La Plata. ¿Tu obra está en otra localidad? Consultanos disponibilidad logística.
                                </p>
                                <Button
                                    variant="outline-danger"
                                    size="lg"
                                    href={getWhatsAppUrl(
                                        'Hola Darom SA, quisiera consultar disponibilidad logística para entrega de materiales gruesos en mi localidad / barrio.'
                                    )}
                                    onClick={handleCoverageWhatsAppClick}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="fw-bold px-4 py-3 rounded-pill mx-auto"
                                    style={{ maxWidth: '300px' }}
                                >
                                    CONSULTAR LOGÍSTICA EN MI ZONA
                                </Button>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* MARCAS LÍDERES */}
            <section className="suppliers-section py-5 bg-white border-top">
                <Container>
                    <h2 className="section-title mb-5 text-center display-6 fw-bold">
                        Marcas Líderes que Abastecemos
                    </h2>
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
                            Obras Abastecidas en Tiempo y Forma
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
                                                    {testimonio.tag || 'Cliente Verificado'}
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

            {/* PREGUNTAS FRECUENTES (GEO / MOTORES DE IA) */}
            <section className="py-5 bg-white border-top">
                <Container>
                    <div className="text-center mb-4">
                        <Badge bg="danger" className="mb-2 px-3 py-2">
                            PREGUNTAS FRECUENTES
                        </Badge>
                        <h2 className="section-title display-6 fw-bold mb-2">
                            Consultas Habituales sobre Acopio y Materiales Gruesos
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