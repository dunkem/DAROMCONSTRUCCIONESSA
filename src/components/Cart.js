import React, { useContext, useEffect, useRef, useState, useMemo } from 'react';
import { Container, Row, Col, Button, Table, Form, Card, Alert, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { CartContext } from '../contexts/CartContext';
import {
    FaWhatsapp,
    FaTrash,
    FaPlus,
    FaMinus,
    FaEdit,
    FaMapMarkerAlt,
    FaBuilding,
    FaShoppingCart,
    FaArrowLeft
} from 'react-icons/fa';
import { Helmet } from 'react-helmet';
import {
    CONTACT_INFO,
    getWhatsAppUrl,
    trackLeadConversion
} from '../config/daromConfig';
import './Cart.css';

const CART_PROJECT_TYPES = [
    { value: 'casa_desde_cero', label: 'Casa desde cero / Barrio Cerrado (Country)' },
    { value: 'edificio', label: 'Constructora / Edificio / Compra Mayorista' },
    { value: 'nave_industrial', label: 'Nave Logística / Obra Industrial' },
    { value: 'ampliacion_obra', label: 'Ampliación o Etapa de Obra Gruesa' },
    { value: 'compra_puntual', label: 'Pedido puntual de materiales' }
];

// --------------------------------------------------------
// 1. SUB-COMPONENTE: FILA DE LA LISTA DE COTIZACIÓN
// --------------------------------------------------------
const CartItemRow = React.memo(({ item, quantity, onIncrement, onDecrement, onChange, onRemove }) => {
    return (
        <tr className="cart-item-row">
            <td className="px-3 px-md-4">
                <div className="d-flex align-items-center">
                    {item.img && (
                        <img
                            src={item.img}
                            alt={item.name}
                            className="cart-item-image me-3"
                            loading="lazy"
                            decoding="async"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = '/ultimologodarom.png';
                            }}
                        />
                    )}
                    <div>
                        <h6 className="mb-1 fw-bold text-dark">{item.name}</h6>
                        <small className="text-muted">Cód. Ref.: {item.id}</small>
                    </div>
                </div>
            </td>
            <td>
                <div className="d-flex align-items-center justify-content-center">
                    <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => onDecrement(item.id)}
                        disabled={quantity <= 1}
                        className="quantity-btn"
                        aria-label="Disminuir cantidad"
                    >
                        <FaMinus />
                    </Button>
                    <Form.Control
                        type="number"
                        value={quantity}
                        onChange={(e) => {
                            const parsed = parseInt(e.target.value, 10);
                            if (!Number.isNaN(parsed) && parsed >= 1) {
                                onChange(item.id, parsed);
                            }
                        }}
                        min="1"
                        className="quantity-input mx-2 text-center"
                        style={{ width: '82px' }}
                        aria-label={`Cantidad de ${item.name}`}
                    />
                    <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => onIncrement(item.id)}
                        className="quantity-btn"
                        aria-label="Aumentar cantidad"
                    >
                        <FaPlus />
                    </Button>
                </div>
            </td>
            <td className="text-end px-3 px-md-4">
                <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => {
                        if (window.confirm('¿Eliminar este material de la lista de cotización?')) {
                            onRemove(item);
                        }
                    }}
                    className="ms-2"
                    aria-label={`Eliminar ${item.name}`}
                >
                    <FaTrash />
                </Button>
            </td>
        </tr>
    );
});

// --------------------------------------------------------
// 2. COMPONENTE PRINCIPAL: LISTA DE COTIZACIÓN
// --------------------------------------------------------
function Cart() {
    const { cart, removeFromCart, updateQuantity, clearCart } = useContext(CartContext);
    const [observations, setObservations] = useState('');
    const [projectType, setProjectType] = useState('casa_desde_cero');
    const [locality, setLocality] = useState('');
    const [wantsAcopio, setWantsAcopio] = useState(false);
    const [wantsCrossSell, setWantsCrossSell] = useState(false);
    const [quantities, setQuantities] = useState({});
    const topRef = useRef(null);

    useEffect(() => {
        const initialQuantities = {};
        cart.forEach((item) => {
            initialQuantities[item.id] = item.quantity || 1;
        });
        setQuantities(initialQuantities);
    }, [cart]);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'auto' });
    }, []);

    const handleQuantityChange = (itemId, newQuantity) => {
        if (newQuantity < 1) return;
        setQuantities((prev) => ({
            ...prev,
            [itemId]: newQuantity
        }));
        updateQuantity(itemId, newQuantity);
    };

    const incrementQuantity = (itemId) => {
        const currentQty = quantities[itemId] || 1;
        handleQuantityChange(itemId, currentQty + 1);
    };

    const decrementQuantity = (itemId) => {
        const currentQty = quantities[itemId] || 1;
        if (currentQty > 1) {
            handleQuantityChange(itemId, currentQty - 1);
        }
    };

    const totalItems = useMemo(() => {
        return cart.reduce((acc, item) => acc + (quantities[item.id] || 1), 0);
    }, [cart, quantities]);

    const handleSendToWhatsApp = () => {
        const projectLabel =
            CART_PROJECT_TYPES.find((p) => p.value === projectType)?.label || 'Obra';

        const orderDetails = cart
            .map((item) => {
                const quantity = quantities[item.id] || 1;
                return `• ${item.name} — Cantidad: ${quantity}`;
            })
            .join('\n');

        const extras = [];
        if (wantsAcopio) extras.push('Modalidad: Cotizar con Acopio Programado por etapas');
        if (wantsCrossSell) {
            extras.push('Obra Integral: Quiero cotizar también Hormigón Elaborado / Bombeo o Movimiento de Suelos');
        }

        const lines = [
            'Hola Darom SA, solicito cotización de materiales gruesos desde la web:',
            '',
            `*TIPO DE PROYECTO:* ${projectLabel}`,
            locality.trim() ? `*LOCALIDAD / BARRIO:* ${locality.trim()}` : null,
            '',
            '*LISTA DE MATERIALES:*',
            orderDetails,
            extras.length > 0 ? `\n*ADICIONALES:*\n${extras.map((e) => `• ${e}`).join('\n')}` : null,
            observations.trim() ? `\n*OBSERVACIONES:*\n${observations.trim()}` : null,
            '',
            'Aguardo cotización por volumen, disponibilidad y programación de entrega. ¡Gracias!'
        ].filter((line) => line !== null);

        const message = lines.join('\n');

        // Protegemos el píxel de campañas: solo proyectos integrales / volumen disparan generate_lead_volumen
        const isHighValueOrder =
            wantsAcopio ||
            wantsCrossSell ||
            ['casa_desde_cero', 'edificio', 'nave_industrial'].includes(projectType) ||
            totalItems >= 10;

        trackLeadConversion({
            service: 'materiales_carrito',
            sourceComponent: 'cart_whatsapp_submit',
            projectType,
            isIntegralProject: isHighValueOrder
        });

        const url = getWhatsAppUrl(message);
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    return (
        <Container className="py-5 cart-container" ref={topRef}>
            <Helmet>
                <title>Lista de Cotización de Materiales Gruesos | Darom SA</title>
                <meta
                    name="description"
                    content="Armá tu lista de materiales gruesos y solicitá presupuesto por volumen o acopio con Darom SA por WhatsApp."
                />
                <meta name="robots" content="noindex, nofollow" />
            </Helmet>

            <Row className="justify-content-center">
                <Col lg={10}>
                    <div className="text-center mb-4">
                        <Badge bg="danger" className="mb-2 px-3 py-2">
                            MESA COMERCIAL DAROM SA
                        </Badge>
                        <h1 className="display-5 fw-bold text-dark">
                            Lista de <span className="text-danger">Cotización</span>
                        </h1>
                        <p className="lead text-muted">
                            Revisá las cantidades de obra gruesa y enviá tu pedido directamente a nuestro WhatsApp Comercial
                        </p>
                    </div>

                    {cart.length > 0 ? (
                        <div className="cart-content">
                            {/* Resumen del Pedido */}
                            <Card className="mb-4 border shadow-sm">
                                <Card.Body className="p-4">
                                    <Row className="align-items-center g-3">
                                        <Col md={7}>
                                            <h2 className="h5 fw-bold mb-1 text-dark">
                                                Resumen de tu solicitud
                                            </h2>
                                            <p className="text-muted mb-0 small">
                                                <strong>{cart.length}</strong>{' '}
                                                {cart.length === 1 ? 'material distinto' : 'materiales distintos'} ·{' '}
                                                <strong>{totalItems}</strong>{' '}
                                                {totalItems === 1 ? 'unidad total' : 'unidades totales'} a cotizar
                                            </p>
                                        </Col>
                                        <Col md={5} className="d-flex flex-wrap justify-content-md-end gap-2">
                                            <Button
                                                as={Link}
                                                to="/services/materiales"
                                                variant="outline-dark"
                                                size="sm"
                                                className="fw-semibold"
                                            >
                                                <FaArrowLeft className="me-2" />
                                                Seguir sumando
                                            </Button>
                                            <Button
                                                variant="outline-danger"
                                                size="sm"
                                                onClick={() => {
                                                    if (
                                                        window.confirm(
                                                            '¿Estás seguro de que querés vaciar toda tu lista de cotización?'
                                                        )
                                                    ) {
                                                        clearCart();
                                                    }
                                                }}
                                            >
                                                <FaTrash className="me-2" />
                                                Vaciar Lista
                                            </Button>
                                        </Col>
                                    </Row>
                                </Card.Body>
                            </Card>

                            {/* Tabla de Materiales */}
                            <div className="cart-table mb-4 shadow-sm rounded-3 overflow-hidden border">
                                <Table responsive className="align-middle mb-0 bg-white">
                                    <thead className="table-dark">
                                        <tr>
                                            <th className="py-3 px-3 px-md-4">Material</th>
                                            <th className="py-3 text-center">Cantidad</th>
                                            <th className="py-3 px-3 px-md-4 text-end">Quitar</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {cart.map((item) => (
                                            <CartItemRow
                                                key={item.id}
                                                item={item}
                                                quantity={quantities[item.id] || 1}
                                                onIncrement={incrementQuantity}
                                                onDecrement={decrementQuantity}
                                                onChange={handleQuantityChange}
                                                onRemove={removeFromCart}
                                            />
                                        ))}
                                    </tbody>
                                </Table>
                            </div>

                            {/* Datos de Obra y Observaciones */}
                            <Card className="mb-4 border shadow-sm">
                                <Card.Header className="bg-light py-3">
                                    <h3 className="h6 mb-0 fw-bold text-dark">
                                        <FaEdit className="me-2 text-danger" />
                                        Datos de tu Obra y Modalidad de Entrega
                                    </h3>
                                </Card.Header>
                                <Card.Body className="p-4">
                                    <Row className="g-3 mb-3">
                                        <Col md={6}>
                                            <Form.Label className="fw-semibold small text-dark">
                                                <FaBuilding className="me-1 text-danger" />
                                                Tipo de proyecto
                                            </Form.Label>
                                            <Form.Select
                                                value={projectType}
                                                onChange={(e) => setProjectType(e.target.value)}
                                            >
                                                {CART_PROJECT_TYPES.map((opt) => (
                                                    <option key={opt.value} value={opt.value}>
                                                        {opt.label}
                                                    </option>
                                                ))}
                                            </Form.Select>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Label className="fw-semibold small text-dark">
                                                <FaMapMarkerAlt className="me-1 text-danger" />
                                                Localidad / Barrio Cerrado / Parque Industrial
                                            </Form.Label>
                                            <Form.Control
                                                type="text"
                                                placeholder="Ej: Hudson (Greenville / Abril), Berazategui, Quilmes, La Plata..."
                                                value={locality}
                                                onChange={(e) => setLocality(e.target.value)}
                                            />
                                        </Col>
                                    </Row>

                                    <div className="p-3 rounded-3 bg-light border mb-3">
                                        <Form.Check
                                            type="checkbox"
                                            id="cart-acopio-check"
                                            checked={wantsAcopio}
                                            onChange={(e) => setWantsAcopio(e.target.checked)}
                                            label="Quiero cotizar con Acopio Inteligente (entregas programadas por etapa)"
                                            className="small fw-semibold text-dark mb-2"
                                        />
                                        <Form.Check
                                            type="checkbox"
                                            id="cart-cross-sell-check"
                                            checked={wantsCrossSell}
                                            onChange={(e) => setWantsCrossSell(e.target.checked)}
                                            label="Sumar cotización de Hormigón Elaborado / Bombeo o Estudio y Movimiento de Suelos para unificar proveedores"
                                            className="small fw-semibold text-dark"
                                        />
                                    </div>

                                    <Form.Group>
                                        <Form.Label className="fw-semibold small text-dark">
                                            Observaciones adicionales (opcional)
                                        </Form.Label>
                                        <Form.Control
                                            as="textarea"
                                            rows={3}
                                            placeholder="Ej: Necesito descarga con hidrogrúa, horarios de ingreso del country, fecha estimada de obra o ítems adicionales..."
                                            value={observations}
                                            onChange={(e) => setObservations(e.target.value)}
                                            className="observation-textarea border-secondary-subtle"
                                        />
                                    </Form.Group>
                                </Card.Body>
                            </Card>

                            {/* Card de Envío por WhatsApp */}
                            <Card className="border-0 shadow-lg whatsapp-card bg-dark text-white">
                                <Card.Body className="text-center p-4 p-md-5">
                                    <div className="mb-4">
                                        <FaWhatsapp size={48} className="text-danger mb-3" />
                                        <h3 className="h4 fw-bold mb-2 text-white">
                                            ¡Tu lista está lista para cotizar!
                                        </h3>
                                        <p className="text-light opacity-75 mx-auto small" style={{ maxWidth: '580px' }}>
                                            Al hacer clic, se abrirá WhatsApp con el detalle de tus materiales y los datos de obra pre-cargados para darte respuesta rápida.
                                        </p>
                                    </div>
                                    <Button
                                        variant="danger"
                                        size="lg"
                                        onClick={handleSendToWhatsApp}
                                        className="fw-bold px-5 py-3 shadow"
                                    >
                                        <FaWhatsapp size={22} className="me-2" />
                                        ENVIAR LISTA POR WHATSAPP
                                    </Button>
                                    <div className="mt-4">
                                        <p className="text-light opacity-75 small mb-0">
                                            WhatsApp Comercial Directo:{' '}
                                            <strong className="text-white">
                                                {CONTACT_INFO.whatsappDisplay}
                                            </strong>
                                        </p>
                                    </div>
                                </Card.Body>
                            </Card>

                            {/* Información Adicional */}
                            <Alert variant="light" className="mt-4 border shadow-sm">
                                <h4 className="h6 alert-heading fw-bold text-dark mb-3">
                                    ¿Cómo continúa tu cotización en Darom SA?
                                </h4>
                                <ul className="mb-0 text-muted small ps-3">
                                    <li className="mb-2">
                                        Validamos stock y precios actualizados por volumen para tu etapa de obra gruesa.
                                    </li>
                                    <li className="mb-2">
                                        Coordinamos ventanas horarias y documentación (ART/seguros) para ingreso a countries o parques industriales.
                                    </li>
                                    <li className="mb-2">
                                        Si necesitás hormigón elaborado o movimiento de suelo, centralizamos todo en un solo cronograma.
                                    </li>
                                    <li>
                                        Recordá que nos especializamos exclusivamente en obra gruesa y estructura (no comercializamos terminaciones como grifería, sanitarios, pintura o electricidad).
                                    </li>
                                </ul>
                            </Alert>
                        </div>
                    ) : (
                        <Card className="text-center py-5 border shadow-sm">
                            <Card.Body className="py-5">
                                <div className="mb-4">
                                    <div className="empty-cart-icon mb-3 text-danger">
                                        <FaShoppingCart size={56} />
                                    </div>
                                    <h2 className="h3 fw-bold text-dark mb-3">
                                        Tu lista de cotización está vacía
                                    </h2>
                                    <p className="text-muted mb-4 mx-auto" style={{ maxWidth: '500px' }}>
                                        Sumá cemento, hierro, mallas, ladrillos, hidrófugos o áridos desde nuestro catálogo de obra gruesa para recibir tu presupuesto.
                                    </p>
                                    <Link
                                        to="/services/materiales"
                                        className="btn btn-danger btn-lg fw-bold px-5 py-3 shadow-sm"
                                    >
                                        Explorar Catálogo de Materiales
                                    </Link>
                                </div>
                            </Card.Body>
                        </Card>
                    )}
                </Col>
            </Row>
        </Container>
    );
}

export default Cart;