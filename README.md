# HABITARA

HABITARA es una plataforma inmobiliaria para comprar, vender y arrendar inmuebles en Colombia.

## Estado actual

Esta versión es un **prototipo frontend** en React + Vite. Incluye una página de inicio adaptable, búsqueda y filtros locales, favoritos guardados en el navegador, ficha de inmueble y formulario de borrador con hasta 10 fotografías.

Los inmuebles de muestra son ilustrativos. Los borradores y favoritos se guardan solo en el dispositivo/navegador actual.

## Ejecutar en desarrollo

1. Instalar Node.js 20 o superior.
2. Ejecutar `npm install`.
3. Ejecutar `npm run dev`.
4. Para compilar: `npm run build`.

## Antes de abrir al público

Falta conectar y probar: autenticación segura, base de datos, almacenamiento privado/público de fotografías, publicación y moderación de anuncios, recuperación de cuenta, panel de administración, integración de pagos por $20.000 COP por publicación, comprobantes y avisos legales/privacidad. No se deben recibir pagos hasta que el proveedor y la verificación de transacciones estén configurados.

## Regla de fotografías

El formulario limita cada borrador a 10 imágenes. El límite debe pasar a una configuración administrable cuando se implemente el backend.


## Nota sobre fotografías en el prototipo

Para evitar que el almacenamiento local del navegador se llene, el formulario de demostración limita el conjunto de fotografías a 2,5 MB y mantiene el máximo de 10 imágenes. En la versión pública, las fotografías deben almacenarse en un servicio de archivos conectado al backend; este límite local no sustituye esa arquitectura.
