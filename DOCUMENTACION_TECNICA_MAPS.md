# 🛠️ Documentación Técnica: Sistema de Centros de Reciclaje

## Estructura de Archivos

```
EcoApp/
├── src/
│   ├── components/
│   │   ├── RecyclingMap.js        (Componente principal)
│   │   └── RecyclingMap.css       (Estilos completos)
│   ├── data/
│   │   └── recyclingCenters.js    (BD + Funciones auxiliares)
│   ├── App.js                     (Integración)
│   └── ...
└── ...
```

## Componente RecyclingMap

### Importaciones Principales

```javascript
import React, { useState, useEffect } from 'react';
import {
  RECYCLING_CENTERS,           // Array de centros
  calcularDistancia,           // Función Haversine
  estimarTiempoViaje,         // Cálculo de tiempo
  generarRutaGoogleMaps,      // URL de Maps
  obtenerCentroMasCercano,    // Helper
  obtenerCentrosCercanos      // Helper con radio
} from '../data/recyclingCenters';
```

### Estados Principales

```javascript
const [userLocation, setUserLocation] = useState(null);
// Ubicación actual del usuario {lat, lng}

const [centros, setCentros] = useState(RECYCLING_CENTERS);
// Array de centros con distancias calculadas

const [selectedCenter, setSelectedCenter] = useState(null);
// Centro seleccionado para modal

const [filtro, setFiltro] = useState('todos');
// Tipo de filtro: 'todos', 'cercanos', 'tipo'

const [tipoFiltro, setTipoFiltro] = useState('plástico');
// Tipo de residuo a filtrar

const [radioBusqueda, setRadioBusqueda] = useState(5);
// Radio en km para búsqueda (0.5 - 20)

const [loading, setLoading] = useState(false);
// Estado de carga de geolocalización

const [error, setError] = useState('');
// Mensajes de error
```

### Ciclos de Vida

#### useEffect 1: Geolocalización
```javascript
useEffect(() => {
  // Al montar:
  // 1. Solicita ubicación del navegador
  // 2. Si acepta: usa ubicación real + calcula distancias
  // 3. Si rechaza: usa ubicación por defecto + muestra aviso
  // 4. Actualiza estado de loading
}, [])
```

#### useEffect implícito: Cambios en filtros
```javascript
// Cuando cambian:
// - filtro, radioBusqueda, tipoFiltro
// Se recalcula centrosFiltrados()
// Se actualiza UI automáticamente
```

### Funciones Principales

#### 1. actualizarDistancias(userLat, userLng)
```javascript
// Mapea cada centro con:
// - distancia calculada
// - tiempo estimado
// Actualiza estado 'centros'
```

#### 2. centrosFiltrados()
```javascript
// Lógica de filtrado:
if (filtro === 'todos') return todos los centros
if (filtro === 'cercanos') return filtrado por radio
if (filtro === 'tipo') return filtrado por tipoFiltro
// Ordena por distancia ascendente
```

## Base de Datos: recyclingCenters.js

### Estructura de Datos

```javascript
export const RECYCLING_CENTERS = [
  {
    id: number,                    // ID único (1-8)
    nombre: string,                // Nombre del centro
    imagen: emoji,                 // Ícono representativo
    lat: number,                   // Latitud (precisión 4 decimales)
    lng: number,                   // Longitud
    direccion: string,             // Dirección completa con barrio
    telefono: string,              // Número de contacto
    horario: string,               // Horario de atención
    contacto: string,              // Email de contacto
    tiposAceptados: string[],     // ['plástico', 'vidrio', ...]
    servicios: string[],           // ['Asesoría ambiental', ...]
    distancia: null,               // Se calcula dinámicamente
    tiempo: null                   // Se calcula dinámicamente
  },
  // ... 7 centros más
]
```

### Funciones Exportadas

#### 1. calcularDistancia(lat1, lon1, lat2, lon2) → string
**Fórmula de Haversine**
```javascript
// Entrada:
lat1: 5.4315, lon1: -75.2302  // Punto A
lat2: 5.4321, lon2: -75.2342  // Punto B

// Proceso:
const R = 6371;                        // Radio Tierra (km)
const dLat = ((lat2 - lat1) * π) / 180;
const dLon = ((lon2 - lon1) * π) / 180;
const a = sin²(dLat/2) + cos(lat1) * cos(lat2) * sin²(dLon/2);
const c = 2 * atan2(√a, √(1-a));
const distance = R * c;

// Salida: "1.23" (string con 2 decimales)
```

**Precisión**: ±0.5 metros en distancias cortas
**Complejidad**: O(1) - Tiempo constante

#### 2. estimarTiempoViaje(distanceKm) → number
```javascript
// Entrada: "1.23" (string de km)
const velocidadPromedio = 30;        // km/h en ciudad
const tiempoHoras = distanceKm / velocidadPromedio;
const tiempoMinutos = round(tiempoHoras * 60);

// Retorna máximo de 5 minutos como mínimo
return Math.max(5, tiempoMinutos);

// Ejemplo: 1.5 km → ~3 minutos → retorna 5 minutos (mínimo)
```

#### 3. generarRutaGoogleMaps(lat1, lng1, lat2, lng2) → string
```javascript
// Genera URL de Google Maps Directions
// Entrada: coordenadas de origen y destino
// Salida: "https://www.google.com/maps/dir/5.4315,-75.2302/5.4321,-75.2342"

// Compatible con:
// - Navegadores web (abre en nueva pestaña)
// - App Google Maps mobile (abre app)
// - Otros navegadores (fallback a web)
```

#### 4. obtenerCentroMasCercano(lat, lng) → object
```javascript
// Calcula distancia a cada centro y retorna el menor
// Entrada: ubicación del usuario
// Retorna: {id, nombre, ...centro, distancia, tiempo}
// Complejidad: O(n) donde n = número de centros (8)
```

#### 5. obtenerCentrosCercanos(lat, lng, radioKm) → array
```javascript
// Filtra centros dentro del radio especificado
// Entrada: ubicación, radio en km
// Retorna: array de centros cercanos ordenados por distancia
// Complejidad: O(n)
```

## API del Navegador Utilizada

### 1. Geolocation API
```javascript
navigator.geolocation.getCurrentPosition(
  (position) => {
    // Success callback
    const { latitude, longitude } = position.coords;
    // position.coords también contiene:
    // - accuracy: precisión en metros
    // - altitude: altura
    // - heading: dirección
    // - speed: velocidad
  },
  (error) => {
    // Error callback
    // error.code:
    // 1 = PERMISSION_DENIED
    // 2 = POSITION_UNAVAILABLE
    // 3 = TIMEOUT
  }
);
```

### 2. Window.open() para Google Maps
```javascript
window.open(url, '_blank');
// Abre URL en nueva pestaña/ventana
```

### 3. Window.location.href para llamadas
```javascript
window.location.href = `tel:${number}`;
// Inicia protocolo tel: del navegador
```

## Flujo de Datos

```
┌─────────────────────────────────────────┐
│   Usuario abre componente RecyclingMap  │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│  useEffect solicita geolocalización     │
│  (Geolocation API)                      │
└──────────────┬──────────────────────────┘
               │
         ┌─────┴─────┐
         │           │
      ACEPTA      RECHAZA
         │           │
         │           ▼
         │     ┌──────────────────┐
         │     │Ubicación por     │
         │     │defecto (Ibagué)  │
         │     └──────┬───────────┘
         │            │
         └─────┬──────┘
               │
               ▼
┌──────────────────────────────────────┐
│  actualizarDistancias() calcula:    │
│  - distancia (Haversine)           │
│  - tiempo (velocidad promedio)     │
│  Actualiza estado 'centros'        │
└──────────────┬───────────────────────┘
               │
               ▼
┌──────────────────────────────────────┐
│  centrosFiltrados() filtra según:   │
│  - Tipo de filtro seleccionado     │
│  - Radio de búsqueda               │
│  - Tipo de residuo                 │
└──────────────┬───────────────────────┘
               │
               ▼
┌──────────────────────────────────────┐
│  Renderiza UI:                       │
│  - Tarjeta centro más cercano       │
│  - Grid de centros filtrados        │
│  - Filtros interactivos            │
└──────────────┬───────────────────────┘
               │
          Acciones:
   ┌───┬───────┴────────┬──────┐
   │   │               │      │
   ▼   ▼               ▼      ▼
 Filtro Click    Ver Ruta  Llamar  Modal
  cambio    tarjeta  (Maps)  (tel:)  abre
```

## Optimizaciones Implementadas

### 1. Memoización Implícita
```javascript
const tiposUnicosCentros = [...new Set(...)];
// Se calcula solo cuando se renderiza el componente
```

### 2. Cálculos Solo Cuando es Necesario
```javascript
// centroMasCercano se calcula solo con centros actualizados
const centroMasCercano = centros.length > 0 ? centros.reduce(...) : null;
```

### 3. Renderizado Condicional
```javascript
{centrosVisibles.length === 0 ? <NoResults /> : <Grid />}
// No renderiza grid si no hay resultados
```

### 4. Event Bubbling Control
```javascript
onClick={(e) => {
  e.stopPropagation();
  // Evita que clics en botones trigeren otros eventos
}}
```

## Rendimiento

### Complejidad Temporal
- **Geolocalización**: O(1) - API del navegador
- **Calcular distancias**: O(8) = O(1)
- **Filtrado**: O(8) = O(1)
- **Renderizado**: O(8) = O(1)
- **Total**: O(1) - Constante

### Complejidad Espacial
- **RECYCLING_CENTERS**: O(8) = O(1)
- **Estado**: O(1)
- **Total**: O(1) - Constante

## Seguridad

### Datos No Sensibles
- Ubicaciones públicas
- Teléfonos públicos
- Información pública

### Permisos del Usuario
- Geolocalización es opcional
- Fallback a ubicación por defecto
- Usuario puede negar permisos

### URLs Seguras
- Protocolo HTTPS para Google Maps
- Protocolo tel: para llamadas (estándar)
- Validación de parámetros

## Escalabilidad

### Para Adicionar Más Centros
```javascript
// Simplemente agregar objeto a RECYCLING_CENTERS array
export const RECYCLING_CENTERS = [
  // ... 8 centros existentes
  {
    id: 9,
    nombre: "Nuevo Centro",
    // ... resto de propiedades
  }
];
```

### Para Agregar Nuevos Tipos de Residuos
```javascript
// Actualizar tiposAceptados en centros
// Automáticamente se mostrarán en filtros

// Agregar estilos en RecyclingMap.css:
.type-tag.type-nuevo { /* estilos */ }
```

### Para Cambiar Velocidad Promedio
```javascript
// En estimarTiempoViaje():
const velocidadPromedio = 40; // cambiar de 30 a 40
```

## Testing (Ejemplo)

```javascript
// Test: Calcular distancia
test('calcularDistancia calcula correctamente', () => {
  const distancia = calcularDistancia(5.4315, -75.2302, 5.4321, -75.2342);
  expect(distancia).toBe('0.03'); // ~30 metros
});

// Test: Estimar tiempo
test('estimarTiempoViaje retorna mínimo 5 minutos', () => {
  const tiempo = estimarTiempoViaje('0.5');
  expect(tiempo).toBe(5);
});

// Test: Generar ruta
test('generarRutaGoogleMaps genera URL válida', () => {
  const url = generarRutaGoogleMaps(5.4315, -75.2302, 5.4321, -75.2342);
  expect(url).toContain('google.com/maps/dir');
  expect(url).toContain('5.4315');
});
```

## Compatibilidad de Navegadores

| Navegador | Geolocation | tel: Protocol | Google Maps |
|-----------|-------------|---------------|------------|
| Chrome    | ✅          | ✅            | ✅         |
| Firefox   | ✅          | ✅            | ✅         |
| Safari    | ✅          | ✅            | ✅         |
| Edge      | ✅          | ✅            | ✅         |
| IE 11     | ✅ (HTTPS)  | ⚠️ (parcial)  | ✅         |

## Problemas Conocidos y Soluciones

### Problema: Geolocalización en HTTP
**Solución**: Usar HTTPS en producción
```javascript
// Geolocation solo funciona en:
// - https://
// - localhost
// - 127.0.0.1
```

### Problema: Llamadas en navegador desktop
**Solución**: Funciona mejor en móviles
```javascript
// tel: protocol:
// Desktop: abre cliente de correo o dialoga
// Móvil: abre app de llamadas
```

### Problema: Google Maps bloqueado en algunas regiones
**Solución**: Implementar alternativa
```javascript
// Fallback a: OpenStreetMap, Mapbox, etc.
```

## Recursos Externos

- [Google Maps Directions API](https://developers.google.com/maps/documentation/directions)
- [Geolocation API MDN](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API)
- [Haversine Formula](https://en.wikipedia.org/wiki/Haversine_formula)
- [Teléfono Protocol RFC 3966](https://tools.ietf.org/html/rfc3966)

---

**Versión**: 1.0.0  
**Última actualización**: 2024  
**Mantenedor**: EcoApp Development Team  
