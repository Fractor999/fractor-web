[README.md](https://github.com/user-attachments/files/37044809/README.md)
# FRACTOR · Caja APK

Sitio estático en español para presentar AVI, Fleich Descargas y MC Server Manager. Incluye fichas individuales, novedades, preguntas frecuentes y contacto por correo.

La portada utiliza el logotipo original de Fractor con un efecto de perspectiva suave. El movimiento se desactiva si el visitante prefiere movimiento reducido.

## Vista local

En PowerShell, desde esta carpeta, ejecuta `py -m http.server 8000` y abre `http://localhost:8000`. El sitio se sirve por HTTP para que el navegador pueda cargar el catálogo JSON.

## Instaladores

Consulta [downloads/README.md](downloads/README.md). Sube cada instalador a una versión de GitHub Releases y coloca su enlace directo en el campo `u` de la aplicación correspondiente en `data.json`. Mientras el enlace esté vacío, la ficha indicará que la descarga está pendiente. Completa también la versión, plataforma y requisitos con los datos del instalador.

## Publicación con GitHub Pages

1. Crea un repositorio público, por ejemplo `fractor-web`.
2. Sube los archivos del sitio a la raíz, incluidos `index.html`, `app.html`, `styles.css`, `app.js`, `product.js`, `scene.js`, `data.json`, `admin.html` y la carpeta `assets/`.
3. En **Settings → Pages**, selecciona **Deploy from a branch**, la rama `main` y la carpeta `/(root)`. Guarda los cambios.
4. Cuando termine la publicación, abre `https://USUARIO.github.io/fractor-web/` y prueba las fichas y descargas.

La guía oficial está en https://docs.github.com/en/pages/quickstart .

Para actualizar el sitio, guarda los cambios en la rama publicada. El panel `admin.html` permite editar el catálogo mediante la API de GitHub con las credenciales del editor. Revisa sus cambios en la rama predeterminada.

## Archivos principales

- `index.html` y `app.html` muestran la portada y las fichas.
- `data.json` contiene las aplicaciones, funciones, enlaces, novedades y preguntas.
- `assets/` contiene los logotipos e iconos.
- `styles.css`, `app.js`, `product.js` y `scene.js` controlan estilos e interacciones.
- El formulario de contacto abre el cliente de correo con destino a `cajaapk@gmail.com`.
