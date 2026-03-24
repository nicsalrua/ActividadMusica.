// https://cors-anywhere.herokuapp.com/corsdemo

let audio = new Audio();

// 1. Petición a la API de Deezer
fetch("https://cors-anywhere.herokuapp.com/https://api.deezer.com/chart/tracks")
    .then(res => res.json())
    .then(data => {
        parsearCanciones(data.tracks);
    })
    .catch(err => {
        console.error("Error al obtener las canciones:", err);
    });

// 2. Función para procesar el listado de canciones
function parsearCanciones(tracks) {
    let mainEl = document.querySelector("main");
    // Limpiamos el main por si acaso
    mainEl.innerHTML = ""; 

    for (let cancion of tracks.data) {
        // Acortar título si es muy largo (opcional, según tu código original)
        if (cancion.title_short.length >= 15) {
            cancion.title_short = cancion.title_short.substring(0, 15) + "...";
        }
        crearCancionEl(mainEl, cancion);
    }
}

// 3. Función para crear el DOM de cada canción
function crearCancionEl(contenedorEl, cancion) {
    let cancionDivEl = document.createElement("div");
    cancionDivEl.classList.add('song'); // Clase requerida 

    /* IMPORTANTE: El orden de los elementos aquí define 
       que se vea como en tu imagen de referencia.
    */
    cancionDivEl.innerHTML = `
        <p class="artist">${cancion.artist.name}</p>
        <div class="song-image-container">
            <a class="link-cancion" href="${cancion.link}" target="_blank">
                <img class="song-image" alt="${cancion.title_short}">
            </a>
        </div>
        <h2 class="song-title">${cancion.title_short}</h2>
        <div class="button-container">
            <a class="play-button-pause" href="javascript:void(0);" 
               onclick="playPauseAudio('${cancion.preview}')">Play/Pause</a>
        </div>
    `;

    contenedorEl.appendChild(cancionDivEl);

    // 4. Carga de la imagen de la portada
    fetch(`https://cors-anywhere.herokuapp.com/${cancion.album.cover_medium}`)
        .then(response => response.blob())
        .then(blob => {
            const imageUrl = URL.createObjectURL(blob);
            const imageEl = cancionDivEl.querySelector('.song-image');
            if (imageEl) imageEl.src = imageUrl;
        })
        .catch(err => {
            console.error("Error cargando la imagen:", err);
        });
}

// 5. Función controladora del Audio
function playPauseAudio(url) {
    if (url !== audio.src) {
        audio.src = url;
    }
    
    if (audio.paused) {
        audio.play();
        console.log("Reproduciendo...");
    } else {
        audio.pause();
        console.log("Pausado.");
    }
}