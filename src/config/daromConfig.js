// src/config/daromConfig.js

// Feature Flag silencioso: cambiar a true únicamente cuando se emita el certificado oficial
export const ENABLE_ISO_9001_HORMIGON = false;

// Umbral mínimo de mixer (m³) para disparar conversión de alto valor en Google Ads / Meta
export const MIN_MIXER_VOLUME_M3 = 4;

export const SITE_URL = 'https://daromsa.com.ar';

export const CONTACT_INFO = {
  whatsappDisplay: '+54 221 573-9000',
  whatsappWaNumber: '5492215739000',
  whatsappSchemaTel: '+54-221-573-9000',
  tollFreeDisplay: '0810-333-4567',
  tollFreeSchemaTel: '+54-810-333-4567',
  emailVentas: 'ventas@daromsa.com.ar',
  emailProveedores: 'proveedores@daromsa.com.ar',
  horarioComercial: 'Lunes a Viernes de 08:00 a 17:00 hs',
  googleRating: '4.7',
  googleReviewsCount: 145,
  googleReviewsLabel: '145+ Reseñas Verificadas',
  googleReviewUrl: 'https://g.page/r/CYU8aD9k5psMEAE/review'
};

export const SEDES = {
  oficinaComercial: {
    nombre: 'Oficina Comercial Darom SA - Hudson',
    edificio: 'Edificio Downtown Greenville',
    calle: 'Calle 152 N° 6352',
    localidad: 'Guillermo Enrique Hudson',
    partido: 'Berazategui',
    provincia: 'Buenos Aires',
    codigoPostal: 'B1885',
    pais: 'AR',
    horario: 'Mo-Fr 08:00-17:00'
  },
  plantaIndustrial: {
    nombre: 'Planta Industrial y Centro Logístico Darom SA - PITEC',
    predio: 'Parque Industrial y Tecnológico de Florencio Varela (PITEC)',
    localidad: 'Florencio Varela',
    provincia: 'Buenos Aires',
    codigoPostal: 'B1888',
    pais: 'AR'
  }
};

export const DAROM_LAB_INFO = {
  nombre: 'DAROM LAB',
  area: 'Departamento de Calidad - Darom Hormigón Elaborado',
  ensayos: [
    'Moldeo, curado normalizado y ensayo de resistencia a compresión a 7 días (resistencia temprana) y 28 días (resistencia de aceptación)',
    'Control de asentamiento mediante Cono de Abrams y verificación reológica para bombeo',
    'Muestreo dual en despacho de Planta y al pie de Obra con trazabilidad por Nro. de Remito, ID de Laboratorio y sector de colada'
  ],
  normativas: [
    'IRAM 1524',
    'IRAM 1546',
    'IRAM 1666',
    'Reglamento CIRSOC 200-2024',
    'Reglamento CIRSOC 201-2025'
  ],
  equipamiento: 'Prensa de ensayos mecánicos UTEST modelo UTC-4712 (SLP equipada con unidad de lectura digital LPI), con calibración metrológica anual certificada.'
};

// --------------------------------------------------------
// PERSISTENCIA DE ATRIBUCIÓN (Google Ads / Meta / UTMs)
// --------------------------------------------------------
const ATTRIBUTION_STORAGE_KEY = 'darom_attribution_v1';
const TRACKED_PARAMS = [
  'gclid',
  'gbraid',
  'wbraid',
  'fbclid',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content'
];

export function captureAttributionParams(searchString = '', pathname = '/') {
  if (typeof window === 'undefined') return;
  try {
    const params = new URLSearchParams(searchString);
    const existingRaw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    const existing = existingRaw ? JSON.parse(existingRaw) : {};
    let updated = false;

    TRACKED_PARAMS.forEach((key) => {
      const val = params.get(key);
      if (val) {
        existing[key] = val;
        updated = true;
      }
    });

    if (!existing.landing_page) {
      existing.landing_page = pathname;
      existing.timestamp = new Date().toISOString();
      if (document.referrer) {
        existing.referrer = document.referrer;
      }
      updated = true;
    }

    if (updated) {
      window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(existing));
    }
  } catch (err) {
    // Evita fallos si sessionStorage está restringido en navegación privada
  }
}

export function getAttributionParams() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (err) {
    return {};
  }
}

// --------------------------------------------------------
// EVENTOS GTM / DATALAYER Y PROTECCIÓN DEL PÍXEL DE ADS
// --------------------------------------------------------
export function trackLeadConversion({
  service = 'general',
  sourceComponent = 'cta_button',
  volumeM3 = null,
  projectType = null,
  isIntegralProject = false
} = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  const attribution = getAttributionParams();

  const qualifiesForVolumeLead =
    isIntegralProject ||
    (typeof volumeM3 === 'number' && volumeM3 >= MIN_MIXER_VOLUME_M3) ||
    ['casa_desde_cero', 'edificio', 'nave_industrial'].includes(projectType);

  const eventName = qualifiesForVolumeLead
    ? 'generate_lead_volumen'
    : 'whatsapp_consulta_general';

  window.dataLayer.push({
    event: eventName,
    lead_service: service,
    lead_component: sourceComponent,
    lead_volume_m3: volumeM3,
    lead_project_type: projectType,
    lead_high_value: qualifiesForVolumeLead,
    ...attribution
  });
}

export function getWhatsAppUrl(baseMessage = 'Hola Darom SA, vi su página web y quisiera solicitar una cotización.') {
  const attribution = getAttributionParams();
  let finalMessage = baseMessage;

  if (attribution.gclid || attribution.wbraid || attribution.gbraid) {
    finalMessage += ' [Ref: Web-GAds]';
  } else if (attribution.fbclid) {
    finalMessage += ' [Ref: Web-Social]';
  } else if (attribution.utm_campaign) {
    finalMessage += ` [Ref: ${attribution.utm_campaign}]`;
  }

  return `https://wa.me/${CONTACT_INFO.whatsappWaNumber}?text=${encodeURIComponent(finalMessage)}`;
}

// --------------------------------------------------------
// SCHEMA JSON-LD MAESTRO MULTI-SEDE
// --------------------------------------------------------
export function getMasterOrganizationSchema() {
  const certifications = [
    'Reglamento CIRSOC 200-2024',
    'Norma IRAM 1666 (Hormigón Elaborado)',
    'Miembro CADHE (Cámara Argentina del Hormigón Elaborado)'
  ];

  if (ENABLE_ISO_9001_HORMIGON) {
    certifications.push('Certificación ISO 9001 en Hormigón Elaborado');
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ConstructionBusiness',
        '@id': `${SITE_URL}/#organization`,
        name: 'Darom SA',
        legalName: 'Darom Construcciones S.A.',
        url: SITE_URL,
        logo: `${SITE_URL}/ultimologodarom.png`,
        image: `${SITE_URL}/portadaplumamixer.jpg`,
        foundingDate: '1978',
        description:
          'Proveedor integral de obra gruesa en Zona Sur GBA y Gran La Plata desde 1978: estudio y movimiento de suelos, hormigón elaborado certificado con laboratorio propio DAROM LAB, servicio de bombeo, pisos industriales DRM 360™ y distribución por volumen de materiales gruesos de construcción.',
        telephone: CONTACT_INFO.whatsappSchemaTel,
        email: CONTACT_INFO.emailVentas,
        priceRange: '$$$',
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${SEDES.oficinaComercial.edificio}, ${SEDES.oficinaComercial.calle}`,
          addressLocality: SEDES.oficinaComercial.localidad,
          addressRegion: SEDES.oficinaComercial.provincia,
          postalCode: SEDES.oficinaComercial.codigoPostal,
          addressCountry: SEDES.oficinaComercial.pais
        },
        openingHours: SEDES.oficinaComercial.horario,
        areaServed: [
          { '@type': 'City', name: 'Guillermo Enrique Hudson' },
          { '@type': 'City', name: 'Berazategui' },
          { '@type': 'City', name: 'Florencio Varela' },
          { '@type': 'City', name: 'Quilmes' },
          { '@type': 'City', name: 'La Plata' },
          { '@type': 'City', name: 'Avellaneda' },
          { '@type': 'City', name: 'Lanús' },
          { '@type': 'AdministrativeArea', name: 'Zona Sur Gran Buenos Aires' }
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: CONTACT_INFO.whatsappSchemaTel,
            contactType: 'sales',
            availableLanguage: ['Spanish'],
            areaServed: 'AR',
            contactOption: 'WhatsApp Comercial y Presupuestos'
          },
          {
            '@type': 'ContactPoint',
            telephone: CONTACT_INFO.tollFreeSchemaTel,
            contactType: 'customer service',
            availableLanguage: ['Spanish'],
            areaServed: 'AR',
            contactOption: 'TollFree'
          }
        ],
        department: [
          {
            '@type': 'LocalBusiness',
            '@id': `${SITE_URL}/#oficina-hudson`,
            name: SEDES.oficinaComercial.nombre,
            telephone: CONTACT_INFO.whatsappSchemaTel,
            openingHours: SEDES.oficinaComercial.horario,
            address: {
              '@type': 'PostalAddress',
              streetAddress: `${SEDES.oficinaComercial.edificio}, ${SEDES.oficinaComercial.calle}`,
              addressLocality: SEDES.oficinaComercial.localidad,
              addressRegion: SEDES.oficinaComercial.provincia,
              postalCode: SEDES.oficinaComercial.codigoPostal,
              addressCountry: SEDES.oficinaComercial.pais
            }
          },
          {
            '@type': 'LocalBusiness',
            '@id': `${SITE_URL}/#planta-pitec`,
            name: SEDES.plantaIndustrial.nombre,
            telephone: CONTACT_INFO.whatsappSchemaTel,
            address: {
              '@type': 'PostalAddress',
              streetAddress: SEDES.plantaIndustrial.predio,
              addressLocality: SEDES.plantaIndustrial.localidad,
              addressRegion: SEDES.plantaIndustrial.provincia,
              postalCode: SEDES.plantaIndustrial.codigoPostal,
              addressCountry: SEDES.plantaIndustrial.pais
            }
          }
        ],
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: CONTACT_INFO.googleRating,
          reviewCount: String(CONTACT_INFO.googleReviewsCount),
          bestRating: '5',
          worstRating: '1'
        },
        knowsAbout: [
          'Hormigón Elaborado H8 a H47',
          'Bombeo de Hormigón con Bomba Pluma y Arrastre',
          'Ensayos de Compresión de Hormigón IRAM 1524 e IRAM 1546 (DAROM LAB)',
          'Estudio Geotécnico CIRSOC 401 y Movimiento de Suelos',
          'Pisos Industriales de Alta Resistencia DRM 360',
          'Abastecimiento por Volumen y Acopio de Materiales Gruesos de Construcción',
          ...certifications
        ],
        sameAs: [
          'https://www.facebook.com/DAROMSRL',
          'https://www.instagram.com/daromsa/',
          'https://www.youtube.com/watch?v=--7y8f63ZPk'
        ]
      }
    ]
  };
}