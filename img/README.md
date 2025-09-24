# Imágenes del Portafolio

Esta carpeta contiene las imágenes utilizadas en el portafolio de Welinton Suárez.

## Estado Actual: ✅ IMÁGENES CONFIGURADAS

El portafolio actualmente usa **imágenes temporales de Unsplash** para que puedas visualizar el diseño completo:

1. **Foto de perfil** - Imagen profesional temporal desde Unsplash
2. **Proyecto 1** - Dashboard empresarial (Sistema de Gestión)
3. **Proyecto 2** - Aplicación móvil (App de Delivery)  
4. **Proyecto 3** - Dashboard de analytics
5. **Proyecto 4** - E-commerce/tienda online

## ¿Quieres personalizar las imágenes?

Si deseas cambiar las imágenes por las tuyas propias:

### Opción 1: Reemplazar URLs en el código
Edita estas líneas en `index.html`:
- **Foto de perfil**: Línea ~85
- **Proyecto 1**: Línea ~208  
- **Proyecto 2**: Línea ~231
- **Proyecto 3**: Línea ~252
- **Proyecto 4**: Línea ~273

### Opción 2: Usar archivos locales
Guarda tus imágenes en esta carpeta con estos nombres:
- `avatar-profesional.jpg` (350x350px)
- `proyecto1.jpg` (400x250px)
- `proyecto2.jpg` (400x250px)
- `proyecto3.jpg` (400x250px)  
- `proyecto4.jpg` (400x250px)

Y actualiza las rutas en el HTML para usar `img/nombre-archivo.jpg`

## Recomendaciones:

- Resolución mínima: 300x200px para proyectos, 350x350px para avatar
- Formato: JPG o PNG
- Peso optimizado para web (< 200KB cada imagen)
- Puedes usar herramientas como:
  - DALL-E, Midjourney, Stable Diffusion para generar imágenes
  - Unsplash, Pexels para imágenes gratuitas
  - Canva para crear mockups

## Ejemplo de prompts para IA:

- Avatar: "Professional headshot portrait of a software engineer, modern office background, business casual attire, confident expression, high quality"
- Proyecto web: "Modern web dashboard interface, clean design, charts and graphs, professional UI/UX"
- App móvil: "Mobile app interface mockup, delivery app design, modern UI elements"
