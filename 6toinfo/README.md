# 💖 Para la Seño Darsy | 6to Info

Una página web especial y emotiva para expresar cariño y respeto a nuestra querida maestra.

## 📁 Estructura del Proyecto

```
6toinfo/
├── index.html              # Página principal (acceso recomendado)
├── info.html               # Redirect a index.html (compatibilidad)
├── README.md               # Este archivo
├── css/
│   └── styles.css          # Todos los estilos y animaciones CSS
├── js/
│   └── animations.js       # Todas las animaciones y efectos automáticos
└── assets/                 # Carpeta para imágenes, audio, etc. (futuros)
```

## 🚀 Características

### ✨ Efectos Automáticos
- **Estrellas parpadeantes** - 100 estrellas en el fondo
- **Lluvia de luces** - Partículas cayendo constantemente
- **Corazones flotantes** - Se generan automáticamente cada segundo
- **Estrellas fugaces** - Aparecen cada 4 segundos
- **Fuegos artificiales** - Explosiones de color cada 6 segundos
- **Confeti automático** - Cae cada 8 segundos
- **Luces pulsantes** - Destellos de luz cada 3 segundos
- **Fondo dinámico** - Gradiente animado que cambia de color

### 🎵 Audio
- **Música autoplay** - Se reproduce automáticamente al cargar la página
- **Control manual** - Botón para pausar/reanudar

### 🎉 Interactividad
- **Botón Celebrar** - Lanza confeti masivo cuando se hace clic
- **Efecto al hacer clic** - Corazones flotantes salen de donde hagas clic
- **Efecto al scrollear** - Confeti adicional cada 25% de scroll

### 📱 Responsive
- Se ve perfectamente en móviles, tablets y desktop
- Textos se adaptan automáticamente
- Optimizado para todos los tamaños de pantalla

## 🎨 Personalización

### Cambiar colores
En `css/styles.css`, busca los colores RGB y cámbialos:
- `#ffb6d9` - Rosa claro
- `#ff1493` - Rosa fuerte
- `#ff69b4` - Rosa medio

### Cambiar música
En `index.html`, reemplaza la URL de audio:
```html
<source src="NUEVA_URL_AQUI" type="audio/mpeg">
```

### Agregar más efectos
Edita `js/animations.js` para crear nuevas funciones de animación.

## 📝 Archivos Principales

### index.html
Página principal que contiene:
- Estructura HTML semántica
- Enlaces a CSS y JS externos
- Contenedor con mensaje personalizado
- Botones interactivos
- Audio de fondo

### css/styles.css
Contiene:
- Reset y estilos base
- Animaciones CSS (@keyframes)
- Estilos responsive
- Efectos de glassmorphism
- Animaciones suaves

### js/animations.js
Contiene:
- Generación de elementos dinámicos
- Funciones de animación
- Manejo de eventos
- Control de música
- Inicialización al cargar

## 🌟 Efectos Destacados

1. **Corazones flotantes** - Suben constantemente desde la parte inferior
2. **Fuegos artificiales** - Explosiones multicolor cada 6 segundos
3. **Interacción al click** - Corazones salen del punto donde hagas clic
4. **Confeti automático** - Sin que tengas que hacer nada
5. **Música autoplay** - Se reproduce cuando abres la página

## 💡 Notas Importantes

- La música se reproduce automáticamente (si el navegador lo permite)
- Los efectos funcionan mejor en navegadores modernos
- Optimizado para performance (sin CPU pesada)
- Compatible con Firefox, Chrome, Safari y Edge

## 🎯 Cómo Usar

1. Abre `index.html` en tu navegador
2. La música empezará automáticamente
3. Haz clic en "¡Celebrar!" para confeti masivo
4. Haz clic en cualquier lugar para crear corazones
5. El confeti se lanza automáticamente cada 8 segundos

---

**Hecho con ❤️ por 6to Info**
