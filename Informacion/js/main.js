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

//animacion planta 

const planta = document.getElementById("planta"); 
const tubo = document.getElementById("tubo"); 


tubo.addEventListener('mouseover', function () { 
    planta.style.top = "15%";
}); 

tubo.addEventListener('mousemove', function() { 
    planta.style.bottom = "0%"
})
