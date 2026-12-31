import React, { useEffect, useContext, useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube, FaWhatsapp, FaShoppingCart, FaArrowUp } from 'react-icons/fa';
import { CartProvider, CartContext } from './contexts/CartContext';
import {
    captureAttributionParams,
    getMasterOrganizationSchema,
    getWhatsAppUrl,
    trackLeadConversion
} from './config/daromConfig';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Cart from './components/Cart';
import Hormigon from './components/Hormigon';
import Materiales from './components/Materiales';
import Suelos from './components/Suelos';
import Pisos from './components/Pisos';
import Footer from './components/Footer';
import './App.css';

const ROUTE_WHATSAPP_MESSAGES = {
    '/services/hormigon': 'Hola Darom SA, vi su web y quiero cotizar Hormigón Elaborado / Bombeo para mi obra.',
    '/services/materiales': 'Hola Darom SA, quisiera cotizar abastecimiento de materiales gruesos / acopio para obra.',
    '/services/suelos': 'Hola Darom SA, necesito asesoramiento y cotización para Estudio y Movimiento de Suelos.',
    '/services/pisos': 'Hola Darom SA, estoy interesado en sus soluciones de Pisos Industriales DRM 360™.',
    default: 'Hola Darom SA, vi su página web y quisiera solicitar asesoramiento y presupuesto para mi obra.'
};

function App() {
    const [expanded, setExpanded] = useState(false);
    const location = useLocation();

    useEffect(() => {
        setExpanded(false);
        captureAttributionParams(location.search, location.pathname);
    }, [location.pathname, location.search]);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const masterSchema = useMemo(() => JSON.stringify(getMasterOrganizationSchema()), []);

    const cleanPathname = location.pathname.replace(/\/+$/, '') || '/';
    const floatingWhatsappMessage =
        ROUTE_WHATSAPP_MESSAGES[cleanPathname] || ROUTE_WHATSAPP_MESSAGES.default;

    const handleFloatingWhatsAppClick = () => {
        trackLeadConversion({
            service: cleanPathname.replace('/services/', '').replace(/^\//, '') || 'home',
            sourceComponent: 'whatsapp_floating_button'
        });
    };

    return (
        <CartProvider>
            <Helmet>
                <script type="application/ld+json">{masterSchema}</script>
            </Helmet>

            <div className="app-container">
                <Navbar bg="black" expand="lg" className="navbar-custom" expanded={expanded}>
                    <Container fluid>
                        <Navbar.Brand as={Link} to="/" className="me-0 me-lg-3">
                            <img
                                src="/ultimologodarom.png"
                                alt="Darom SA - Proveedor integral de obra gruesa en Zona Sur"
                                className="navbar-logo"
                                width="180"
                                height="60"
                                decoding="async"
                            />
                        </Navbar.Brand>

                        <Navbar.Toggle
                            aria-controls="main-navbar"
                            onClick={() => setExpanded(!expanded)}
                            className="custom-toggler"
                            aria-label="Abrir menú de navegación"
                        >
                            <span className="navbar-toggler-icon"></span>
                        </Navbar.Toggle>

                        <Navbar.Collapse id="main-navbar">
                            <Nav className="mx-auto flex-wrap justify-content-center">
                                <Nav.Link as={Link} to="/services/hormigon/" onClick={() => setExpanded(false)} className="nav-item-custom">Hormigón Elaborado</Nav.Link>
                                <Nav.Link as={Link} to="/services/materiales/" onClick={() => setExpanded(false)} className="nav-item-custom">Materiales</Nav.Link>
                                <Nav.Link as={Link} to="/services/suelos/" onClick={() => setExpanded(false)} className="nav-item-custom">Estudio y Movimiento de Suelos</Nav.Link>
                                <Nav.Link as={Link} to="/services/pisos/" onClick={() => setExpanded(false)} className="nav-item-custom">Pisos Industriales</Nav.Link>
                                <Nav.Link as={Link} to="/about/" onClick={() => setExpanded(false)} className="nav-item-custom">La Empresa</Nav.Link>
                                <Nav.Link as={Link} to="/contact/" onClick={() => setExpanded(false)} className="nav-item-custom">Contacto</Nav.Link>
                            </Nav>
                            <div className="navbar-extra d-flex align-items-center">
                                <div className="social-links d-flex">
                                    <Nav.Link href="https://www.facebook.com/DAROMSRL" target="_blank" rel="noopener noreferrer nofollow" className="social-link" aria-label="Facebook">
                                        <FaFacebook className="social-icon" />
                                    </Nav.Link>
                                    <Nav.Link href="https://www.instagram.com/daromsa/" target="_blank" rel="noopener noreferrer nofollow" className="social-link" aria-label="Instagram">
                                        <FaInstagram className="social-icon" />
                                    </Nav.Link>
                                    <Nav.Link href="https://www.linkedin.com/company/daromconstruccionessa" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                                      <FaLinkedin className="social-icon" />
                                  </Nav.Link>
                                    <Nav.Link href="https://www.youtube.com/watch?v=--7y8f63ZPk" target="_blank" rel="noopener noreferrer nofollow" className="social-link" aria-label="YouTube">
                                        <FaYoutube className="social-icon" />
                                    </Nav.Link>
                                </div>
                                <CartSummary />
                            </div>
                        </Navbar.Collapse>
                    </Container>
                </Navbar>

                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/services/materiales" element={<Materiales />} />
                        <Route path="/services/hormigon" element={<Hormigon />} />
                        <Route path="/services/suelos" element={<Suelos />} />
                        <Route path="/services/pisos" element={<Pisos />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/cart" element={<Cart />} />
                    </Routes>
                </main>

                <a
                    href={getWhatsAppUrl(floatingWhatsappMessage)}
                    onClick={handleFloatingWhatsAppClick}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="whatsapp-float"
                    aria-label="Contactar por WhatsApp Comercial +54 221 573-9000"
                >
                    <FaWhatsapp className="whatsapp-icon" />
                </a>

                <button
                    className="scroll-to-top"
                    onClick={scrollToTop}
                    aria-label="Volver arriba"
                >
                    <FaArrowUp />
                </button>

                <Footer />
            </div>
        </CartProvider>
    );
}

function CartSummary() {
    const { cart } = useContext(CartContext);
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

    return (
        <NavDropdown
            title={
                <>
                    <FaShoppingCart aria-hidden="true" />
                    {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
                    <span className="visually-hidden">Lista de cotización</span>
                </>
            }
            id="cart-dropdown"
            className="cart-dropdown"
            aria-label="Lista de cotización"
        >
            <NavDropdown.Item as={Link} to="/cart">Ver Lista de Cotización</NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item disabled>Ítems a cotizar: {totalItems}</NavDropdown.Item>
        </NavDropdown>
    );
}

export default App;