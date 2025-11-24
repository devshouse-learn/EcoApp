// Base de datos de productos con códigos de barras
// Formato: { barcode, nombre, tipo, canasto, puntos, impacto }

export const PRODUCTS_DATABASE = [
  // BEBIDAS
  {
    barcode: "5001431001000",
    nombre: "Coca-Cola 500ml",
    tipo: "bebida",
    canasto: "amarillo",
    categoria: "plástico",
    puntos: 5,
    impacto: "Botella PET reciclable"
  },
  {
    barcode: "5006927024800",
    nombre: "Jugo Natural 1L",
    tipo: "bebida",
    canasto: "amarillo",
    categoria: "plástico",
    puntos: 8,
    impacto: "Envase de plástico reciclable"
  },
  {
    barcode: "5900951004559",
    nombre: "Cerveza Heineken",
    tipo: "bebida",
    canasto: "verde",
    categoria: "vidrio",
    puntos: 10,
    impacto: "Botella de vidrio reutilizable"
  },
  
  // ALIMENTOS
  {
    barcode: "5000112122401",
    nombre: "Galletas Oreo",
    tipo: "alimento",
    canasto: "gris",
    categoria: "no-reciclable",
    puntos: 2,
    impacto: "Envoltura de papel"
  },
  {
    barcode: "5000112101707",
    nombre: "Leche entera 1L",
    tipo: "alimento",
    canasto: "amarillo",
    categoria: "plástico",
    puntos: 7,
    impacto: "Tetrabrik reciclable"
  },
  {
    barcode: "5014100001013",
    nombre: "Yogur natural",
    tipo: "alimento",
    canasto: "amarillo",
    categoria: "plástico",
    puntos: 6,
    impacto: "Vasito plástico reciclable"
  },
  
  // ELECTRÓNICOS
  {
    barcode: "0885909050099",
    nombre: "Batería AA Energizer",
    tipo: "electronico",
    canasto: "rojo",
    categoria: "electrónico",
    puntos: 15,
    impacto: "Batería recargable - Alto impacto"
  },
  {
    barcode: "0074183007419",
    nombre: "Cable USB",
    tipo: "electronico",
    canasto: "rojo",
    categoria: "electrónico",
    puntos: 12,
    impacto: "Cable electrónico reciclable"
  },
  
  // HIGIENE
  {
    barcode: "5060063500070",
    nombre: "Jabón líquido",
    tipo: "higiene",
    canasto: "amarillo",
    categoria: "plástico",
    puntos: 5,
    impacto: "Botella plástica reciclable"
  },
  {
    barcode: "5000231004789",
    nombre: "Papel higiénico",
    tipo: "higiene",
    canasto: "marrón",
    categoria: "orgánico",
    puntos: 3,
    impacto: "Residuo biodegradable"
  }
];

// Tipos de canasto y su significado
export const BASKET_TYPES = {
  amarillo: {
    nombre: "AMARILLO - Plástico",
    descripcion: "Botellas, bolsas, envases plásticos",
    color: "#FFD700",
    ejemplos: ["Botellas de PET", "Bolsas plásticas", "Envases de comida"]
  },
  verde: {
    nombre: "VERDE - Vidrio",
    descripcion: "Botellas de vidrio, frascos",
    color: "#2ecc71",
    ejemplos: ["Botellas de cerveza", "Frascos de vidrio", "Vasos de vidrio"]
  },
  rojo: {
    nombre: "ROJO - Electrónico",
    descripcion: "Baterías, cables, aparatos electrónicos",
    color: "#e74c3c",
    ejemplos: ["Baterías", "Cables", "Componentes electrónicos"]
  },
  marrón: {
    nombre: "MARRÓN - Orgánico",
    descripcion: "Restos de comida, papel, madera",
    color: "#8B4513",
    ejemplos: ["Papel higiénico", "Restos de comida", "Bolsas de papel"]
  },
  gris: {
    nombre: "GRIS - No reciclable",
    descripcion: "Residuos que no se pueden reciclar",
    color: "#808080",
    ejemplos: ["Envoltorios mixtos", "Materiales contaminados"]
  }
};

// Búsqueda por código de barras
export const findProductByBarcode = (barcode) => {
  return PRODUCTS_DATABASE.find(p => p.barcode === barcode);
};

// Obtener recomendación de canasto
export const getBasketRecommendation = (producto) => {
  if (!producto) return null;
  const basket = BASKET_TYPES[producto.canasto];
  return {
    ...basket,
    puntos: producto.puntos,
    impacto: producto.impacto
  };
};
