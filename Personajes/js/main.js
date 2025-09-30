const audio_mario1 = document.getElementById("audio_mario1"); 
const mario1 = document.getElementById("mario1"); 
const mario2 = document.getElementById("mario2"); 
const audio_mario2 = document.getElementById("audio_mario2");
const mario3 = document.getElementById("mario3"); 
const audio_mario3 = document.getElementById("audio_mario3"); 
const luigui1 = document.getElementById("luigui1");
const audio_luigui1 = document.getElementById("audioluigui1");
const luigui2 = document.getElementById("luigui2"); 
const audio_luigui2 = document.getElementById("audioluigui2"); 
const luigui3 = document.getElementById("luigui3"); 
const audio_luigui3 = document.getElementById("audioluigui3");
const peach1 = document.getElementById("peach1"); 
const audio_peach1 = document.getElementById("audiopeach1"); 
const peach2 = document.getElementById("peach2"); 
const audio_peach2 = document.getElementById("audiopeach2"); 
const peach3 = document.getElementById("peach3"); 
const audio_peach3 = document.getElementById("audiopeach3"); 
const toad1 = document.getElementById("toad1"); 
const audio_toad1 = document.getElementById("audiotoad1");
const toad2 = document.getElementById("toad2"); 
const audio_toad2 = document.getElementById("audiotoad2");
const toad3 = document.getElementById("toad3"); 
const audio_toad3 = document.getElementById("audiotoad3");  
const bow1 = document.getElementById("bow1"); 
const audio_bow1 = document.getElementById("audiobow1"); 
const bow2 = document.getElementById("bow2"); 
const audio_bow2 = document.getElementById("audiobow2"); 
const bow3 = document.getElementById("bow3"); 
const audio_bow3 = document.getElementById("audiobow3"); 
const yosh1 = document.getElementById("yosh1"); 
const audio_yosh1 = document.getElementById("audioyosh1"); 
const yosh2 = document.getElementById("yosh2"); 
const audio_yosh2 = document.getElementById("audioyosh2"); 
const yosh3 = document.getElementById("yosh3"); 
const audio_yosh3 = document.getElementById("audioyosh3"); 
const audmario1 = () => { 
    audio_mario1.play(); 
}; 

const audiomario2 = () => { 
   audio_mario2.play();  
}; 

const audiomario3 = () => { 
    audio_mario3.play(); 
}; 

const audioluigui1 = () => {
    audio_luigui1.play(); 
}; 

const audioluigui2 = () => {
    audio_luigui2.play(); 
};

const audioluigui3 = () => { 
    audio_luigui3.play(); 
}; 

const audiopeach1 = () => { 
    audio_peach1.play(); 
}; 

const audiopeach2 = () => { 
    audio_peach2.play(); 
}; 

const audiopeach3 = () => { 
    audio_peach3.play(); 
}; 

const audiotoad1 = () => { 
    audio_toad1.play(); 
};

const audiotoad2 = () => { 
    audio_toad2.play(); 
};

const audiotoad3 = () => { 
    audio_toad3.play(); 
}; 

const audiobow1 = () => { 
    audio_bow1.play(); 
}; 

const audiobow2 = () => { 
    audio_bow2.play(); 
}; 

const audiobow3 = () => { 
    audio_bow3.play(); 
}; 

const audioyosh1 = () => { 
    audio_yosh1.play(); 
}; 

const audioyosh2 = () => { 
    audio_yosh2.play(); 
}; 

const audioyosh3 = () => { 
    audio_yosh3.play(); 
}; 
mario1.addEventListener("click", () => { 
    audmario1();    
}); 

mario2.addEventListener("click", () => { 
    audiomario2();
}); 

mario3.addEventListener("click", () => { 
    audiomario3(); 
}); 

luigui1.addEventListener("click", () => { 
    audioluigui1(); 
}); 

luigui2.addEventListener("click", () => { 
    audioluigui2(); 
}); 

luigui3.addEventListener("click", () => { 
    audioluigui3(); 
});

peach1.addEventListener("click", () => { 
    audiopeach1(); 
}); 

peach2.addEventListener("click", () => { 
    audiopeach2(); 
}); 

peach3.addEventListener("click", () => { 
    audiopeach3(); 
}); 

toad1.addEventListener("click", () => { 
    audiotoad1(); 
}); 

toad2.addEventListener("click", () => { 
    audiotoad2(); 
}); 

toad2.addEventListener("click", () => { 
    audiotoad3(); 
}); 

bow1.addEventListener("click", () => { 
    audiobow1(); 
});


bow2.addEventListener("click", () => { 
    audiobow2(); 
});


bow3.addEventListener("click", () => { 
    audiobow3(); 
});

yosh1.addEventListener("click", () =>{ 
    audioyosh1(); 
}); 

yosh2.addEventListener("click", () =>{ 
    audioyosh2(); 
}); 

yosh3.addEventListener("click", () =>{ 
    audioyosh3(); 
}); 