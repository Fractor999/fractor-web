[Uploading README.md…]()

- `index.html` y `app.html` muestran la portada y las fichas.
- `data.json` contiene las aplicaciones, funciones, enlaces, novedades y preguntas.
- `assets/` contiene los logotipos e iconos.
- `styles.css`, `app.js`, `product.js` y `scene.js` controlan estilos e interacciones.
- El formulario de contacto abre el cliente de correo con destino a `cajaapk@gmail.com`.
<div align="center">

<img src="assets/fractor-logo-02.png" alt="Logotipo de Fractor" width="340">

# FRACTOR

**Aplicaciones de escritorio · Caja APK**

Sitio oficial de presentación de las aplicaciones de Fractor.

[Catálogo](#catálogo) · [Publicación](#publicación-en-github-pages) · [Instaladores](#instaladores) · [Contacto](#contacto)

</div>

## Catálogo

| Aplicación | Descripción |
| --- | --- |
| <img src="assets/apps/avi.png" width="40" alt="AVI"> **AVI** | Asistente de escritorio con conversaciones, documentos y opciones de voz. |
| <img src="assets/apps/fleisch.png" width="40" alt="Fleich Descargas"> **Fleich Descargas** | Gestor de descargas de vídeo y audio para Windows. |
| <img src="assets/apps/mc-server-manager.png" width="40" alt="MC Server Manager"> **MC Server Manager** | Gestor de servidores de Minecraft con consola y copias de mundos. |

La web incluye fichas individuales, novedades, preguntas frecuentes y un formulario que abre el cliente de correo del visitante.

## Vista local

Desde la carpeta del proyecto, ejecuta en PowerShell

```powershell
py -m http.server 8000
```

Abre [http://localhost:8000](http://localhost:8000). Pulsa `Ctrl+C` para detener el servidor. La web necesita HTTP para cargar el catálogo JSON.

## Publicación en GitHub Pages

### Subida desde GitHub

1. Crea un repositorio en [GitHub](https://github.com/new), por ejemplo `fractor-web`. Elige **Public** si utilizas GitHub Free.
2. En el repositorio, selecciona **Add file → Upload files**. Arrastra el contenido de esta carpeta, incluida la carpeta `assets/`, y confirma los cambios.
3. En **Settings → Pages**, selecciona **Deploy from a branch**, la rama `main` y `/(root)`. Pulsa **Save**.
4. Cuando termine, abre el enlace que aparece en Pages. Para `fractor-web` suele ser `https://TU-USUARIO.github.io/fractor-web/`.

`index.html` debe estar en la raíz del repositorio. Conserva la estructura de `assets/` y sube también `.nojekyll`. La publicación puede tardar hasta 10 minutos. Si falla, consulta **Actions**.

### Subida con Git

Para un repositorio remoto **nuevo y vacío**, ejecuta desde la carpeta del proyecto

```powershell
git init -b main
git add index.html app.html admin.html styles.css app.js product.js scene.js data.json .nojekyll .gitignore README.md assets downloads/README.md
git commit -m "Publicación inicial de Fractor"
git remote add origin https://github.com/TU-USUARIO/fractor-web.git
git push -u origin main
```

Sustituye `TU-USUARIO` por tu usuario de GitHub. Después activa Pages siguiendo los pasos anteriores. Si el repositorio ya tiene contenido, clónalo primero y copia allí los archivos del sitio antes de confirmar los cambios.

Consulta la [guía oficial de GitHub Pages](https://docs.github.com/en/pages/quickstart).

## Instaladores

1. En **Releases → Draft a new release**, crea una versión y adjunta el instalador real.
2. Publica la versión y copia el enlace directo del archivo adjunto.
3. Pega ese enlace en el campo `u` de la aplicación correspondiente en `data.json`.
4. Confirma el cambio en la rama publicada y comprueba el botón de descarga.

Si `u` está vacío, la web muestra la descarga como pendiente. Mantén `version`, `platform` y `requirements` actualizados. Consulta [downloads/README.md](downloads/README.md) y la [guía de Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository).

## Estructura

```text
index.html       Portada
app.html         Plantilla de fichas
admin.html       Editor del catálogo
styles.css       Estilos
app.js           Catálogo y navegación
product.js       Fichas individuales
scene.js         Perspectiva del logotipo
data.json        Aplicaciones, noticias y preguntas
assets/          Logotipos e iconos
downloads/       Instrucciones para instaladores
.nojekyll        Publicación estática
```

## Actualizaciones

Confirma los archivos modificados en la rama publicada. Pages desplegará los cambios automáticamente. También puedes editar `data.json` desde GitHub. El panel `admin.html` permite editar el catálogo de la rama predeterminada mediante la cuenta del editor.

## Contacto

[cajaapk@gmail.com](mailto:cajaapk@gmail.com)
