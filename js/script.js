/* =====================================
   PORTFOLIO WEBSITE JAVASCRIPT
   Author: Pratham
   Features:
   - Matrix Rain
   - Matrix Mode
   - Typing Effect
   - Scroll Animation
   - Easter Egg
   - Back To Top
   - Active Navigation
===================================== */


/* =====================================
   WAIT UNTIL PAGE LOADS
===================================== */

document.addEventListener("DOMContentLoaded", () => {


/* =====================================
   MATRIX RAIN BACKGROUND
===================================== */

const canvas = document.getElementById("matrix-canvas");

if (canvas) {

    const ctx = canvas.getContext("2d");

    canvas.height = window.innerHeight;
    canvas.width = window.innerWidth;


    const characters = 
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*";


    const fontSize = 16;
    let columns = canvas.width / fontSize;


    let drops = [];

    for(let i = 0; i < columns; i++){
        drops[i] = 1;
    }


    function drawMatrix(){

        ctx.fillStyle = "rgba(0,0,0,0.05)";
        ctx.fillRect(
            0,
            0,
            canvas.width,
            canvas.height
        );


        ctx.fillStyle = "#00ff41";
        ctx.font = fontSize + "px monospace";


        for(let i = 0; i < drops.length; i++){

            const text =
            characters[
                Math.floor(
                    Math.random() * characters.length
                )
            ];


            ctx.fillText(
                text,
                i * fontSize,
                drops[i] * fontSize
            );


            if(
                drops[i] * fontSize >
                canvas.height &&
                Math.random() > 0.975
            ){
                drops[i] = 0;
            }


            drops[i]++;
        }

    }


    setInterval(drawMatrix, 50);


    window.addEventListener(
        "resize",
        ()=>{

            canvas.width =
            window.innerWidth;

            canvas.height =
            window.innerHeight;

        }
    );

}



/* =====================================
   MATRIX MODE BUTTON
===================================== */


const matrixButton =
document.getElementById("matrix-btn");


if(matrixButton){

matrixButton.addEventListener(
"click",
()=>{

document.body.classList.toggle(
"matrix-mode"
);


});

}



/* =====================================
   TYPING EFFECT
===================================== */


const typingElement =
document.querySelector(".typing");


if(typingElement){

const text =
typingElement.dataset.text ||
"Software Developer";


let index = 0;


typingElement.innerHTML="";


function type(){

if(index < text.length){

typingElement.innerHTML +=
text.charAt(index);

index++;

setTimeout(type,100);

}

}


type();

}




/* =====================================
   SCROLL ANIMATION
===================================== */


const sections =
document.querySelectorAll(
".animate"
);


if(sections.length){

const observer =
new IntersectionObserver(
(entries)=>{


entries.forEach(
(entry)=>{

if(entry.isIntersecting){

entry.target.classList.add(
"show"
);

}

});


},
{
threshold:0.2
}
);



sections.forEach(
(section)=>{
observer.observe(section);
}
);


}




/* =====================================
   ACTIVE NAVIGATION
===================================== */


const navLinks =
document.querySelectorAll(
"nav a"
);


let currentPage =
window.location.pathname
.split("/")
.pop();



navLinks.forEach(
(link)=>{


let linkPage =
link
.getAttribute("href")
.split("/")
.pop();



if(linkPage === currentPage){

link.classList.add(
"active"
);

}


});





/* =====================================
   BACK TO TOP BUTTON
===================================== */


const topButton =
document.getElementById(
"back-top"
);


if(topButton){


window.addEventListener(
"scroll",
()=>{


if(window.scrollY > 400){

topButton.style.display =
"block";

}
else{

topButton.style.display =
"none";

}


});



topButton.addEventListener(
"click",
()=>{


window.scrollTo({

top:0,

behavior:"smooth"

});


});


}




/* =====================================
   EASTER EGG
===================================== */


const profileImage =
document.querySelector(
".profile-picture"
);


let clicks = 0;



if(profileImage){


profileImage.addEventListener(
"click",
()=>{


clicks++;


if(clicks === 7){


alert(
"💚 Matrix Access Granted\n\nWelcome Developer Pratham!"
);


document.body.classList.add(
"matrix-mode"
);


}


});


}





});