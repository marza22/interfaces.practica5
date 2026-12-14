#!/bin/bash
# Partimos siempre de las fotos de origen para evitar perder calidad en cada ejecución.
set -eu
cd "$(dirname "$0")/.."
mkdir -p public/assets/img

for foto in public/assets/raw/*.jpg; do
    nombre=$(basename "$foto" .jpg)
    echo "Optimizando $nombre"
    # Giramos antes de eliminar los metadatos de la cámara.
    magick "$foto" -auto-orient -resize 400x -strip -quality 80 "public/assets/img/$nombre-mobile.jpg"
    magick "$foto" -auto-orient -resize 1000x -strip -quality 85 "public/assets/img/$nombre-desktop.jpg"
done
