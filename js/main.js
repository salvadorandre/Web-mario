const divisiones = document.querySelectorAll("div"); 
const audio1 = document.getElementById("audio1"); 
const audio2 = document.getElementById("audio2"); 
const texto1 = document.getElementById("text"); 
const texto2 = document.getElementById("text2"); 



const reproducir1 = () => {
    audio1.play(); 
}

const reproducir2 = () => { 
    audio2.play(); 
}

divisiones.forEach((item) => {
    item.onclick = () => {
        if(item.id == "img1") { 
            
            reproducir1();
        }

        else if(item.id == "img3") { 
            reproducir2(); 
        }
    }
})


const slider = document.querySelector("#slider"); 

let sliderSection = document.querySelectorAll(".slider__section"); 

let sliderSectionLast = sliderSection[sliderSection.length - 1]; 

const btnLeft = document.querySelector("#btn-left");
const btnRight = document.querySelector("#btn-right"); 


slider.insertAdjacentElement('afterbegin', sliderSectionLast); 


function left() { 
    let sliderSection = document.querySelectorAll(".slider__section"); 
    let sliderSectionLast = sliderSection[sliderSection.length - 1]; 
    slider.style.marginLeft = "0";
    slider.style.transition = "all 0.5s"; 

    setTimeout(function() { 
        slider.style.transition = "none"; 
        slider.insertAdjacentElement('afterbegin', sliderSectionLast); 
        slider.style.marginLeft = "-100%"; 
    }, 500)
}

function right() { 
    let sliderSectionFirst = document.querySelectorAll(".slider__section")[0]; 
    slider.style.marginLeft = "-200%";
    slider.style.transition = "all 0.5s";

    setTimeout(function() { 
        slider.style.transition = "none"; 
        slider.insertAdjacentElement('beforeend', sliderSectionFirst); 
        slider.style.marginLeft = "-100%";
    }, 500);
}

btnRight.addEventListener('click', function() { 
    right();
})

btnLeft.addEventListener('click', function() { 
    left();
})