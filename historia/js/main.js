const boton = document.getElementById("boton"); 
const audio = document.getElementById("audio"); 
const texto = document.getElementById("texto"); 
const reproducir = () => { 
    audio.play(); 
}

const pausar = () => { 
    audio.pause(); 
}

let count = 0; 
boton.addEventListener('click', function() {  

    if(count == 0) { 
        count = 1; 
        texto.innerText = "Detener audio"; 
        reproducir(); 
    }

    else { 
        count = 0; 
        pausar(); 
        texto.innerText = "Activar audio";
    }
}); 