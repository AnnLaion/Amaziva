# Amaziva
Sitio web estático de catálogo tecnológico con panel de administración.

## Uso
1. Abre `index.html`.
2. Entra a `admin.html`.
3. Credenciales iniciales configuradas por la solicitud:
   - Correo: celialeonm97@gmail.com
   - Contraseña: Whereveryouare97
4. Agrega nombre, imagen, descripción y enlace de afiliado de Amazon.
5. Los productos se guardan en `localStorage` del navegador.

## Importante para producción
Este proyecto es una maqueta funcional de frontend. Las credenciales están visibles en JavaScript y los productos se almacenan localmente, por lo que **no debe usarse así para un sitio público real**. Para producción, usa un backend con autenticación segura, base de datos y variables de entorno.

La vista de detalles intenta mostrar el enlace de Amazon dentro de un iframe y también ofrece un botón para abrir la página original. Algunos sitios, incluido Amazon, pueden impedir que sus páginas se carguen dentro de un iframe por políticas de seguridad; en ese caso, el botón de apertura directa seguirá funcionando.

Para enlaces de afiliado, reemplaza los enlaces de ejemplo por tus enlaces de Amazon Associates y cumple las políticas del programa.
