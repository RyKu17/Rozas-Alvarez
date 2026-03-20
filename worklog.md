# PROYECTO: ROZAS-ALVAREZ - Web Estática de Decoración

## Información del Proyecto

**Nombre del proyecto:** Agencia de Decoraciones ROZAS-ALVAREZ  
**Tipo:** Web Estática (HTML, CSS, JavaScript)  
**Sector:** Decoración de Interiores y Exteriores  
**Ubicación:** Arguineguín, Mogán, Las Palmas - Islas Canarias  
**Última actualización:** 20 de Marzo de 2026  

---

## Datos de Contacto Reales

- **Nombre:** Agencia de Decoraciones ROZAS-ALVAREZ
- **Teléfono:** +34 625 945 920
- **Email:** rozas.alvarez2@gmail.com
- **Dirección:** Calle TANAUSÚ No 46, Puerta 37, Arguineguín, Mogán, Provincia Las Palmas
- **WhatsApp:** https://wa.me/34625945920

---

## Estructura para GitHub Pages

```
rozas-alvarez/
├── .nojekyll           # Archivo para desactivar Jekyll en GitHub Pages
├── README.md           # Documentación para GitHub
├── index.html          # Página principal (Home)
├── acerca.html         # Página "Acerca de"
├── servicios.html      # Página de servicios (4 servicios)
├── contacto.html       # Página de contacto con formulario
├── css/
│   └── styles.css      # Estilos principales
├── js/
│   └── main.js         # JavaScript con animaciones
└── images/
    ├── logo.png                    # Logo de la empresa
    ├── hero-new.jpg                # Hero image (vibrante)
    ├── hero-canarias.jpg           # Hero alternativo
    ├── servicio-interiores.jpg     # Imagen decoración interiores
    ├── servicio-jardines.jpg       # Imagen diseño jardines
    ├── servicio-exteriores.jpg     # Imagen decoración exteriores
    ├── servicio-asesoria.jpg       # Imagen asesoría
    └── ... (más imágenes)
```

---

## Paleta de Colores (Vibrante y Contrastada)

| Variable CSS | Código Hex | Nombre | Uso |
|--------------|------------|--------|-----|
| --color-primary | #E07B54 | Coral vibrante | Color principal |
| --color-primary-dark | #C45A32 | Coral oscuro | Hover, acentos |
| --color-primary-light | #F4A27A | Coral claro | Acentos suaves |
| --color-secondary | #2A7B9B | Teal océano | Color secundario |
| --color-secondary-dark | #1D5A73 | Teal oscuro | CTA sections |
| --color-accent | #4CAF50 | Verde fresco | Éxito, naturaleza |
| --text-primary | #1A1815 | Negro rico | Texto principal |
| --text-secondary | #4A4540 | Gris oscuro | Texto secundario |

---

## Instrucciones para GitHub Pages

### Paso 1: Crear repositorio
1. Ve a GitHub y crea un nuevo repositorio llamado `rozas-alvarez`
2. No inicialices con README (ya tenemos uno)

### Paso 2: Subir archivos
```bash
# Clona el repositorio
git clone https://github.com/TU-USUARIO/rozas-alvarez.git

# Copia todos los archivos de la carpeta del proyecto
cp -r /home/z/my-project/download/rozas-alvarez/* rozas-alvarez/

# Entra en el directorio
cd rozas-alvarez

# Añade todos los archivos
git add .

# Haz commit
git commit -m "Initial commit - Web ROZAS-ALVAREZ"

# Sube a GitHub
git push origin main
```

### Paso 3: Activar GitHub Pages
1. Ve a tu repositorio en GitHub
2. Click en **Settings** (Configuración)
3. En el menú lateral, click en **Pages**
4. En "Source", selecciona:
   - Branch: `main`
   - Folder: `/ (root)`
5. Click en **Save**
6. Espera unos minutos y tu sitio estará en:
   `https://TU-USUARIO.github.io/rozas-alvarez/`

---

## Servicios Ofrecidos

1. **Decoración de Interiores** - Diseños personalizados
2. **Diseño de Jardines** - Espacios armoniosos
3. **Decoración de Exteriores** - Terrazas y balcones
4. **Asesoría Personalizada** - Guía experta

---

## Archivos Importantes

| Archivo | Propósito |
|---------|-----------|
| `.nojekyll` | Desactiva Jekyll (necesario para CSS) |
| `README.md` | Documentación del repositorio |
| `index.html` | Página de inicio |
| `css/styles.css` | Todos los estilos |

---

## Solución de Problemas en GitHub Pages

### Si el CSS no carga:
1. Verifica que existe el archivo `.nojekyll`
2. Verifica que las rutas en HTML sean relativas (`css/styles.css` no `/css/styles.css`)
3. Espera 5-10 minutos después de hacer push

### Si las imágenes no cargan:
1. Verifica que estén en la carpeta `images/`
2. Verifica que las rutas sean `images/archivo.jpg`
3. Verifica que los nombres de archivo coincidan exactamente

---

## Historial de Cambios

### 20 de Marzo de 2026 - Optimización GitHub Pages
- ✅ Nueva paleta de colores más vibrante y contrastada
- ✅ Nueva imagen hero más visible y atractiva
- ✅ Creado archivo `.nojekyll` para GitHub Pages
- ✅ Creado `README.md` para GitHub
- ✅ Verificadas todas las rutas relativas

---

*Este archivo se actualiza con cada modificación del proyecto.*
