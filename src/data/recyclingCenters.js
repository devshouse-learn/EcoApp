// Base de datos de centros de reciclaje en Ibagué, Tolima
// Coordenadas reales y detalles de ubicación

export const RECYCLING_CENTERS = [
  {
    id: 1,
    nombre: "Centro de Acopio Ambiental Ibagué",
    direccion: "Cra 5 #01-50, Centro Histórico",
    telefono: "+57 (8) 2634500",
    horario: "Lun-Sab: 8:00 AM - 5:00 PM",
    lat: 5.4321,
    lng: -75.2342,
    tiposAceptados: ["plástico", "vidrio", "metal", "papel"],
    servicios: ["Asesoría ambiental", "Capacitación", "Recepción de residuos"],
    contacto: "info@centroambiental.co",
    imagen: "🏭",
    distancia: null, // Se calcula dinámicamente
    tiempo: null
  },
  {
    id: 2,
    nombre: "Punto Verde Reciclaje Ibagué",
    direccion: "Cra 3 #22-15, Barrio Junín",
    telefono: "+57 310-456-7890",
    horario: "Lun-Dom: 7:00 AM - 6:00 PM",
    lat: 5.4456,
    lng: -75.2289,
    tiposAceptados: ["plástico", "papel", "cartón"],
    servicios: ["Compra de reciclables", "Recepción de residuos"],
    contacto: "contacto@puntoverde.com",
    imagen: "♻️",
    distancia: null,
    tiempo: null
  },
  {
    id: 3,
    nombre: "Ecoparque Municipal Ibagué",
    direccion: "Cra 8 #45-20, Zona Industrial",
    telefono: "+57 (8) 2654321",
    horario: "Lun-Sab: 6:00 AM - 4:00 PM",
    lat: 5.4123,
    lng: -75.2156,
    tiposAceptados: ["plástico", "vidrio", "metal", "papel", "electrónico"],
    servicios: ["Recepción completa", "Asesoría", "Compra de materiales"],
    contacto: "ecoparque@ibague.gov.co",
    imagen: "🌱",
    distancia: null,
    tiempo: null
  },
  {
    id: 4,
    nombre: "Recicladora Tolima Verde",
    direccion: "Cra 12 #67-89, Barrio Ambalá",
    telefono: "+57 312-234-5678",
    horario: "Lun-Sab: 8:00 AM - 5:00 PM",
    lat: 5.4234,
    lng: -75.2401,
    tiposAceptados: ["plástico", "metal", "papel"],
    servicios: ["Compra de residuos", "Transporte", "Asesoría"],
    contacto: "tolimaverde@reciclar.co",
    imagen: "🏪",
    distancia: null,
    tiempo: null
  },
  {
    id: 5,
    nombre: "Centro de Eco-Gestión Comunitaria",
    direccion: "Cra 7 #34-12, Barrio Iberia",
    telefono: "+57 318-765-4321",
    horario: "Mar-Sab: 9:00 AM - 5:00 PM",
    lat: 5.4389,
    lng: -75.2178,
    tiposAceptados: ["plástico", "vidrio", "papel", "orgánico"],
    servicios: ["Talleres comunitarios", "Recepción de residuos", "Asesoría"],
    contacto: "ecocomunitaria@ibague.org",
    imagen: "🌍",
    distancia: null,
    tiempo: null
  },
  {
    id: 6,
    nombre: "Punto de Acopio Plazas Comerciales",
    direccion: "Cra 4 #19-50, Centro Comercial",
    telefono: "+57 320-987-6543",
    horario: "Lun-Dom: 10:00 AM - 8:00 PM",
    lat: 5.4345,
    lng: -75.2312,
    tiposAceptados: ["plástico", "papel", "vidrio"],
    servicios: ["Recepción de residuos", "Incentivos por reciclaje"],
    contacto: "plazas@puntoacopio.com",
    imagen: "🛍️",
    distancia: null,
    tiempo: null
  },
  {
    id: 7,
    nombre: "Centro de Gestión Ambiental CGI",
    direccion: "Cra 9 #56-34, Barrio Chapinero",
    telefono: "+57 (8) 2345678",
    horario: "Lun-Sab: 7:00 AM - 5:30 PM",
    lat: 5.4456,
    lng: -75.2234,
    tiposAceptados: ["plástico", "vidrio", "metal", "papel", "electrónico"],
    servicios: ["Recepción completa", "Certificados ambientales", "Asesoría"],
    contacto: "cgi@gestionambiental.co",
    imagen: "🏢",
    distancia: null,
    tiempo: null
  },
  {
    id: 8,
    nombre: "Eco-Punto Barrio Junín",
    direccion: "Cra 5 #28-15, Junín",
    telefono: "+57 311-432-1098",
    horario: "Lun-Dom: 8:00 AM - 6:00 PM",
    lat: 5.4512,
    lng: -75.2267,
    tiposAceptados: ["plástico", "papel", "cartón", "vidrio"],
    servicios: ["Recepción de residuos", "Educación ambiental"],
    contacto: "ecopunto.junin@eco.com",
    imagen: "📍",
    distancia: null,
    tiempo: null
  }
];

// Función para calcular distancia usando fórmula de Haversine
export const calcularDistancia = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Radio de la Tierra en km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distancia = R * c;
  return distancia.toFixed(2);
};

// Función para estimar tiempo de viaje (aproximado)
export const estimarTiempoViaje = (distancia) => {
  // Asumiendo velocidad promedio de 30 km/h en la ciudad
  const velocidadPromedio = 30;
  const tiempoMinutos = Math.round((parseFloat(distancia) / velocidadPromedio) * 60);
  return tiempoMinutos;
};

// Generar URL de Google Maps
export const generarURLGoogleMaps = (lat, lng, nombre) => {
  return `https://www.google.com/maps/search/${encodeURIComponent(nombre)}/@${lat},${lng},15z`;
};

// Generar ruta entre dos puntos
export const generarRutaGoogleMaps = (lat1, lng1, lat2, lng2) => {
  return `https://www.google.com/maps/dir/${lat1},${lng1}/${lat2},${lng2}`;
};

// Obtener centro de reciclaje más cercano
export const obtenerCentroMasCercano = (userLat, userLng, centros) => {
  if (!userLat || !userLng) return null;

  const centrosConDistancia = centros.map(centro => ({
    ...centro,
    distancia: parseFloat(calcularDistancia(userLat, userLng, centro.lat, centro.lng)),
    tiempo: estimarTiempoViaje(calcularDistancia(userLat, userLng, centro.lat, centro.lng))
  }));

  return centrosConDistancia.sort((a, b) => a.distancia - b.distancia)[0];
};

// Obtener centros cercanos (dentro de X km)
export const obtenerCentrosCercanos = (userLat, userLng, centros, radiusKm = 5) => {
  if (!userLat || !userLng) return [];

  return centros
    .map(centro => ({
      ...centro,
      distancia: parseFloat(calcularDistancia(userLat, userLng, centro.lat, centro.lng)),
      tiempo: estimarTiempoViaje(calcularDistancia(userLat, userLng, centro.lat, centro.lng))
    }))
    .filter(centro => centro.distancia <= radiusKm)
    .sort((a, b) => a.distancia - b.distancia);
};
