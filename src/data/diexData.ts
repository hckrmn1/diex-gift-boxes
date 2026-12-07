export interface BoxProduct {
  id: string;
  nombre: string;
  subtitulo: string;
  precioBs: number;
  empaque: string;
  segmento: "Para Regalar" | "Corporativo / Sindicatos" | "Edición Especial";
  badge: string;
  colorFondo: string;
  colorAcento: string;
  productos: string[];
  incluyeQR: string;
}

export interface DedicatoriaMuestra {
  id: string;
  tipo: "B2C" | "B2B";
  remitente: string;
  destinatario: string;
  cargoOInstitucion?: string;
  box: string;
  mensaje: string;
  mediaUrl?: string;
  fecha: string;
  estado: "Pendiente QR" | "QR Generado";
}

export const WHATSAPP_NUMBER = "59170000000"; // Reemplazar con el número oficial de WhatsApp Business de DIEX

export const BOXES_CATALOGO: BoxProduct[] = [
  {
    id: "tarde-de-cafe",
    nombre: "Box Tarde de Café",
    subtitulo: "Opción Accesible · Calidez Paceña",
    precioBs: 60,
    empaque: "Tote Bag de tocuyo o lona con arte temático reutilizable",
    segmento: "Para Regalar",
    badge: "Más pedido",
    colorFondo: "#EFE4D4",
    colorAcento: "#B86B43",
    productos: [
      "Café molido de altura de Caranavi",
      "Galletas artesanales o surtidas",
      "Miel pura de los valles",
      "Taza de cerámica o jarro enlozado",
    ],
    incluyeQR: "Tarjeta QR con dedicatoria escrita y música ambiental",
  },
  {
    id: "noche-de-brindis",
    nombre: "Box Noche de Brindis",
    subtitulo: "Opción Media · Elegancia con Visor",
    precioBs: 100,
    empaque: "Caja de cartón kraft troquelada reforzada con visor panorámico",
    segmento: "Para Regalar",
    badge: "Ideal Regalo",
    colorFondo: "#E7DFD1",
    colorAcento: "#233827",
    productos: [
      "Vino de altura (Tarija/Camargo) o sidra tradicional",
      "Quesos maduros seleccionados",
      "Almendras benianas y nueces",
      "Aceitunas y chocolates Breick / El Ceibo",
    ],
    incluyeQR: "Tarjeta QR animada con mensaje y saludo multimedia",
  },
  {
    id: "premium-jaba",
    nombre: "Box Jaba Artesanal",
    subtitulo: "Opción Premium · Distinción Total",
    precioBs: 150,
    empaque: "Caja de madera tipo jaba artesanal reutilizable con viruta protectora",
    segmento: "Edición Especial",
    badge: "Premium",
    colorFondo: "#DFD4C3",
    colorAcento: "#C89B54",
    productos: [
      "Vino de reserva o café gourmet de exportación",
      "Chocolates El Ceibo / Ferrero / Garoto",
      "Mix de frutos secos y miel orgánica",
      "Panetón tradicional o galletas importadas",
    ],
    incluyeQR: "Tarjeta QR con video/audio personalizado en Vercel",
  },
  {
    id: "saludable-vital",
    nombre: "Box Saludable & Vital",
    subtitulo: "Opción Media · Bienestar Andino",
    precioBs: 100,
    empaque: "Caja kraft con visor panorámico o Tote Bag reforzada",
    segmento: "Para Regalar",
    badge: "Natural",
    colorFondo: "#E6ECE4",
    colorAcento: "#233827",
    productos: [
      "Infusiones de hierbas andinas",
      "Mermelada artesanal sin azúcar",
      "Galletas de avena y quinua real",
      "Mix de frutos secos seleccionados",
    ],
    incluyeQR: "Tarjeta QR animada con dedicatoria personalizada",
  },
  {
    id: "despensa-andina",
    nombre: "Box Despensa Andina",
    subtitulo: "Lotes Corporativos · Sindicatos y Colegios",
    precioBs: 120,
    empaque: "Jaba de madera o Tote Bag de lona con logo gremial",
    segmento: "Corporativo / Sindicatos",
    badge: "Cotización Grupal",
    colorFondo: "#ECE2D0",
    colorAcento: "#B86B43",
    productos: [
      "Quinua real embolsada al vacío",
      "Café de altura y galletas tradicionales",
      "Mermelada artesanal y aceite en envase de vidrio",
      "Opción de factura SIAT o recibo con retención",
    ],
    incluyeQR: "Tarjeta QR institucional con saludo de Directiva/Gerencia",
  },
];

export const MUESTRAS_DEDICATORIAS: DedicatoriaMuestra[] = [
  {
    id: "demo-b2c-1",
    tipo: "B2C",
    remitente: "Camila y Mateo (desde Madrid)",
    destinatario: "Papá — Don Carlos Mendoza",
    box: "Box Jaba Artesanal (Bs 150)",
    mensaje:
      "Aunque estemos a miles de kilómetros de La Paz, queríamos que sientas nuestro abrazo en este día. ¡Disfruta tu café de Caranavi y tu vino tarijeño!",
    mediaUrl: "Audio: Saludo familiar (0:42)",
    fecha: "2026-12-06",
    estado: "QR Generado",
  },
  {
    id: "demo-b2b-1",
    tipo: "B2B",
    remitente: "Directorio — Colegio de Abogados de La Paz",
    destinatario: "Afiliados y Personal Administrativo",
    cargoOInstitucion: "Secretaría de Bienestar Social",
    box: "Box Noche de Brindis (Bs 100)",
    mensaje:
      "Reconocemos su compromiso, ética y dedicación durante toda la gestión. Reciban este presente institucional con nuestro más alto aprecio.",
    mediaUrl: "Video institucional de Presidencia",
    fecha: "2026-12-06",
    estado: "QR Generado",
  },
];

export const ZONAS_DELIVERY = [
  {
    zona: "Zonas Centrales",
    detalle: "Centro, Sopocachi, Miraflores",
    tarifa: "Bs 15",
    tiempo: "Entrega programada en moto/courier",
  },
  {
    zona: "Distancias Mayores",
    detalle: "Zona Sur y traslados interurbanos a El Alto",
    tarifa: "Bs 25",
    tiempo: "Ruta optimizada por pisos altitudinales",
  },
  {
    zona: "Lotes Corporativos (50 - 500 u.)",
    detalle: "Sede sindical, colegio profesional o empresa",
    tarifa: "Coordinado",
    tiempo: "Vehículo cerrado propio de los socios",
  },
];
