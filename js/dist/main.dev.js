"use strict";

var divisiones = document.querySelectorAll("div");
var audio1 = document.getElementById("audio1");
var audio2 = document.getElementById("audio2");
var texto1 = document.getElementById("text");
var texto2 = document.getElementById("text2");

var reproducir1 = function reproducir1() {
  audio1.play();
};

var reproducir2 = function reproducir2() {
  audio2.play();
};

divisiones.forEach(function (item) {
  item.onclick = function () {
    if (item.id == "img1") {
      reproducir1();
    } else if (item.id == "img3") {
      reproducir2();
    }
  };
});
var slider = document.querySelector("#slider");
var sliderSection = document.querySelectorAll(".slider__section");
var sliderSectionLast = sliderSection[sliderSection.length - 1];
var btnLeft = document.querySelector("#btn-left");
var btnRight = document.querySelector("#btn-right");
slider.insertAdjacentElement('afterbegin', sliderSectionLast);

function left() {
  var sliderSection = document.querySelectorAll(".slider__section");
  var sliderSectionLast = sliderSection[sliderSection.length - 1];
  slider.style.marginLeft = "0";
  slider.style.transition = "all 0.5s";
  setTimeout(function () {
    slider.style.transition = "none";
    slider.insertAdjacentElement('afterbegin', sliderSectionLast);
    slider.style.marginLeft = "-100%";
  }, 500);
}

function right() {
  var sliderSectionFirst = document.querySelectorAll(".slider__section")[0];
  slider.style.marginLeft = "-200%";
  slider.style.transition = "all 0.5s";
  setTimeout(function () {
    slider.style.transition = "none";
    slider.insertAdjacentElement('beforeend', sliderSectionFirst);
    slider.style.marginLeft = "-100%";
  }, 500);
}

btnRight.addEventListener('click', function () {
  right();
});
btnLeft.addEventListener('click', function () {
  left();
});