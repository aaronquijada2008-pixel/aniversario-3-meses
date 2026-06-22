Como personalizar esta pagina

1. Abre la carpeta "aniversario-3-meses" en Visual Studio Code.
2. Abre index.html.
3. Cambia los textos donde veas frases de ejemplo.
4. Para agregar fotos:
   - Guarda tus fotos dentro de esta misma carpeta.
   - En index.html, busca "photo-placeholder".
   - Reemplaza cada bloque por una imagen como esta:

     <img class="memory-photo" src="mi-foto.jpg" alt="Nuestro recuerdo">

5. Si agregas fotos, abre styles.css y pega esto al final:

   .memory-photo {
     width: 100%;
     aspect-ratio: 4 / 5;
     object-fit: cover;
     border-radius: 6px;
     display: block;
   }

6. Para cambiar los mensajes sorpresa, abre script.js y edita las frases dentro de "messages".
7. Para ver la pagina, abre index.html en tu navegador.
