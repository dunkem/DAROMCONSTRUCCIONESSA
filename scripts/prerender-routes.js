// scripts/prerender-routes.js
const fs = require('fs');
const path = require('path');

const SITE_URL = 'https://daromsa.com.ar';
const ENABLE_ISO_9001_HORMIGON = false; // Mantener en false hasta emisión oficial del certificado

const ROUTES = [
  {
    route: '/',
    title: 'Darom SA | Hormigón Elaborado, Suelos, Pisos Industriales y Materiales en Zona Sur',
    description:
      'Tu obra gruesa completa en un solo proveedor desde 1978 en Zona Sur GBA y La Plata: estudio y movimiento de suelos, hormigón elaborado certificado (DAROM LAB), flota propia de 11 bombas, pisos industriales y materiales por volumen.',
    ogImage: `${SITE_URL}/portadaplumamixer.jpg`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Darom SA',
      url: SITE_URL
    },
    htmlContent: `
      <main style="max-width:960px;margin:0 auto;padding:40px 20px;font-family:system-ui,sans-serif;">
        <h1>Darom SA: Proveedor Integral de Obra Gruesa en Zona Sur GBA y Gran La Plata</h1>
        <p>Más de 45 años abasteciendo viviendas desde cero, obras particulares, edificios y naves industriales desde nuestra planta en PITEC (Florencio Varela) y oficina comercial en Edificio Downtown Greenville (Calle 152 N° 6352, Guillermo E. Hudson).</p>
        <h2>Soluciones Integrales de Cota Cero a Estructura</h2>
        <ul>
          <li><a href="/services/hormigon/">Hormigón Elaborado y Bombeo</a>: Resistencias H-8 a H-47, RDC y gunitados bajo Reglamento CIRSOC 200 vigente e IRAM 1666, con laboratorio propio DAROM LAB, flota propia de 11 bombas (plumas y estacionarias), carga precintada y rastreo GPS.</li>
          <li><a href="/services/materiales/">Corralón Mayorista de Obra Gruesa y Acopio</a>: Loma Negra, Acindar, Acerbrag, Sika, Weber, Tensolite, Mastropor, Legatec, Kartonsec, Fanelli y Ctibor con flota propia de hidrogrúas. (No comercializamos materiales de terminación).</li>
          <li><a href="/services/suelos/">Estudio y Movimiento de Suelos</a>: Estudios geotécnicos bajo Reglamento CIRSOC 401 y SPT Norma ASTM D 1586 (clasificación Casagrande), excavaciones, aporte de tosca, nivelación láser y compactación mecánica controlada.</li>
          <li><a href="/services/pisos/">Pisos Industriales DRM 360™</a>: Sistema llave en mano 4 en 1 con macrofibra estructural SikaFiber-48, nivelación láser y garantía unificada FullCover™.</li>
        </ul>
        <p>WhatsApp Comercial y Presupuestos: <strong>+54 221 573-9000</strong> | Línea Institucional: 0810-333-4567 | Calificación verificada: 4.7/5 (+145 opiniones en Google Maps).</p>
      </main>`
  },
  {
    route: '/services/hormigon',
    title: 'Hormigón Elaborado y Bombeo en Zona Sur | Laboratorio Propio DAROM LAB | Darom SA',
    description:
      'Hormigón elaborado H-8 a H-47 bajo Reglamento CIRSOC 200 vigente e IRAM 1666 en Hudson, Berazategui, Varela, Quilmes y La Plata. Laboratorio propio DAROM LAB (ensayos 7 y 28 días) y flota propia de 11 bombas (plumas y estacionarias).',
    ogImage: `${SITE_URL}/portadaplumamixer.jpg`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Hormigón Elaborado Certificado y Servicio de Bombeo',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: 'Zona Sur Gran Buenos Aires y Gran La Plata',
      description:
        'Elaboración y bombeo de hormigón estructural H-8 a H-47, RDC y especiales bajo Reglamento CIRSOC 200 vigente e IRAM 1666. Control de compresión a 7 y 28 días en DAROM LAB (IRAM 1524/1546) con prensa UTEST UTC-4712 y flota propia de 11 bombas (plumas y estacionarias).'
    },
    htmlContent: `
      <main style="max-width:960px;margin:0 auto;padding:40px 20px;font-family:system-ui,sans-serif;">
        <h1>Hormigón Elaborado Certificado y Servicio de Bombeo en Zona Sur GBA</h1>
        <p>Producción en planta propia PITEC (Florencio Varela) bajo Reglamento CIRSOC 200 vigente y Norma IRAM 1666. Miembros de CADHE con cemento Loma Negra, ticket de pesada electrónica, carga precintada y seguimiento satelital GPS.</p>
        <h2>DAROM LAB: Laboratorio Propio y Trazabilidad de Probetas</h2>
        <p>Ensayos de resistencia a compresión sobre probetas moldeadas y curadas bajo normas IRAM 1524 e IRAM 1546 a 7 días (resistencia temprana) y 28 días (resistencia de aceptación), con muestreo dual en Planta y Obra identificado por Nro. de Remito e ID de Laboratorio en prensa mecánica UTEST modelo UTC-4712 calibrada anualmente.${ENABLE_ISO_9001_HORMIGON ? ' Sistema de Gestión de Calidad certificado bajo Norma ISO 9001.' : ''}</p>
        <h2>Tipos de Hormigón y Flota Propia de 11 Bombas</h2>
        <ul>
          <li>Hormigones convencionales y estructurales H-8, H-13, H-17, H-21, H-25, H-30, H-35, H-38 y H-47.</li>
          <li>Rellenos de Densidad Controlada (RDC 100 a 300), gunitados y hormigones con fibras o hidrófugos.</li>
          <li>Flota propia de 11 bombas de hormigón entre equipos estacionarios de arrastre (incluyendo CIFA SP 750, 50-100 m³/h) y camiones bomba pluma (incluyendo SX36/32, hasta 130 m³/h).</li>
        </ul>
        <p>Cotizaciones por WhatsApp Comercial: <strong>+54 221 573-9000</strong>.</p>
      </main>`
  },
  {
    route: '/services/materiales',
    title: 'Corralón Mayorista de Obra Gruesa y Acopio en Zona Sur y La Plata | Darom SA',
    description:
      'Corralón mayorista de materiales gruesos por volumen y acopio programado en Zona Sur GBA y La Plata. Loma Negra, Acindar, Acerbrag, Sika, Weber, Tensolite, Fanelli y Ctibor con amplia flota propia de hidrogrúas y volcadores para obras, edificios e industrias.',
    ogImage: `${SITE_URL}/portadacoralon.JPG`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Abastecimiento por Volumen y Acopio de Materiales Gruesos de Construcción',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: 'Zona Sur Gran Buenos Aires y Gran La Plata',
      description:
        'Provisión integral de materiales de obra gruesa y estructurales (hierro, cemento, ladrillos, áridos, hidrófugos, mallas y viguetas) con entregas programadas. No incluye materiales de terminación.'
    },
    htmlContent: `
      <main style="max-width:960px;margin:0 auto;padding:40px 20px;font-family:system-ui,sans-serif;">
        <h1>Abastecimiento de Materiales Gruesos por Volumen y Acopio en Zona Sur GBA</h1>
        <p>Provisión directa para viviendas completas desde cero, obras particulares, constructoras, edificios, desarrolladores y naves industriales en Hudson, Berazategui, Quilmes, Florencio Varela, La Plata y Avellaneda.</p>
        <h2>Marcas y Rubros de Obra Gruesa</h2>
        <ul>
          <li>Cementos y cales Loma Negra, hierro estructural ADN 420 y mallas Red Acindar / Acerbrag.</li>
          <li>Hidrófugos y aditivos Sika y Weber, ladrillos cerámicos Fanelli y Ctibor, viguetas Tensolite, Mastropor, Legatec, Kartonsec y áridos (arena, piedra partida, tosca).</li>
          <li>Especialización exclusiva en obra gruesa y estructura: no comercializamos grifería, sanitarios, pintura, cerámicas, pisos interiores residenciales ni electricidad.</li>
        </ul>
        <p>Solicitar presupuesto por volumen al WhatsApp Comercial: <strong>+54 221 573-9000</strong>.</p>
      </main>`
  },
  {
    route: '/services/suelos',
    title: 'Estudio y Movimiento de Suelos en Zona Sur GBA | CIRSOC 401 y ASTM D 1586 | Darom SA',
    description:
      'Estudios geotécnicos bajo Reglamento CIRSOC 401 (SPT Norma ASTM D 1586 y clasificación Casagrande) y movimiento de suelos con aporte de tosca, nivelación láser y compactación mecánica controlada en Zona Sur GBA y La Plata.',
    ogImage: `${SITE_URL}/portadamov1.jpg`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Estudio Geotécnico y Movimiento de Suelos Darom',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: 'Zona Sur Gran Buenos Aires y Gran La Plata',
      description:
        'Estudio de suelos geotécnico bajo Reglamento CIRSOC 401 (SPT Norma ASTM D 1586, humedad natural, límites líquido y plástico, lavado sobre tamiz Nº 200 y clasificación por Sistema Unificado de Casagrande) y movimiento de tierras con excavación, provisión de tosca, nivelación láser y compactación mecánica controlada.'
    },
    htmlContent: `
      <main style="max-width:960px;margin:0 auto;padding:40px 20px;font-family:system-ui,sans-serif;">
        <h1>Estudio Geotécnico CIRSOC 401 y Movimiento de Suelos en Zona Sur</h1>
        <p>Preparación integral de terrenos para viviendas desde cero, obras particulares, edificios y parques industriales bajo Reglamento CIRSOC 401 y Norma ASTM D 1586.</p>
        <ul>
          <li>Sondeos SPT (Norma ASTM D 1586) con cuchara Modificada de Terzaghi, muestras Clase 2, ensayos de laboratorio, clasificación por Sistema Unificado de Casagrande, medición de napa freática y cálculo de tensión admisible.</li>
          <li>Excavación hidráulica, desmonte, provisión de suelo seleccionado (tosca), nivelación topográfica láser y compactación mecánica controlada por capas.</li>
        </ul>
        <p>Consultas técnicas por WhatsApp Comercial: <strong>+54 221 573-9000</strong>.</p>
      </main>`
  },
  {
    route: '/services/pisos',
    title: 'Pisos Industriales Llave en Mano DRM 360™ | Hormigón, Sika y Nivelación Láser | Darom SA',
    description:
      'Ejecución integral de pisos industriales DRM 360™ en un solo proveedor: estudio geotécnico CIRSOC 401 y movimiento de suelos + hormigón con macrofibra SikaFiber-48 + flota propia de 11 bombas + llaneado láser y garantía FullCover™.',
    ogImage: `${SITE_URL}/portadapisosindustriales.png`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Pisos Industriales Integrales DRM 360™',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: 'Buenos Aires y Zona Sur GBA',
      description:
        'Construcción llave en mano de pisos y pavimentos industriales integrando estudio geotécnico CIRSOC 401, movimiento y compactación mecánica controlada de subbase, hormigón elaborado con macrofibra SikaFiber-48 controlado en DAROM LAB, flota propia de 11 bombas, nivelación láser y garantía unificada FullCover™.'
    },
    htmlContent: `
      <main style="max-width:960px;margin:0 auto;padding:40px 20px;font-family:system-ui,sans-serif;">
        <h1>Pisos Industriales DRM 360™: Solución Llave en Mano sin Múltiples Proveedores</h1>
        <p>Unificamos estudio geotécnico CIRSOC 401, movimiento y compactación mecánica controlada de subbase, hormigón elaborado certificado con macrofibra estructural SikaFiber-48, bombeo con flota propia de 11 bombas y ejecución con nivelación láser bajo una sola garantía escrita FullCover™ de hasta 10 años.</p>
        <p>Solicitar diagnóstico técnico sin cargo al WhatsApp: <strong>+54 221 573-9000</strong>.</p>
      </main>`
  },
  {
    route: '/about',
    title: 'La Empresa | Más de 45 Años en Hormigón, Suelos y Construcción | Darom SA',
    description:
      'Conocé la trayectoria de Darom Construcciones S.A. desde 1978: planta industrial propia en PITEC Florencio Varela, oficina en Downtown Greenville Hudson, flota propia de 11 bombas y laboratorio DAROM LAB.',
    ogImage: `${SITE_URL}/portadaplumamixer.jpg`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'Sobre Darom Construcciones S.A.',
      url: `${SITE_URL}/about/`
    },
    htmlContent: `
      <main style="max-width:960px;margin:0 auto;padding:40px 20px;font-family:system-ui,sans-serif;">
        <h1>Darom Construcciones S.A. - Trayectoria e Infraestructura Propia desde 1978</h1>
        <p>Más de 3.000 proyectos ejecutados y 3.000.000 m² construidos en Zona Sur del Gran Buenos Aires y La Plata con planta en PITEC Florencio Varela y atención comercial en Downtown Greenville, Hudson.</p>
      </main>`
  },
  {
    route: '/contact',
    title: 'Contacto y Presupuestos | Oficina Hudson y Planta PITEC Varela | Darom SA',
    description:
      'Contactá a Darom SA por WhatsApp Comercial al +54 221 573-9000. Oficina Comercial en Downtown Greenville (Calle 152 N° 6352, Hudson) y Planta Industrial en PITEC Florencio Varela.',
    ogImage: `${SITE_URL}/portadaplumamixer.jpg`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contacto Darom SA',
      url: `${SITE_URL}/contact/`
    },
    htmlContent: `
      <main style="max-width:960px;margin:0 auto;padding:40px 20px;font-family:system-ui,sans-serif;">
        <h1>Contacto Comercial Darom SA</h1>
        <p>WhatsApp Comercial Principal: <strong>+54 221 573-9000</strong> | Línea Institucional: 0810-333-4567 | Email: ventas@daromsa.com.ar</p>
        <p>Oficina Comercial: Edificio Downtown Greenville, Calle 152 N° 6352 (B1885), Guillermo E. Hudson (Lunes a Viernes de 08:00 a 17:00 hs). Planta Industrial: Parque Industrial y Tecnológico de Florencio Varela (PITEC).</p>
      </main>`
  }
];

function escapeHtmlAttr(str) {
  return str.replace(/"/g, '&quot;');
}

function runPrerender() {
  const buildDir = path.join(__dirname, '..', 'build');
  const templatePath = path.join(buildDir, 'index.html');

  if (!fs.existsSync(templatePath)) {
    console.error('[prerender-routes] No se encontró build/index.html. Ejecutá npm run build primero.');
    process.exit(1);
  }

  const baseHtml = fs.readFileSync(templatePath, 'utf8');
  const mediaDir = path.join(buildDir, 'static', 'media');
  const portadaMedia = fs.existsSync(mediaDir) ? fs.readdirSync(mediaDir).find((f) => /^portada\..*\.webp$/i.test(f)) : null;
  const HERO_PRELOADS = {
    '/': portadaMedia ? `/static/media/${portadaMedia}` : null,
    '/services/suelos': '/portadamov1.jpg',
    '/services/pisos': '/portadapisosindustriales.png',
    '/about': '/obra50.png'
  };

  ROUTES.forEach(({ route, title, description, ogImage, schema, htmlContent }) => {
    const canonicalUrl = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.replace(/\/+$/, '')}/`;
    let pageHtml = baseHtml;

    pageHtml = pageHtml.replace(
      /<title[^>]*>[\s\S]*?<\/title>/i,
      `<title data-react-helmet="true">${title}</title>`
    );

    pageHtml = pageHtml.replace(
      /<meta\s+name="description"\s+content="[^"]*"[^>]*>/i,
      `<meta name="description" content="${escapeHtmlAttr(description)}" data-react-helmet="true">`
    );

    pageHtml = pageHtml.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"[^>]*>/i,
      `<link rel="canonical" href="${canonicalUrl}" data-react-helmet="true" />`
    );

    pageHtml = pageHtml.replace(
      /<meta\s+property="og:title"\s+content="[^"]*"[^>]*>/i,
      `<meta property="og:title" content="${escapeHtmlAttr(title)}">`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+property="og:description"\s+content="[^"]*"[^>]*>/i,
      `<meta property="og:description" content="${escapeHtmlAttr(description)}">`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+property="og:url"\s+content="[^"]*"[^>]*>/i,
      `<meta property="og:url" content="${canonicalUrl}">`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+property="og:image"\s+content="[^"]*"[^>]*>/i,
      `<meta property="og:image" content="${ogImage}">`
    );

    const preloadHref = HERO_PRELOADS[route];
    const preloadTag = preloadHref ? `<link rel="preload" as="image" href="${preloadHref}" fetchpriority="high" data-react-helmet="true" />` : '';
    const jsonLdTag = `${preloadTag}<script type="application/ld+json">${JSON.stringify(schema)}</script></head>`;
    pageHtml = pageHtml.replace(/<\/head>/i, jsonLdTag);

    pageHtml = pageHtml.replace(
      '<div id="root"></div>',
      `<div id="root">${htmlContent}</div>`
    );

    const targetDir =
      route === '/'
        ? buildDir
        : path.join(buildDir, ...route.split('/').filter(Boolean));

    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), pageHtml, 'utf8');
  });

  console.log(`[prerender-routes] HTML estático GEO/SEO generado para ${ROUTES.length} rutas.`);
}

runPrerender();