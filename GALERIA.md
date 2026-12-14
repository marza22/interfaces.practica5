# MurciaGram

Galería de 12 municipios de la Región de Murcia para Desarrollo de Interfaces Web de 2.º de DAW. Consulta el README para iniciar la aplicación. Las fotos y los estilos son locales.

## Cómo usar la galería

Pasa el ratón, toca una foto o usa Tab para leer la descripción. La flecha abre la web municipal en otra pestaña. Pulsa el corazón o usa la barra espaciadora sobre la casilla para marcar o quitar favoritos. «Mis favoritos» filtra las tarjetas durante la visita. El estado se controla con CSS y no se guarda en una base de datos. Para la próxima unidad, JavaScript podrá añadir la clase `.destacada` al artículo mediante su identificador.

## Diseño

- Por debajo de 600 px se usa Flexbox en una columna. De 600 a 800 px se usan dos columnas de Grid. Por encima de 800 px el Grid general incorpora el menú lateral y la galería flexible.
- En 600 px coinciden las dos columnas con la foto pequeña, tal como pide el enunciado. A partir de 601 px se usa la versión grande. Las imágenes fuera de la primera zona llevan carga diferida.
- Al imprimir se ocultan los controles y aparecen las descripciones sobre fondo blanco.

## Automatización con ImageMagick 7

Las variantes ya están generadas. Para repetir el proceso en macOS, instala ImageMagick con `brew install imagemagick` si hace falta. Abre la raíz del proyecto en VS Code y elige **Terminal → Ejecutar tarea → Optimizar imágenes MurciaGram**.

La tarea de `.vscode/tasks.json` ejecuta `bash scripts/optimizar.sh` (macOS, Linux o Git Bash). Lee cada JPG de `public/assets/raw/` con extensión .jpg, corrige la orientación y genera en `public/assets/img/` dos JPEG sin metadatos. Conserva la proporción y sobrescribe las variantes anteriores.

| Sufijo | Ancho | Calidad |
| --- | ---: | ---: |
| -mobile.jpg | 400 px | 80 |
| -desktop.jpg | 1000 px | 85 |

## Fotografías de Wikimedia Commons

Cada municipio enlaza a la ficha de la fotografía. Para facilitar la subida, las fotos de origen se han optimizado a un máximo de 1440 px de ancho. Las copias de partida de Cartagena, Lorca, Calasparra y Moratalla son versiones de 1280 px de Commons. Las variantes redimensionadas y comprimidas mantienen la licencia indicada para cada imagen. La galería ajusta el encuadre mediante CSS.

| Fotografía | Autoría | Licencia |
| --- | --- | --- |
| [Cartagena](https://commons.wikimedia.org/wiki/File:AytoCartagena.jpg) | Moríñigo | Dominio público |
| [Murcia](https://commons.wikimedia.org/wiki/File:El_puente_viejo_-_panoramio_%281%29_edited.jpg) | chisloup | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| [Lorca](https://commons.wikimedia.org/wiki/File:Lorca_-_2011-12-17_Fortaleza_del_Sol_%28Lorca%29_001.jpg) | Luiyo | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| [Cieza](https://commons.wikimedia.org/wiki/File:Frutalesencieza.jpg) | Gregorico | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [Águilas](https://commons.wikimedia.org/wiki/File:Isla_del_Fraile.jpg) | Carlos Ramón | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Mazarrón](https://commons.wikimedia.org/wiki/File:Playa_de_Percheles.jpg) | Ingegneriadell´elizia | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| [Caravaca de la Cruz](https://commons.wikimedia.org/wiki/File:Caravaca_de_la_Cruz_Murcia_Espana_castillo_santuario_de_la_vera_cruz.jpg) | Atribuida a Lionni | Dominio público |
| [Jumilla](https://commons.wikimedia.org/wiki/File:Castillo_de_Jumilla.jpg) | Leire navagil | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [Calasparra](https://commons.wikimedia.org/wiki/File:Calasparra_desde_el_castillo.jpg) | Anidae | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| [Moratalla](https://commons.wikimedia.org/wiki/File:Moratalla_castillo_medieval_2.jpg) | Atribuida a Lionni | Dominio público |
| [San Pedro del Pinatar](https://commons.wikimedia.org/wiki/File:Charcas_en_las_Salinas.jpg) | José Miguel Grandal López | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [Mula](https://commons.wikimedia.org/wiki/File:Maisema_Mula_Espanja_040118_c.jpg) | Drefer | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
