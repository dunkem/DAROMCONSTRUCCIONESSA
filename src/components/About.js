import React, { useEffect } from 'react';
import { Container, Row, Col, Carousel, Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import {
    FaAward,
    FaChartLine,
    FaHardHat,
    FaWhatsapp,
    FaCheck,
    FaMapMarkerAlt,
    FaVials,
    FaIndustry,
    FaBuilding,
    FaArrowRight,
    FaGoogle,
    FaStar
} from 'react-icons/fa';
import {
    CONTACT_INFO,
    SEDES,
    SITE_URL,
    DAROM_LAB_INFO,
    ENABLE_ISO_9001_HORMIGON,
    getWhatsAppUrl,
    trackLeadConversion
} from '../config/daromConfig';
import './About.css';

// --------------------------------------------------------
// 1. DATOS ESTÁTICOS Y HELPERS
// --------------------------------------------------------
const obras = [
    { src: '/obraconstrumex.jpg', title: 'Obra Construmex', description: 'Infraestructura comercial de gran escala' },
    { src: '/obracorredoresverdes.jpg', title: 'Corredores Verdes', description: 'Desarrollo urbano y obra civil' },
    { src: '/obraecas.jpg', title: 'Complejo ECAS', description: 'Edificios corporativos' },
    { src: '/obralibertatyfrench.jpg', title: 'Libertad y French', description: 'Infraestructura urbana' },
    { src: '/obramagallanes.jpg', title: 'Magallanes', description: 'Desarrollo residencial estructural' },
    { src: '/obrapavimentacionmitre.jpg', title: 'Pavimentación Mitre', description: 'Infraestructura vial y pavimentos' },
    { src: '/obrasvarias (3).jpg', title: 'Parque Industrial', description: 'Naves y pisos industriales' },
    { src: '/obrasvarias (4).jpg', title: 'Centro Comercial', description: 'Estructura y obra gruesa comercial' },
    { src: '/obrasvarias (5).jpg', title: 'Torre Corporativa', description: 'Hormigón estructural y bombeo en altura' },
    { src: '/obrasvarias (7).jpg', title: 'Conjunto Habitacional', description: 'Abastecimiento integral de viviendas' },
    { src: '/obraxapor.jpg', title: 'Complejo Xapor', description: 'Desarrollo multifuncional' }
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

const valores = [
    {
        icon: <FaAward size={36} />,
        title: 'Calidad Verificable',
        description:
            'Dosificación electrónica, trazabilidad por remito y ensayos de probetas a 7 y 28 días en nuestro laboratorio propio DAROM LAB.'
    },
    {
        icon: <FaHardHat size={36} />,
        title: 'Responsabilidad Única',
        description:
            'Unificamos estudio y movimiento de suelos, hormigón, bombeo y materiales gruesos bajo una sola firma para evitar conflictos entre gremios.'
    },
    {
        icon: <FaChartLine size={36} />,
        title: 'Logística e Innovación',
        description:
            'Flota propia con seguimiento satelital GPS, hidrogrúas, 11 bombas de hormigón (plumas y estacionarias), tecnología Sika y programación sincronizada para obras particulares, civiles e industriales.'
    }
];

const timelineMilestones = [
    {
        year: '1978',
        title: 'Fundación en Zona Sur',
        text: 'Iniciamos operaciones como proveedores de hormigón elaborado para el corredor Sur del Gran Buenos Aires, con nuestra primera planta en Bosques.'
    },
    {
        year: '1995',
        title: 'Expansión Regional y Acopio',
        text: 'Ampliamos nuestra cobertura hacia Berazategui, Quilmes, Avellaneda y Gran La Plata, sumando distribución directa por volumen de materiales gruesos de marcas líderes.'
    },
    {
        year: '2010',
        title: 'Modernización Industrial y Flota Propia',
        text: 'Incorporamos dosificación automatizada, flota propia de mixers, bombas pluma y estacionarias, y maquinaria pesada para movimiento de suelos.'
    },
    {
        year: 'Actualidad',
        title: 'Integración 360° en Obra Gruesa',
        text: `Consolidados con Planta Industrial en PITEC (Florencio Varela), Oficina Comercial en Downtown Greenville (Hudson), flota propia de 11 bombas (plumas y estacionarias), laboratorio propio DAROM LAB, membresía CADHE y el sistema llave en mano DRM 360™.${
            ENABLE_ISO_9001_HORMIGON ? ' Operación bajo Sistema de Gestión de Calidad ISO 9001.' : ''
        }`
    }
];

const businessUnits = [
    {
        title: 'Hormigón Elaborado y Bombeo',
        desc: 'Mezclas H-8 a H-47, RDC y especiales bajo Reglamento CIRSOC 200 vigente e IRAM 1666, con ensayos en DAROM LAB y flota propia de 11 bombas.',
        link: '/services/hormigon/'
    },
    {
        title: 'Materiales Gruesos y Acopio',
        desc: 'Hierro Acindar, cemento Loma Negra, Sika, Weber, ladrillos y áridos por volumen (sin terminaciones).',
        link: '/services/materiales/'
    },
    {
        title: 'Estudio y Movimiento de Suelos',
        desc: 'Geotecnia CIRSOC 401 (SPT ASTM D 1586 y clasificación Casagrande), aporte de tosca, nivelación láser y compactación mecánica controlada.',
        link: '/services/suelos/'
    },
    {
        title: 'Pisos Industriales DRM 360™',
        desc: 'Sistema 4-en-1 llave en mano con macrofibra SikaFiber®-48 y garantía escrita FullCover™.',
        link: '/services/pisos/'
    }
];

const chunkArray = (arr, size) => {
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
        chunks.push(arr.slice(i, i + size));
    }
    return chunks;
};

const groupedObrasDesktop = chunkArray(obras, 3);
const suppliersDesktop = chunkArray(suppliers, 6);
const suppliersMobile = chunkArray(suppliers, 3);

const aboutPageSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${SITE_URL}/about#aboutpage`,
    url: `${SITE_URL}/about/`,
    name: 'Sobre Darom Construcciones S.A. | Trayectoria desde 1978',
    description:
        'Más de 45 años liderando el abastecimiento integral de obra gruesa en Zona Sur GBA y La Plata: planta en PITEC Florencio Varela, oficina comercial en Downtown Greenville Hudson y laboratorio propio DAROM LAB.',
    mainEntity: {
        '@id': `${SITE_URL}/#organization`
    }
});

// --------------------------------------------------------
// 2. COMPONENTE PRINCIPAL
// --------------------------------------------------------
function About() {
    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'auto'
        });
    }, []);

    const handleAboutWhatsApp = (sourceComponent, customMessage) => {
        trackLeadConversion({
            service: 'institucional_about',
            sourceComponent
        });

        return getWhatsAppUrl(
            customMessage ||
                'Hola Darom SA, vi la sección Sobre Nosotros de su web y quiero asesoramiento para mi obra.'
        );
    };

    return (
        <div className="about-page">
            <Helmet>
                <title>Sobre Nosotros | Más de 45 Años en Obra Gruesa | Darom SA</title>
                <meta
                    name="description"
                    content="Conocé la historia e infraestructura de Darom Construcciones S.A. desde 1978: Planta Industrial en PITEC Florencio Varela, Oficina Comercial en Downtown Greenville Hudson y laboratorio propio DAROM LAB."
                />
                <meta
                    name="keywords"
                    content="Darom SA historia, Darom Construcciones SA, planta hormigón PITEC Florencio Varela, oficina Downtown Greenville Hudson, DAROM LAB, miembro CADHE, proveedor obra gruesa zona sur"
                />
                <meta property="og:title" content="Sobre Darom SA | Trayectoria desde 1978 en Zona Sur GBA" />
                <meta
                    property="og:description"
                    content="Más de 45 años y +3.000 obras abastecidas con planta propia, flota pesada y laboratorio de ensayos DAROM LAB."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={`${SITE_URL}/about/`} />
                <meta property="og:image" content={`${SITE_URL}/obra50.png`} />
                <link rel="canonical" href={`${SITE_URL}/about/`} />
                <link rel="preload" as="image" href="/obra50.png" />
                <script type="application/ld+json">{aboutPageSchema}</script>
            </Helmet>

            {/* Hero Institucional */}
            <section className="about-hero position-relative">
                <div
                    className="position-absolute w-100 h-100"
                    style={{
                        top: 0,
                        left: 0,
                        backgroundImage: "url('/portoficial1.jpg')",
                        backgroundRepeat: 'repeat',
                        opacity: 0.06,
                        zIndex: 1
                    }}
                />

                <Container className="position-relative" style={{ zIndex: 2 }}>
                    <Row className="align-items-center py-5 g-4">
                        <Col lg={6} className="py-3">
                            <div className="hero-badge mb-3">
                                <Badge bg="danger" className="fs-6 fw-bold px-3 py-2 text-uppercase">
                                    DESDE 1978 · +45 AÑOS EN ZONA SUR
                                </Badge>
                            </div>

                            <h1 className="hero-title text-white fw-bold mb-3">
                                Infraestructura Propia para tu{' '}
                                <span className="text-danger">Obra Gruesa Integral</span>
                            </h1>

                            <p className="hero-subtitle text-light opacity-90 mb-4">
                                Desde nuestra fundación en 1978 acompañamos a constructoras, arquitectos, desarrolladores y propietarios con planta propia, flota pesada y control tecnológico en cada etapa.
                            </p>

                            <div className="hero-features mb-4">
                                <ul className="list-unstyled text-white mb-0">
                                    <li className="mb-2 d-flex align-items-center">
                                        <FaCheck className="text-danger me-3 flex-shrink-0" />
                                        <span>+45 años de trayectoria y +3.000 obras abastecidas</span>
                                    </li>
                                    <li className="mb-2 d-flex align-items-center">
                                        <FaCheck className="text-danger me-3 flex-shrink-0" />
                                        <span>Planta en PITEC Florencio Varela y Oficina en Hudson</span>
                                    </li>
                                    <li className="mb-2 d-flex align-items-center">
                                        <FaCheck className="text-danger me-3 flex-shrink-0" />
                                        <span>Laboratorio propio DAROM LAB y miembro activo CADHE</span>
                                    </li>
                                    <li className="d-flex align-items-center">
                                        <FaCheck className="text-danger me-3 flex-shrink-0" />
                                        <span>
                                            {CONTACT_INFO.googleRating}★ en Google Maps ({CONTACT_INFO.googleReviewsLabel})
                                        </span>
                                    </li>
                                </ul>
                            </div>

                            <div className="d-flex flex-wrap align-items-center gap-3">
                                <Button
                                    as="a"
                                    href={getWhatsAppUrl(
                                        'Hola Darom SA, vi la sección Sobre Nosotros y quiero contactarme con el equipo comercial.'
                                    )}
                                    onClick={() => handleAboutWhatsApp('about_hero_cta')}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    variant="danger"
                                    size="lg"
                                    className="px-4 py-3 fw-bold shadow"
                                >
                                    <FaWhatsapp className="me-2" size={20} /> Hablar con Nuestro Equipo
                                </Button>

                                <a
                                    href={CONTACT_INFO.googleReviewUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="d-inline-flex align-items-center text-decoration-none py-2 px-3 bg-white rounded-pill shadow-sm"
                                >
                                    <FaGoogle className="text-danger me-2" size={18} />
                                    <span className="fw-bold text-dark me-1">{CONTACT_INFO.googleRating}</span>
                                    <FaStar className="text-warning me-2" size={16} />
                                    <span className="small fw-semibold text-muted">
                                        {CONTACT_INFO.googleReviewsLabel}
                                    </span>
                                </a>
                            </div>
                        </Col>

                        <Col lg={6} className="d-none d-lg-block">
                            <div className="hero-image-container position-relative">
                                <img
                                    src="/obra50.png"
                                    alt="Obra industrial y estructural abastecida por Darom Construcciones S.A."
                                    className="hero-image img-fluid rounded-4 shadow-lg"
                                    loading="eager"
                                    decoding="async"
                                />
                                <div className="experience-badge bg-danger text-white p-3 rounded-4 shadow position-absolute bottom-0 start-0">
                                    <div className="fs-2 fw-bold lh-1">45+</div>
                                    <div className="small text-uppercase fw-semibold">Años</div>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Infraestructura Real: Doble Sede + DAROM LAB */}
            <section className="py-5 bg-white border-bottom">
                <Container>
                    <div className="text-center mb-5">
                        <Badge bg="danger" className="mb-2 px-3 py-2">
                            RESPALDO OPERATIVO VERIFICABLE
                        </Badge>
                        <h2 className="section-title fw-bold mb-2">
                            Doble Sede y <span className="text-danger">Control Tecnológico Propio</span>
                        </h2>
                        <p className="text-muted mx-auto mb-0" style={{ maxWidth: '780px' }}>
                            Combinamos cercanía comercial en el polo de desarrollos de Hudson con potencia industrial directa en el Parque Industrial de Florencio Varela.
                        </p>
                    </div>

                    <Row className="g-4">
                        <Col lg={4}>
                            <Card className="h-100 border shadow-sm rounded-4 p-4">
                                <div className="d-flex align-items-center mb-3">
                                    <div className="bg-danger text-white p-3 rounded-circle me-3 flex-shrink-0">
                                        <FaBuilding size={20} />
                                    </div>
                                    <div>
                                        <span className="small text-danger fw-bold text-uppercase">Sede Comercial</span>
                                        <h3 className="h5 fw-bold mb-0 text-dark">Oficina Hudson</h3>
                                    </div>
                                </div>
                                <p className="small text-muted mb-3">
                                    <FaMapMarkerAlt className="text-danger me-1" />
                                    <strong>{SEDES.oficinaComercial.edificio}</strong>, {SEDES.oficinaComercial.calle}, {SEDES.oficinaComercial.codigoPostal} {SEDES.oficinaComercial.localidad}.
                                </p>
                                <p className="small text-muted mb-0 mt-auto">
                                    Atención a arquitectos, constructoras, obras particulares y gestión de acopios ({CONTACT_INFO.horarioComercial}).
                                </p>
                            </Card>
                        </Col>

                        <Col lg={4}>
                            <Card className="h-100 border shadow-sm rounded-4 p-4">
                                <div className="d-flex align-items-center mb-3">
                                    <div className="bg-danger text-white p-3 rounded-circle me-3 flex-shrink-0">
                                        <FaIndustry size={20} />
                                    </div>
                                    <div>
                                        <span className="small text-danger fw-bold text-uppercase">Sede Industrial</span>
                                        <h3 className="h5 fw-bold mb-0 text-dark">Planta PITEC Varela</h3>
                                    </div>
                                </div>
                                <p className="small text-muted mb-3">
                                    <FaMapMarkerAlt className="text-danger me-1" />
                                    <strong>{SEDES.plantaIndustrial.predio}</strong>, Buenos Aires.
                                </p>
                                <p className="small text-muted mb-0 mt-auto">
                                    Planta dosificadora automatizada de hormigón elaborado, centro de acopio de materiales gruesos y base de flota propia con GPS.
                                </p>
                            </Card>
                        </Col>

                        <Col lg={4}>
                            <Card className="h-100 border border-danger border-opacity-50 shadow-sm rounded-4 p-4 bg-dark text-white">
                                <div className="d-flex align-items-center mb-3">
                                    <div className="bg-danger text-white p-3 rounded-circle me-3 flex-shrink-0">
                                        <FaVials size={20} />
                                    </div>
                                    <div>
                                        <span className="small text-danger fw-bold text-uppercase">Departamento de Calidad</span>
                                        <h3 className="h5 fw-bold mb-0 text-white">{DAROM_LAB_INFO.nombre}</h3>
                                    </div>
                                </div>
                                <p className="small text-light opacity-90 mb-3">
                                    Muestreo en planta y obra bajo normas <strong>IRAM 1524 / 1546</strong> y <strong>Reglamento CIRSOC 200 vigente</strong>, con rotura de probetas a 7 y 28 días en prensa calibrada <strong>UTEST UTC-4712</strong>.
                                </p>
                                <p className="small text-light opacity-75 mb-0 mt-auto">
                                    Miembro activo de <strong>CADHE</strong> y aliado estratégico de <strong>Loma Negra</strong>, <strong>Sika</strong> y <strong>Red Acindar</strong>.
                                </p>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Prueba Social - Empresas y Marcas */}
            <section className="py-5 bg-light border-bottom">
                <Container>
                    <h2 className="text-center fw-bold mb-2">
                        MARCAS LÍDERES Y CONSTRUCTORAS QUE <span className="text-danger">CONFÍAN EN NOSOTROS</span>
                    </h2>
                    <p className="text-center text-muted small mb-4">
                        Abastecemos obras con fabricantes de primera línea y acompañamos a empresas constructoras, viales y desarrolladoras en toda la región.
                    </p>

                    <div className="suppliers-carousel-container">
                        <div className="d-none d-md-block">
                            <Carousel indicators={false} interval={3000} pause="hover" touch={true} variant="dark">
                                {suppliersDesktop.map((group, slideIndex) => (
                                    <Carousel.Item key={`desktop-${slideIndex}`}>
                                        <Row className="justify-content-center g-4">
                                            {group.map((supplier, idx) => (
                                                <Col key={`desktop-${slideIndex}-${idx}`} md={2} className="text-center">
                                                    <div className="supplier-card">
                                                        <img
                                                            src={supplier.src}
                                                            alt={supplier.alt}
                                                            className="supplier-logo img-fluid"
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

                        <div className="d-block d-md-none">
                            <Carousel indicators={false} interval={3000} pause="hover" touch={true} variant="dark">
                                {suppliersMobile.map((group, slideIndex) => (
                                    <Carousel.Item key={`mobile-${slideIndex}`}>
                                        <Row className="justify-content-center g-3">
                                            {group.map((supplier, idx) => (
                                                <Col key={`mobile-${slideIndex}-${idx}`} xs={4} className="text-center">
                                                    <div className="supplier-card">
                                                        <img
                                                            src={supplier.src}
                                                            alt={supplier.alt}
                                                            className="supplier-logo img-fluid"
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
                    </div>
                </Container>
            </section>

            {/* Historia */}
            <section className="about-section py-5 bg-white">
                <Container>
                    <Row className="justify-content-center">
                        <Col lg={10}>
                            <h2 className="section-title text-center fw-bold mb-5">
                                Nuestra <span className="text-danger">Historia</span>
                            </h2>
                            <div className="timeline">
                                {timelineMilestones.map((item, idx) => (
                                    <div className="timeline-item" key={idx}>
                                        <div className="timeline-year">{item.year}</div>
                                        <div className="timeline-content">
                                            <h3 className="h5 fw-bold text-dark">{item.title}</h3>
                                            <p className="text-muted small mb-0">{item.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Valores */}
            <section className="values-section py-5 bg-light border-top">
                <Container>
                    <h2 className="section-title text-center fw-bold mb-5">
                        Nuestros <span className="text-danger">Pilares</span>
                    </h2>
                    <Row className="g-4">
                        {valores.map((valor, index) => (
                            <Col md={4} key={index}>
                                <Card className="value-card h-100 border shadow-sm">
                                    <div className="value-icon text-danger">{valor.icon}</div>
                                    <Card.Body>
                                        <Card.Title as="h3" className="h5 fw-bold text-dark">
                                            {valor.title}
                                        </Card.Title>
                                        <Card.Text className="small text-muted mb-0">
                                            {valor.description}
                                        </Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>

            {/* Unidades de Negocio (Interlinking Interno SEO/GEO) */}
            <section className="py-5 bg-dark text-white">
                <Container>
                    <div className="text-center mb-5">
                        <Badge bg="danger" className="mb-2 px-3 py-2">
                            SOLUCIONES EN OBRA GRUESA
                        </Badge>
                        <h2 className="fw-bold text-white mb-2">
                            Nuestras 4 Unidades de <span className="text-danger">Negocio Integradas</span>
                        </h2>
                        <p className="text-light opacity-75 mx-auto mb-0" style={{ maxWidth: '720px' }}>
                            Resolvemos desde el terreno hasta la estructura resistente (no comercializamos terminaciones como grifería, sanitarios, pintura o electricidad).
                        </p>
                    </div>
                    <Row className="g-4">
                        {businessUnits.map((unit, idx) => (
                            <Col lg={3} md={6} key={idx}>
                                <div className="bg-white bg-opacity-10 p-4 rounded-4 border border-white border-opacity-10 h-100 d-flex flex-column">
                                    <h3 className="h5 fw-bold text-white mb-2">{unit.title}</h3>
                                    <p className="small text-light opacity-75 flex-grow-1 mb-3">
                                        {unit.desc}
                                    </p>
                                    <Button
                                        as={Link}
                                        to={unit.link}
                                        variant="outline-light"
                                        size="sm"
                                        className="fw-bold mt-auto align-self-start"
                                    >
                                        Ver detalles <FaArrowRight className="ms-1" size={11} />
                                    </Button>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>

            {/* Proyectos Destacados */}
            <section className="projects-section py-5 bg-white">
                <Container>
                    <h2 className="section-title text-center fw-bold mb-5">
                        Proyectos <span className="text-danger">Destacados</span>
                    </h2>

                    {/* Desktop: 3 por slide */}
                    <div className="d-none d-md-block">
                        <Carousel fade indicators={false} variant="dark" className="projects-carousel">
                            {groupedObrasDesktop.map((group, index) => (
                                <Carousel.Item key={`desk-obra-${index}`}>
                                    <Row className="g-4 justify-content-center px-4">
                                        {group.map((obra, idx) => (
                                            <Col md={4} key={idx}>
                                                <div className="project-card">
                                                    <img
                                                        className="project-image"
                                                        src={obra.src}
                                                        alt={`${obra.title} - Obra abastecida por Darom SA`}
                                                        loading="lazy"
                                                        decoding="async"
                                                    />
                                                    <div className="project-overlay">
                                                        <h3>{obra.title}</h3>
                                                        <p>{obra.description}</p>
                                                    </div>
                                                </div>
                                            </Col>
                                        ))}
                                    </Row>
                                </Carousel.Item>
                            ))}
                        </Carousel>
                    </div>

                    {/* Mobile: 1 por slide */}
                    <div className="d-block d-md-none">
                        <Carousel indicators={true} variant="dark" className="projects-carousel pb-4">
                            {obras.map((obra, idx) => (
                                <Carousel.Item key={`mob-obra-${idx}`}>
                                    <div className="project-card mx-2">
                                        <img
                                            className="project-image"
                                            src={obra.src}
                                            alt={`${obra.title} - Obra abastecida por Darom SA`}
                                            loading="lazy"
                                            decoding="async"
                                        />
                                        <div className="project-overlay">
                                            <h3>{obra.title}</h3>
                                            <p>{obra.description}</p>
                                        </div>
                                    </div>
                                </Carousel.Item>
                            ))}
                        </Carousel>
                    </div>

                    <div className="whatsapp-button-container mt-5 text-center">
                        <Button
                            as="a"
                            href={getWhatsAppUrl(
                                'Hola Darom SA, quiero consultar presupuesto para un proyecto de obra gruesa.'
                            )}
                            onClick={() => handleAboutWhatsApp('about_projects_cta')}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="danger"
                            size="lg"
                            className="whatsapp-button px-4 py-3 fw-bold"
                        >
                            <FaWhatsapp className="me-2" size={22} />
                            Consultar por tu Proyecto
                        </Button>
                    </div>
                </Container>
            </section>

            {/* Equipo */}
            <section className="team-section py-5 bg-light border-top">
                <Container>
                    <Row className="align-items-center g-4">
                        <Col lg={6} className="d-none d-lg-block">
                            <img
                                src="/portadanuestroequipo.jpg"
                                alt="Equipo técnico y operativo de Darom Construcciones S.A."
                                className="team-image img-fluid rounded-4 shadow"
                                loading="lazy"
                                decoding="async"
                            />
                        </Col>

                        <Col xs={12} lg={6}>
                            <Badge bg="danger" className="mb-2 px-3 py-2">
                                CAPITAL HUMANO ESPECIALIZADO
                            </Badge>
                            <h2 className="section-title fw-bold mb-3">Nuestro Equipo</h2>
                            <p className="team-description text-muted">
                                Contamos con más de 60 especialistas en ingeniería civil, control tecnológico de laboratorio, operación de maquinaria pesada, bombeo y coordinación logística en Zona Sur GBA y Gran La Plata.
                            </p>

                            <div className="stats-container">
                                <div className="stat-item">
                                    <div className="stat-number">45+</div>
                                    <div className="stat-label">Años desde 1978</div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-number">60+</div>
                                    <div className="stat-label">Especialistas</div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-number">3000+</div>
                                    <div className="stat-label">Obras abastecidas</div>
                                </div>
                            </div>

                            <div className="whatsapp-button-container mt-4 d-flex flex-wrap gap-3">
                                <Button
                                    as="a"
                                    href={getWhatsAppUrl(
                                        'Hola Darom SA, quiero comunicarme con el equipo técnico-comercial.'
                                    )}
                                    onClick={() => handleAboutWhatsApp('about_team_cta')}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    variant="danger"
                                    size="lg"
                                    className="whatsapp-button px-4 py-3 fw-bold"
                                >
                                    <FaWhatsapp className="me-2" size={22} />
                                    Contactar por WhatsApp
                                </Button>
                                <Button
                                    as={Link}
                                    to="/contact/"
                                    variant="outline-dark"
                                    size="lg"
                                    className="px-4 py-3 fw-bold"
                                >
                                    Ver Sedes y Mapas
                                </Button>
                            </div>
                        </Col>

                        <Col xs={12} className="d-lg-none mt-4">
                            <img
                                src="/portadanuestroequipo.jpg"
                                alt="Equipo técnico y operativo de Darom Construcciones S.A."
                                className="mobile-team-image img-fluid rounded-4 shadow"
                                loading="lazy"
                                decoding="async"
                            />
                        </Col>
                    </Row>
                </Container>
            </section>
        </div>
    );
}

export default About;