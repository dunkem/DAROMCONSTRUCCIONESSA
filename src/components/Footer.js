import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import {
    FaMapMarkerAlt,
    FaClock,
    FaArrowRight,
    FaWhatsapp,
    FaPhoneAlt,
    FaEnvelope
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import {
    CONTACT_INFO,
    SEDES,
    getWhatsAppUrl,
    trackLeadConversion
} from '../config/daromConfig';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const handleFooterWhatsAppClick = () => {
        trackLeadConversion({
            service: 'general',
            sourceComponent: 'footer_whatsapp_link'
        });
    };

    return (
        <footer className="footer-section">
            <Container>
                <Row className="g-4">
                    {/* Columna 1: Sedes y Canales Oficiales (NAP sincronizado con Google Maps) */}
                    <Col lg={4} md={6}>
                        <h5 className="footer-heading">Sedes y Contacto</h5>
                        <ul className="footer-contact-list">
                            <li>
                                <FaWhatsapp className="footer-icon text-danger" />
                                <span>
                                    <strong>WhatsApp Comercial: </strong>
                                    <a
                                        href={getWhatsAppUrl('Hola Darom SA, me comunico desde su sitio web para solicitar asesoramiento comercial.')}
                                        onClick={handleFooterWhatsAppClick}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-reset text-decoration-none fw-bold"
                                    >
                                        {CONTACT_INFO.whatsappDisplay}
                                    </a>
                                </span>
                            </li>
                            <li>
                                <FaMapMarkerAlt className="footer-icon" />
                                <span>
                                    <strong>Oficina Comercial:</strong> {SEDES.oficinaComercial.edificio}, {SEDES.oficinaComercial.calle}, {SEDES.oficinaComercial.codigoPostal} {SEDES.oficinaComercial.localidad}
                                </span>
                            </li>
                            <li>
                                <FaMapMarkerAlt className="footer-icon" />
                                <span>
                                    <strong>Planta Industrial:</strong> {SEDES.plantaIndustrial.predio}, Buenos Aires
                                </span>
                            </li>
                            <li>
                                <FaClock className="footer-icon" />
                                <span>{CONTACT_INFO.horarioComercial}</span>
                            </li>
                            {CONTACT_INFO.tollFreeDisplay && (
                                <li>
                                    <FaPhoneAlt className="footer-icon opacity-75" />
                                    <span className="small opacity-75">
                                        Línea Institucional:{' '}
                                        <a
                                            href={`tel:${CONTACT_INFO.tollFreeDisplay.replace(/[^0-9+]/g, '')}`}
                                            className="text-reset text-decoration-none"
                                        >
                                            {CONTACT_INFO.tollFreeDisplay}
                                        </a>
                                    </span>
                                </li>
                            )}
                            <li>
                                <FaEnvelope className="footer-icon opacity-75" />
                                <span className="small opacity-75">
                                    <a
                                        href={`mailto:${CONTACT_INFO.emailVentas}`}
                                        className="text-reset text-decoration-none"
                                    >
                                        {CONTACT_INFO.emailVentas}
                                    </a>
                                </span>
                            </li>
                        </ul>
                    </Col>

                    {/* Columna 2: Unidades de Negocio (Interlinking SEO/GEO) */}
                    <Col lg={3} md={6}>
                        <h5 className="footer-heading">Soluciones en Obra</h5>
                        <ul className="footer-nav-list">
                            <li>
                                <Link to="/services/hormigon/" className="footer-nav-link">
                                    <FaArrowRight className="nav-icon" />
                                    Hormigón Elaborado y Bombeo
                                </Link>
                            </li>
                            <li>
                                <Link to="/services/materiales/" className="footer-nav-link">
                                    <FaArrowRight className="nav-icon" />
                                    Materiales Gruesos y Acopio
                                </Link>
                            </li>
                            <li>
                                <Link to="/services/suelos/" className="footer-nav-link">
                                    <FaArrowRight className="nav-icon" />
                                    Estudio y Movimiento de Suelos
                                </Link>
                            </li>
                            <li>
                                <Link to="/services/pisos/" className="footer-nav-link">
                                    <FaArrowRight className="nav-icon" />
                                    Pisos Industriales DRM 360™
                                </Link>
                            </li>
                        </ul>
                    </Col>

                    {/* Columna 3: Institucional */}
                    <Col lg={2} md={6}>
                        <h5 className="footer-heading">Empresa</h5>
                        <ul className="footer-nav-list">
                            <li>
                                <Link to="/" className="footer-nav-link">
                                    <FaArrowRight className="nav-icon" />
                                    Inicio
                                </Link>
                            </li>
                            <li>
                                <Link to="/about/" className="footer-nav-link">
                                    <FaArrowRight className="nav-icon" />
                                    Sobre Nosotros
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact/" className="footer-nav-link">
                                    <FaArrowRight className="nav-icon" />
                                    Contáctanos
                                </Link>
                            </li>
                        </ul>
                    </Col>

                    {/* Columna 4: Identidad y Derechos */}
                    <Col lg={3} md={6} className="footer-rights">
                        <img
                            src="/logodarom.png"
                            alt="Darom Construcciones S.A. - Obra gruesa integral en Zona Sur"
                            className="footer-logo mb-3"
                            loading="lazy"
                            decoding="async"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = '/ultimologodarom.png';
                            }}
                        />
                        <p className="small opacity-75 mb-2">
                            Proveedor integral de obra gruesa desde 1978 en Zona Sur GBA y Gran La Plata.
                        </p>
                        <p className="copyright">
                            &copy; {currentYear} Darom Construcciones S.A.<br />
                            Todos los derechos reservados.
                        </p>
                        <p className="design-credit">
                            Diseñado por{' '}
                            <a
                                href="https://dtecno.com.ar/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="dtecno-link"
                            >
                                <strong>DTECNO</strong>
                            </a>
                        </p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;