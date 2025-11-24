# 🌍 EcoApp - Sostenibilidad Ambiental

Una aplicación innovadora para rastrear tu consumo de recursos, completar desafíos ambientales y ganar recompensas ecológicas.

## ✨ Características Principales

### 📊 Dashboard Inteligente
- **Resumen Diario**: Ve tu consumo en tiempo real
- **Estadísticas Detalladas**: Plástico, agua y energía por día/mes
- **Huella de Carbono**: Calcula tu impacto ambiental
- **Niveles y Logros**: Sube de nivel completando desafíos

### 📈 Registro Diario de Consumo
- Registra fácilmente:
  - 🔺 Plástico usado (kg)
  - 💧 Agua consumida (litros)
  - ⚡ Energía utilizada (kWh)
- Seguimiento automático de huella de carbono
- Estadísticas mensuales comparativas

### 🔍 Escaneo de Códigos de Barras
- Escanea productos para saber dónde reciclarlos
- Base de datos con 10+ productos de ejemplo
- Clasificación automática por color de canasto:
  - 🟡 **Amarillo**: Plástico
  - 🟢 **Verde**: Vidrio
  - 🔴 **Rojo**: Electrónicos
  - 🟤 **Marrón**: Orgánico
  - ⚫ **Gris**: No reciclable
- Gana puntos por cada producto reciclado correctamente

### 🎯 Desafíos Ambientales
- 8 desafíos variados con diferentes dificultades
- Desde "Día de baja energía" hasta "Maestro Ecológico"
- Gana 50-500 puntos por desafío completado
- Seguimiento de logros y milestones

### 🎁 Tienda de Recompensas
- Canjea puntos por increíbles premios:
  - Descuentos en tiendas eco-amigables
  - Plantar árboles en tu nombre
  - Botella reutilizable
  - Mochila ecológica
  - Y muchos más...
- Historial de recompensas canjeadas

### 👤 Autenticación Flexible
- Registro normal con email y contraseña
- Inicio de sesión para usuarios registrados
- Modo Invitado (sin necesidad de registrarse)
- Datos guardados en localStorage

## 🚀 Instalación

### Requisitos
- Node.js (v14 o superior)
- npm o yarn

### Pasos

1. **Navega a la carpeta del proyecto**
   ```bash
   cd /Users/macmini/Documents/Devshouse/EcoApp
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Inicia la aplicación**
   ```bash
   npm start
   ```

4. **Abre en tu navegador**
   ```
   http://localhost:3000
   ```

## 📚 Cómo Usar

### 1. Primer Inicio
- Elige entre **Registrarte**, **Iniciar Sesión** o **Continuar como Invitado**
- Si es invitado, tus datos se guardan temporalmente

### 2. Dashboard
- Ve tu nivel actual y progreso
- Consulta tus logros del mes
- Revisa estadísticas detalladas

### 3. Registrar Consumo
- Ingresa diariamente tu consumo de plástico, agua y energía
- Visualiza estadísticas en tiempo real
- Observa tu huella de carbono mensual

### 4. Escanear Productos
- Usa los códigos de ejemplo o ingresa tus propios códigos
- Descubre dónde reciclar cada producto
- Confirma que reciclaste para ganar puntos

### 5. Completar Desafíos
- Navega a la sección de Desafíos
- Elige uno que puedas completar
- Confirma su finalización para ganar puntos

### 6. Canjear Recompensas
- Ve a la Tienda de Recompensas
- Selecciona el premio que desees
- Canjea tus puntos

## 🎮 Códigos de Barras de Ejemplo

Prueba estos códigos para ver el sistema en acción:

| Código | Producto | Canasto |
|--------|----------|---------|
| 5001431001000 | Coca-Cola 500ml | Amarillo |
| 5006927024800 | Jugo Natural 1L | Amarillo |
| 5900951004559 | Cerveza Heineken | Verde |
| 5000112122401 | Galletas Oreo | Gris |
| 5000112101707 | Leche entera 1L | Amarillo |
| 5014100001013 | Yogur natural | Amarillo |

## 📊 Sistema de Puntos

- **Reciclaje**: 5-15 puntos por producto
- **Desafíos**: 50-500 puntos según dificultad
- **Recompensas**: 50-400 puntos para canjear
- **Niveles**: Cada 100 puntos subes de nivel

## 🏆 Niveles y Badges

| Nivel | Nombre | Emoji | Rango |
|-------|--------|-------|-------|
| 1 | Principiante | 🌱 | 0-99 pts |
| 2 | Aprendiz | 🌿 | 100-199 pts |
| 3 | Dedicado | 🌳 | 200-299 pts |
| 4 | Experto | 🏆 | 300-399 pts |
| 5+ | Maestro | 👑 | 400+ pts |

## 💾 Almacenamiento de Datos

- Todos los datos se guardan en **localStorage** del navegador
- Sincronización automática con cada acción
- Usuarios registrados: datos persistentes
- Modo Invitado: datos locales temporales

## 🛠️ Estructura del Proyecto

```
EcoApp/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Auth.js / Auth.css
│   │   ├── Navbar.js / Navbar.css
│   │   ├── Dashboard.js / Dashboard.css
│   │   ├── DailyTracker.js / DailyTracker.css
│   │   ├── BarcodeScanner.js / BarcodeScanner.css
│   │   ├── Challenges.js / Challenges.css
│   │   └── Rewards.js / Rewards.css
│   ├── context/
│   │   ├── AuthContext.js
│   │   └── EcoDataContext.js
│   ├── data/
│   │   └── products.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```

## 🔐 Privacidad y Seguridad

- Las contraseñas se almacenan en localStorage (para demostración)
- En producción, usar un backend seguro con Hash y JWT
- Los datos de usuario no se envían a servidores externos
- Funciona completamente offline

## 🌱 Impacto Ambiental

Cada acción en EcoApp contribuye a:
- ♻️ Educación sobre reciclaje
- 💧 Conciencia sobre consumo de agua
- ⚡ Reducción de uso de energía
- 🌍 Reducción de huella de carbono
- 🌳 Apoyo a iniciativas de reforestación

## 🚀 Funciones Futuras Planeadas

- [ ] Integración con APIs de reciclaje locales
- [ ] Leaderboard comunitario
- [ ] Sistema de referidos con recompensas
- [ ] Notificaciones y recordatorios
- [ ] Exportar datos a PDF
- [ ] Sincronización en la nube
- [ ] Modo oscuro

## 🤝 Contribuir

¿Tienes ideas para mejorar EcoApp? ¡Eres bienvenido!

## 📝 Licencia

Este proyecto está bajo licencia MIT - mira el archivo LICENSE para más detalles.

## 👨‍💻 Desarrollo

**Versión**: 1.0.0  
**Estado**: ✅ Completo y Funcional  
**Última actualización**: 24 de Noviembre 2024

---

**¡Gracias por usar EcoApp y ser parte del cambio ambiental! 🌍💚**
