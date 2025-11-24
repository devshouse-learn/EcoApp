# 🚀 Guía de Instalación y Despliegue - EcoApp v2.0

## Requisitos Previos

- **Node.js**: v14.0 o superior
- **npm**: v6.0 o superior
- **Navegador moderno**: Chrome, Firefox, Safari, Edge

## Instalación Local

### Paso 1: Clonar o Descargar el Proyecto

```bash
# Si tienes repositorio Git
git clone <repository-url>
cd EcoApp

# O simplemente asegúrate de estar en el directorio correcto
cd /Users/macmini/Documents/Devshouse/EcoApp
```

### Paso 2: Instalar Dependencias

```bash
npm install
```

Esto instalará todos los paquetes necesarios (React, React-DOM, React-Scripts).

### Paso 3: Iniciar el Servidor de Desarrollo

```bash
npm start
```

Esto:
- Compilará la aplicación
- Abrirá http://localhost:3000 automáticamente
- Habilitará hot-reload (cambios reflejados en tiempo real)
- Mostrará errores en consola

### Paso 4: Usar la Aplicación

1. Se abrirá automáticamente en tu navegador
2. Verás la pantalla de autenticación
3. Puedes:
   - Registrarte con un email y contraseña
   - Iniciar sesión si ya tienes cuenta
   - Entrar como invitado

### Paso 5: Acceder al Mapa de Centros

1. Después de autenticarte
2. Busca en el sidebar izquierdo
3. Haz clic en "🗺️ Centros de Reciclaje"
4. Autoriza geolocalización cuando se solicite

---

## Compilación para Producción

### Build Optimizado

```bash
npm run build
```

Esto:
- Compila todo a carpeta `build/`
- Minifica JavaScript y CSS
- Optimiza imágenes
- Genera source maps
- Listo para desplegar en cualquier servidor

### Carpeta `build/`

```
build/
├── index.html        (HTML principal)
├── static/
│   ├── css/         (CSS compilado y minificado)
│   ├── js/          (JavaScript compilado)
│   └── media/       (Imágenes y assets)
└── manifest.json    (Configuración PWA)
```

---

## Despliegue en Diferentes Plataformas

### Opción 1: Vercel (Recomendado)

**Pasos:**

1. Crea cuenta en https://vercel.com
2. Conecta tu repositorio GitHub
3. Vercel detectará automáticamente que es un proyecto React
4. Haz clic en "Deploy"
5. Tu app estará disponible en: `https://tu-nombre.vercel.app`

**Ventajas:**
- ✅ Deploy automático con git push
- ✅ HTTPS por defecto
- ✅ CDN global
- ✅ Gratis para proyectos públicos

### Opción 2: Netlify

**Pasos:**

1. Crea cuenta en https://netlify.com
2. Conecta repositorio o arrastra `build/`
3. Configura:
   - Build command: `npm run build`
   - Publish directory: `build`
4. Deploy automático

### Opción 3: Heroku

```bash
# Instalar Heroku CLI
npm install -g heroku

# Login
heroku login

# Crear app
heroku create mi-app-ecoapp

# Deploy
git push heroku main

# Ver logs
heroku logs --tail
```

### Opción 4: AWS S3 + CloudFront

```bash
# 1. Crear build
npm run build

# 2. Crear bucket S3 en AWS
# 3. Subir contenido de build/
# 4. Configurar CloudFront como CDN
# 5. Configurar dominios
```

### Opción 5: Servidor Propio (Apache/Nginx)

**Apache:**
```apache
# .htaccess
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

**Nginx:**
```nginx
server {
    listen 80;
    server_name ecoapp.com;

    location / {
        root /var/www/ecoapp/build;
        try_files $uri /index.html;
    }
}
```

---

## Configuración Post-Deploy

### Variables de Entorno

Crear archivo `.env` en raíz:

```env
# No es necesario para desarrollo local
# Pero si usas APIs, agrega aquí:
REACT_APP_API_URL=https://api.ecoapp.com
REACT_APP_GOOGLE_MAPS_KEY=tu_clave_aqui
```

### HTTPS (Recomendado)

Para geolocalización (navegador moderno requier HTTPS):

```bash
# Vercel y Netlify lo incluyen automáticamente
# Para servidor propio, usa Let's Encrypt:
sudo certbot certonly --webroot -w /var/www/ecoapp
```

### Configurar CORS (si hay backend)

En tu servidor backend:

```javascript
const cors = require('cors');
app.use(cors({
  origin: 'https://tu-dominio.com',
  credentials: true
}));
```

---

## Estructura de Archivos Final

```
EcoApp/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── manifest.json
│
├── src/
│   ├── components/
│   │   ├── Auth.js & Auth.css
│   │   ├── Navbar.js & Navbar.css
│   │   ├── Dashboard.js & Dashboard.css
│   │   ├── DailyTracker.js & DailyTracker.css
│   │   ├── BarcodeScanner.js & BarcodeScanner.css
│   │   ├── Challenges.js & Challenges.css
│   │   ├── Rewards.js & Rewards.css
│   │   └── RecyclingMap.js & RecyclingMap.css
│   │
│   ├── context/
│   │   ├── AuthContext.js
│   │   └── EcoDataContext.js
│   │
│   ├── data/
│   │   ├── products.js
│   │   └── recyclingCenters.js
│   │
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
│
├── build/               (Generado por npm run build)
├── node_modules/       (Dependencias)
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## Debugging y Troubleshooting

### Problema: Puerto 3000 ya en uso

```bash
# Opción 1: Usar otro puerto
PORT=3001 npm start

# Opción 2: Matar proceso en puerto 3000 (macOS/Linux)
lsof -ti:3000 | xargs kill -9

# Opción 3: En Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Problema: Geolocalización no funciona

```
Soluciones:
1. Verificar que estés en HTTPS (o localhost)
2. Comprobar permisos del navegador
3. Usar ubicación por defecto (Centro de Ibagué)
4. Usar navegador compatible (Chrome, Firefox, Safari, Edge)
```

### Problema: Estilos CSS no se cargan

```bash
# Solución: Clear cache
rm -rf node_modules/.cache
npm start
```

### Problema: Módulos no encontrados

```bash
# Solución: Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
npm start
```

---

## Optimización para Producción

### 1. Minimizar Bundle

```bash
# Analizar tamaño del bundle
npm install -g source-map-explorer
source-map-explorer 'build/static/js/*.js'
```

### 2. Implementar Code Splitting

```javascript
// En App.js, importar dinámicamente
const RecyclingMap = React.lazy(() => import('./components/RecyclingMap'));

// Con Suspense
<Suspense fallback={<Loading />}>
  <RecyclingMap />
</Suspense>
```

### 3. Progressive Web App (PWA)

```json
{
  "name": "EcoApp",
  "short_name": "EcoApp",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#667eea"
}
```

### 4. Caché de Navegador

```javascript
// Service Worker (generado automáticamente)
// Cachea assets y permite funcionar offline
```

---

## Monitoreo en Producción

### Herramientas Recomendadas

**Errores:**
- Sentry.io (monitoreo de errores)
- Rollbar (tracking de issues)

**Performance:**
- Google Analytics
- Datadog
- New Relic

**Uptime:**
- UptimeRobot
- StatusPage.io

---

## Actualización de Dependencias

```bash
# Ver dependencias desactualizado
npm outdated

# Actualizar todas
npm update

# Actualizar específica
npm install react@latest

# Actualizar mayor versión
npm install -g npm-check-updates
ncu -u
```

---

## Backup y Recuperación

```bash
# Backup de base de datos (LocalStorage exportado)
# 1. Abrir DevTools (F12)
# 2. Console → localStorage
# 3. Copiar JSON
# 4. Guardar en archivo de backup

# Restaurar
localStorage.setItem('key', 'value');
```

---

## Seguridad en Producción

### Checklist

- [x] HTTPS habilitado
- [x] CORS configurado correctamente
- [x] Headers de seguridad:
  ```javascript
  app.use(helmet());  // Si tienes backend
  ```
- [x] Rate limiting configurado
- [x] Validación de entrada
- [x] Sanitización de datos
- [x] Dependencias actualizadas
- [x] No exponer variables sensibles

### Auditoría

```bash
npm audit

# Arreglar vulnerabilidades conocidas
npm audit fix

# Auditoría más profunda
npm audit --audit-level=moderate
```

---

## Performance Checklist

```
Antes de Desplegar:
□ npm run build compila sin errores
□ npm test pasa todos los tests (si hay)
□ Build size < 500KB (sin dependencies)
□ Lighthouse score > 80
□ Responsive en móvil
□ Funciona sin JavaScript (base)
□ Accesibilidad: WCAG AA
□ SEO optimizado
```

---

## FAQ

### ¿Necesito Node.js después de desplegar?

**No.** Node.js solo es necesario para desarrollo. El build genera HTML/CSS/JS estáticos.

### ¿Funcionará sin internet?

**Parcialmente.** Con Service Workers habilitado, muchas características funcionan offline usando datos en caché.

### ¿Cuánto cuesta desplegar?

- **Vercel/Netlify**: Gratis (hasta ciertos límites)
- **AWS**: Depende del uso, típicamente $5-20/mes
- **Servidor propio**: Costo del servidor + dominio

### ¿Puedo usar localhost sin npm?

**Sí**, si tienes servidor local:
```bash
# Python 3
python -m http.server 8000

# Node.js (http-server)
npx http-server build
```

### ¿Cómo actualizar después de desplegar?

**Git Push Automático:**
```bash
git add .
git commit -m "actualización"
git push origin main
# Vercel/Netlify se actualiza automáticamente
```

---

## Contacto y Soporte

- **Documentación**: Ver archivos .md en raíz
- **Issues**: Abrir issue en GitHub
- **Discusiones**: GitHub Discussions
- **Email**: support@ecoapp.com (si existe)

---

## Versiones

| Versión | Fecha | Cambios |
|---------|-------|---------|
| 1.0.0 | 2024 | Release inicial |
| 1.5.0 | 2024 | Correcciones de bugs |
| 2.0.0 | 2024 | Integración Google Maps |

---

**Última actualización**: 2024  
**Mantenedor**: EcoApp Development Team  
**Estado**: Production Ready ✅

