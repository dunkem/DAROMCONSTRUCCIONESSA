import React, { useState, useEffect } from 'react';
import { Container, Form, Button, Alert, Row, Col, Spinner } from 'react-bootstrap';
import {
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaWhatsapp,
    FaClock
} from 'react-icons/fa';
import { Helmet } from 'react-helmet';
import {
    CONTACT_INFO,
    SEDES,
    SITE_URL,
    getAttributionParams,
    getWhatsAppUrl,
    trackLeadConversion
} from '../config/daromConfig';
import './Contact.css';

// --------------------------------------------------------
// 1. SUB-COMPONENTES PUROS
// --------------------------------------------------------
const LocationMap = ({ title, address, mapSrc }) => (
    <div className="location-card">
        <div className="location-header">
            <FaMapMarkerAlt className="location-icon" />
            <h5>{title}</h5>
        </div>
        <p className="location-address">{address}</p>
        <div className="map-wrapper">
            <iframe
                title={`Ubicación ${title}`}
                src={mapSrc}
                className="location-map"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                aria-label={`Mapa de ${title}`}
            />
        </div>
    </div>
);

const contactPageSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${SITE_URL}/contact#contactpage`,
    url: `${SITE_URL}/contact/`,
    name: 'Contacto y Presupuestos de Obra | Darom SA',
    description:
        'Solicitá cotización de hormigón elaborado, bombeo, materiales gruesos por volumen, estudio y movimiento de suelos o pisos industriales en Zona Sur GBA y La Plata.',
    mainEntity: {
        '@id': `${SITE_URL}/#organization`
    },
    about: [
        {
            '@type': 'Place',
            name: SEDES.oficinaComercial.nombre,
            address: {
                '@type': 'PostalAddress',
                streetAddress: `${SEDES.oficinaComercial.edificio}, ${SEDES.oficinaComercial.calle}`,
                addressLocality: SEDES.oficinaComercial.localidad,
                addressRegion: SEDES.oficinaComercial.provincia,
                postalCode: SEDES.oficinaComercial.codigoPostal,
                addressCountry: SEDES.oficinaComercial.pais
            },
            geo: {
                '@type': 'GeoCoordinates',
                latitude: -34.8025856,
                longitude: -58.1568298
            }
        },
        {
            '@type': 'Place',
            name: SEDES.plantaIndustrial.nombre,
            address: {
                '@type': 'PostalAddress',
                streetAddress: SEDES.plantaIndustrial.predio,
                addressLocality: SEDES.plantaIndustrial.localidad,
                addressRegion: SEDES.plantaIndustrial.provincia,
                postalCode: SEDES.plantaIndustrial.codigoPostal,
                addressCountry: SEDES.plantaIndustrial.pais
            },
            geo: {
                '@type': 'GeoCoordinates',
                latitude: -34.8479364,
                longitude: -58.1930728
            }
        }
    ]
});

// --------------------------------------------------------
// 2. COMPONENTE PRINCIPAL
// --------------------------------------------------------
function Contact() {
    const [validated, setValidated] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'auto'
        });
    }, []);

    const handleDirectWhatsAppClick = () => {
        trackLeadConversion({
            service: 'contacto_directo',
            sourceComponent: 'contact_page_whatsapp_cta'
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        setValidated(true);

        if (form.checkValidity() === false) {
            event.stopPropagation();
            return;
        }

        setIsSubmitting(true);
        setError('');

        try {
            const formData = new FormData(form);
            const selectedProjectType = formData.get('project_type') || 'consulta_general';

            // Inyectamos atribución de campañas guardada en sessionStorage (gclid, fbclid, UTMs)
            const attribution = getAttributionParams();
            const trackedKeys = [
                'gclid',
                'fbclid',
                'utm_source',
                'utm_medium',
                'utm_campaign',
                'utm_term',
                'utm_content',
                'landing_page'
            ];

            trackedKeys.forEach((key) => {
                if (attribution[key]) {
                    formData.set(key, attribution[key]);
                }
            });

            const urlEncodedData = new URLSearchParams(formData).toString();

            const response = await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: urlEncodedData
            });

            if (response.ok) {
                setSubmitted(true);
                form.reset();
                setValidated(false);

                const isCommercialProject = selectedProjectType !== 'proveedores_administracion';

                // Evento compatible con tu configuración previa de GTM
                window.dataLayer = window.dataLayer || [];
                window.dataLayer.push({
                    event: 'form_submission',
                    form_type: 'contact',
                    project_type: selectedProjectType,
                    high_value_lead: isCommercialProject,
                    status: 'success'
                });

                // Dispara generate_lead_volumen solo para consultas comerciales de obra (protege el píxel frente a proveedores)
                if (isCommercialProject) {
                    trackLeadConversion({
                        service: selectedProjectType,
                        sourceComponent: 'contact_form_netlify',
                        projectType:
                            selectedProjectType === 'obra_integral'
                                ? 'casa_desde_cero'
                                : selectedProjectType,
                        isIntegralProject: true
                    });
                }
            } else {
                throw new Error('Error en el servidor');
            }
        } catch (err) {
            setError(
                'No pudimos procesar el formulario en este momento. Podés escribirnos directamente a nuestro WhatsApp Comercial +54 221 573-9000.'
            );
            setSubmitted(false);

            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({
                event: 'form_error',
                form_type: 'contact',
                status: 'error'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const officeFullAddress = `${SEDES.oficinaComercial.edificio}, ${SEDES.oficinaComercial.calle}, ${SEDES.oficinaComercial.codigoPostal} ${SEDES.oficinaComercial.localidad}`;
    const plantFullAddress = `${SEDES.plantaIndustrial.predio}, Buenos Aires`;

    return (
        <section id="contacto" className="contact-section">
            <Helmet>
                <title>Contacto y Presupuestos | Oficina Hudson y Planta PITEC Varela | Darom SA</title>
                <meta
                    name="description"
                    content="Solicitá presupuesto de hormigón elaborado, bombeo, materiales gruesos por volumen, estudio de suelos o pisos industriales. WhatsApp Comercial +54 221 573-9000. Sedes en Downtown Greenville Hudson y PITEC Florencio Varela."
                />
                <link rel="canonical" href={`${SITE_URL}/contact/`} />
                <script type="application/ld+json">{contactPageSchema}</script>
            </Helmet>

            <Container>
                <h1 className="section-title">CONTACTO Y PRESUPUESTOS</h1>
                <p className="section-subtitle">
                 Asesoramiento técnico y comercial por volumen para viviendas desde cero, obras particulares, edificios e industrias en Zona Sur GBA y La Plata
                </p>

                <Row className="contact-content">
                    {/* Columna Izquierda: Formulario calificado con atribución */}
                    <Col lg={6} className="contact-form-col">
                        <Form
                            name="contact"
                            method="POST"
                            data-netlify="true"
                            netlify-honeypot="bot-field"
                            noValidate
                            validated={validated}
                            onSubmit={handleSubmit}
                        >
                            <input type="hidden" name="form-name" value="contact" />
                            <p className="d-none">
                                <label>
                                    No completar si sos humano: <input name="bot-field" />
                                </label>
                            </p>

                            {/* Campos ocultos de atribución para Google Ads / Meta */}
                            <input type="hidden" name="gclid" value="" />
                            <input type="hidden" name="fbclid" value="" />
                            <input type="hidden" name="utm_source" value="" />
                            <input type="hidden" name="utm_medium" value="" />
                            <input type="hidden" name="utm_campaign" value="" />
                            <input type="hidden" name="utm_term" value="" />
                            <input type="hidden" name="utm_content" value="" />
                            <input type="hidden" name="landing_page" value="" />

                            <Row>
                                <Col md={6}>
                                    <Form.Group controlId="formName" className="mb-3">
                                        <Form.Label>Nombre / Empresa *</Form.Label>
                                        <Form.Control
                                            required
                                            type="text"
                                            name="name"
                                            placeholder="Nombre o constructora"
                                            disabled={isSubmitting}
                                        />
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group controlId="formPhone" className="mb-3">
                                        <Form.Label>Teléfono / WhatsApp *</Form.Label>
                                        <Form.Control
                                            required
                                            type="tel"
                                            name="phone"
                                            placeholder="Ej: 11 / 221 555-5555"
                                            disabled={isSubmitting}
                                        />
                                    </Form.Group>
                                </Col>
                            </Row>

                            <Row>
                                <Col md={6}>
                                    <Form.Group controlId="formEmail" className="mb-3">
                                        <Form.Label>Correo electrónico *</Form.Label>
                                        <Form.Control
                                            required
                                            type="email"
                                            name="email"
                                            placeholder="ejemplo@empresa.com"
                                            disabled={isSubmitting}
                                        />
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group controlId="formLocality" className="mb-3">
                                        <Form.Label>Localidad / Barrio de la obra</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="locality"
                                            placeholder="Ej: Hudson, Quilmes, La Plata..."
                                            disabled={isSubmitting}
                                        />
                                    </Form.Group>
                                </Col>
                            </Row>

                            <Form.Group controlId="formProjectType" className="mb-3">
                                <Form.Label>¿Qué solución necesitás cotizar? *</Form.Label>
                                <Form.Select
                                    required
                                    name="project_type"
                                    defaultValue="obra_integral"
                                    disabled={isSubmitting}
                                >
                                    <option value="obra_integral">
                                        Obra Gruesa Integral (Suelo + Hormigón + Materiales)
                                    </option>
                                    <option value="hormigon_bombeo">
                                        Hormigón Elaborado y Servicio de Bombeo
                                    </option>
                                    <option value="materiales_volumen">
                                        Materiales Gruesos por Volumen / Acopio
                                    </option>
                                    <option value="estudio_movimiento_suelos">
                                        Estudio Geotécnico y Movimiento de Suelos
                                    </option>
                                    <option value="pisos_industriales">
                                        Pisos Industriales DRM 360™
                                    </option>
                                    <option value="proveedores_administracion">
                                        Proveedores / Administración / Otra consulta
                                    </option>
                                </Form.Select>
                            </Form.Group>

                            <Form.Group controlId="formMessage" className="mb-4">
                                <Form.Label>Detalle del proyecto o pedido *</Form.Label>
                                <Form.Control
                                    required
                                    as="textarea"
                                    rows={4}
                                    name="message"
                                    placeholder="Indicá m³ estimados, resistencia, etapa de obra o listado de materiales gruesos a cotizar..."
                                    disabled={isSubmitting}
                                />
                            </Form.Group>

                            <Button
                                variant="danger"
                                type="submit"
                                className="submit-btn fw-bold w-100 py-3"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <Spinner
                                            as="span"
                                            animation="border"
                                            size="sm"
                                            role="status"
                                            aria-hidden="true"
                                            className="me-2"
                                        />
                                        Enviando solicitud...
                                    </>
                                ) : (
                                    'SOLICITAR PRESUPUESTO'
                                )}
                            </Button>

                            {submitted && (
                                <Alert variant="success" className="mt-3">
                                    ¡Solicitud recibida con éxito! Nuestro equipo técnico-comercial se comunicará a la brevedad.
                                </Alert>
                            )}
                            {error && (
                                <Alert variant="danger" className="mt-3">
                                    {error}
                                </Alert>
                            )}
                        </Form>
                    </Col>

                    {/* Columna Derecha: Canales Oficiales y Mapas de Ambas Sedes */}
                    <Col lg={6} className="contact-info-col">
                        <div className="contact-info-card">
                            <h2 className="info-title h3">Canales Oficiales</h2>

                            {/* Canal Principal: WhatsApp Comercial */}
                            <div className="contact-method p-3 mb-3 rounded-3 bg-danger bg-opacity-10 border border-danger border-opacity-25">
                                <FaWhatsapp className="contact-icon text-danger" size={28} />
                                <div>
                                    <h3 className="h5 fw-bold mb-1">WhatsApp Comercial (Respuesta Rápida)</h3>
                                    <a
                                        href={getWhatsAppUrl(
                                            'Hola Darom SA, me comunico desde la sección Contacto de su web para solicitar presupuesto de obra.'
                                        )}
                                        onClick={handleDirectWhatsAppClick}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="fw-bold fs-5 text-danger text-decoration-none d-inline-block mb-1"
                                    >
                                        {CONTACT_INFO.whatsappDisplay}
                                    </a>
                                    <div className="small text-muted">
                                        Cotizaciones de hormigón, bombeo, suelos, pisos industriales y materiales gruesos por volumen.
                                    </div>
                                </div>
                            </div>

                            {/* Canal Secundario: Línea Institucional 0810 */}
                            <div className="contact-method">
                                <FaPhoneAlt className="contact-icon" />
                                <div>
                                    <h3 className="h6 fw-bold mb-1">Línea Institucional / Administración</h3>
                                    <a href={`tel:${CONTACT_INFO.tollFreeDisplay.replace(/[^0-9+]/g, '')}`}>
                                        {CONTACT_INFO.tollFreeDisplay}
                                    </a>
                                </div>
                            </div>

                            {/* Horario Comercial */}
                            <div className="contact-method">
                                <FaClock className="contact-icon" />
                                <div>
                                    <h3 className="h6 fw-bold mb-1">Horario de Atención</h3>
                                    <span>{CONTACT_INFO.horarioComercial}</span>
                                </div>
                            </div>

                            {/* Correos Electrónicos */}
                            <div className="contact-method">
                                <FaEnvelope className="contact-icon" />
                                <div>
                                    <h3 className="h6 fw-bold mb-1">Correos Electrónicos</h3>
                                    <div className="emails-list">
                                        <div className="email-item">
                                            <span>Ventas y Obras: </span>
                                            <a href={`mailto:${CONTACT_INFO.emailVentas}`}>
                                                {CONTACT_INFO.emailVentas}
                                            </a>
                                        </div>
                                        <div className="email-item">
                                            <span>Proveedores: </span>
                                            <a href={`mailto:${CONTACT_INFO.emailProveedores}`}>
                                                {CONTACT_INFO.emailProveedores}
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Mapas de las 2 Sedes */}
                        <Row className="maps-row">
                            <Col md={6} className="mb-3">
                                <LocationMap
                                    title="Oficina Comercial - Hudson"
                                    address={officeFullAddress}
                                    mapSrc="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13104.533593321816!2d-58.1568298!3d-34.8025856!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95a2e64e395cdcd1%3A0xc9be6643f683c85!2sDarom%20Construcciones%20SRL!5e0!3m2!1ses!2sar!4v1732900240146!5m2!1ses!2sar"
                                />
                            </Col>
                            <Col md={6}>
                                <LocationMap
                                    title="Planta Industrial - PITEC Varela"
                                    address={plantFullAddress}
                                    mapSrc="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13097.319712146147!2d-58.1930728!3d-34.8479364!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95a329a582dd67a1%3A0xcc2bb374e1f248bd!2sPlanta%20Hormig%C3%B3n%20DAROM!5e0!3m2!1ses!2sar!4v1732900240146!5m2!1ses!2sar"
                                />
                            </Col>
                        </Row>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}

export default Contact;