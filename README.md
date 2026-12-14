# MurciaGram · Registro e inicio de sesión

Abre en VS Code la carpeta que contiene este README. Esta versión es independiente de la galería de GitHub Pages. Mantén la práctica anterior en su repositorio. Usa únicamente datos ficticios en esta demostración.

## 1. Prueba local sin cuenta de Google

Necesitas Node.js 22, Java 21 y conexión para descargar las herramientas y el SDK. En la terminal integrada de VS Code, desde la raíz, ejecuta

```bash
npx --yes firebase-tools@14.12.0 emulators:start --project demo-murciagram --only auth,firestore,hosting
```

Abre http://127.0.0.1:5000 y pulsa el icono de persona. Elige «Crea una cuenta». Al terminar el registro se abre una sesión. Ciérrala y vuelve a entrar con el mismo correo y contraseña. Los datos locales desaparecen al detener los emuladores con Ctrl+C. Si aparece un aviso de emulación, estás trabajando en local. Abrir el HTML con doble clic no conecta con Firebase.

## 2. Activar el proyecto real

1. En [Firebase Console](https://console.firebase.google.com/) crea un proyecto independiente llamado MurciaGram. Puedes omitir Analytics. Apunta su ID exacto, que puede incluir un sufijo.
2. En la vista general, registra una aplicación web con el icono **</>**. Elige MurciaGram como apodo. El código obtiene la configuración desde Firebase Hosting mediante `/__/firebase/init.json`. No hace falta copiar claves al proyecto.
3. En Authentication inicia la configuración y habilita **Correo electrónico/contraseña**. En la política de contraseñas establece un mínimo de ocho caracteres en modo obligatorio.
4. En Firestore Database crea la base **(default)** en modo producción y selecciona una región europea disponible. Elige con cuidado la ubicación. Usa un proyecto nuevo porque el despliegue sustituye las reglas de esa base.
5. En la terminal de VS Code ejecuta los comandos de abajo. En el segundo, selecciona tu proyecto y asigna el alias `default`. El último comando publica la web y las reglas. Ejecuta ese paso solo cuando estés lista para publicarla.

```bash
npx --yes firebase-tools@14.12.0 login
npx --yes firebase-tools@14.12.0 use --add
npx --yes firebase-tools@14.12.0 deploy --only firestore:rules,hosting
```

Abre la URL de Hosting que devuelve el último comando. Registra una cuenta ficticia nueva. En Authentication comprueba el correo y el UID. En Firestore busca el mismo UID en usuarios y comprueba que la subcolección accesos tenga una entrada al registrarte y otra después de cerrar sesión y volver a entrar. Haz capturas propias de esta prueba ocultando identificadores. Elimina las cuentas, perfiles y subcolecciones de prueba tras la evaluación.

## Archivos

- `public/` contiene las tres páginas, estilos, imágenes y JavaScript. Solo se publica esta carpeta, excluyendo las fotos de origen.
- `public/js/formulario.js` controla los ojos, los errores y los envíos.
- `public/js/firebase.js` gestiona Authentication, la sesión y la escritura en Firestore.
- `firestore.rules` limita el acceso a cada perfil. `firebase.json` configura los servicios.
- [Diseño](design.md) · [Memoria](MEMORIA.md) · [Créditos y automatización](GALERIA.md) · [Capturas locales](capturas/)

Documentación de referencia de Firebase sobre [Hosting](https://firebase.google.com/docs/hosting/reserved-urls), [contraseñas](https://firebase.google.com/docs/auth/web/password-auth) y [reglas](https://firebase.google.com/docs/firestore/security/rules-conditions).
