# MurciaGram · Memoria de desarrollo

## Objetivo y decisiones

La nueva práctica añade registro e identificación a la galería de doce municipios. La página anterior se conserva en GitHub Pages y la nueva versión está preparada para Firebase Hosting. La cabecera, los colores y las tarjetas siguen la misma identidad. Antes de programar los formularios se definió el diseño en design.md. Se eligió el año de nacimiento para recoger menos información que con la fecha completa.

## Desarrollo asistido

Se empleó Codex de OpenAI en ChatGPT Plus, servicio de pago, con un modelo de la familia GPT-6. No se contrató una API adicional. El agente trabajó en el entorno de ChatGPT. El proyecto incluye tareas para VS Code. Falta documentar la revisión personal desde el editor y la configuración del proyecto en la nube.

Las instrucciones originales incluyeron «Quiero una estética similar a Pinterest clásico, con fondo blanco, negro y rojo» y «El código debe ser sencillo y estar comentado en español». Para la ampliación se aportaron las ocho capturas del enunciado y se indicó «EMPEZAMOS DESDE CERO» al elegir cómo configurar Firebase.

El agente separó el comportamiento de los formularios de la conexión a Firebase y trasladó la parte pública a public/ para que la documentación y las reglas queden fuera del sitio. El script de optimización se ajustó a las nuevas rutas. Un problema durante las pruebas fue que el servidor y los emuladores arrancaron en entornos aislados. Se corrigió ejecutándolos junto con las pruebas en el mismo entorno.

## Cómo funciona

El formulario comprueba campos obligatorios, año, correo mediante expresión regular y coincidencia de claves. El ojo cambia el tipo del campo. Los avisos se anuncian con role="alert" y el foco vuelve al campo incorrecto. El botón permanece bloqueado durante la petición.

Authentication crea la cuenta y asigna un UID. Firestore utiliza ese UID para relacionar el perfil con una subcolección de accesos. Al registrarse se escriben el perfil y la primera entrada en un lote. Al volver a entrar solo se añade una fecha del servidor. Si el primer lote falla se intenta eliminar la cuenta recién creada. La contraseña y su confirmación quedan fuera del perfil.

Las reglas comparan el UID autenticado con el de la ruta, limitan los campos y validan el año y las marcas de tiempo. El historial sirve para la demostración. Un usuario autenticado puede añadir entradas propias, así que no constituye un registro de auditoría independiente.

## Pruebas y evidencias

Las cinco capturas de la carpeta capturas corresponden a Chromium y los emuladores oficiales de Firebase con datos ficticios. Muestran el alta, la discrepancia entre claves, la sesión tras el registro, el rechazo de credenciales erróneas y el acceso correcto en móvil. Se probó el ojo y se comprobó el ancho de las tres páginas a 320, 390, 600, 801 y 1440 px. La consulta del emulador confirmó dos accesos y los cinco campos previstos en el perfil. Una segunda cuenta recibió HTTP 403 al intentar leer ese perfil.

## Revisión personal antes de entregar

Abre el proyecto en VS Code y utiliza un agente integrado. Una instrucción propuesta para esa revisión es «Lee design.md y revisa cómo se relacionan formulario.js, firebase.js y firestore.rules. Señala una mejora y explícame cómo comprobarla antes de cambiar nada». Anota la herramienta, el modelo indicado por el editor, el coste, la respuesta y la decisión que tomes. Añade las pruebas y capturas del proyecto real. El aviso de privacidad es académico y requiere adaptación antes de aceptar datos reales.
