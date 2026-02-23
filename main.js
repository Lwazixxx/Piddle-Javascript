
//getting the box element CALLING THE BOX
const screenwidth = window.innerWidth;

const screenHeight = window.innerHeight;

console.log({screenwidth, screenHeight, body:document.body});



//getting the width and height of the box//
const box = document.querySelector('div.box')

const boxwidth = box.offsetHeight;

const boxheight = box.offsetWidth;

console.log({ boxwidth, boxheight});


// calcuklate the left and top position to center the box on the screen
const leftPosition = screenwidth / 2 - boxwidth / 2;

const topPosition = screenHeight / 2 - boxheight / 2;

console.log({ leftPosition, topPosition });


box.style.left = leftPosition + 'px';

box.style.top = topPosition + 'px';


const now = new Date();

const hourst = now.getHours();

console.log({ hourst });


let hours = 13;

let greeting;

if(hours > 0 && hours < 12){

    greetings = 'Good Morning';

}

else if( hours > 12 && hours < 18){
    greeting = 'Good Afternoon';
}

else{

    greeting='Good Evening';
}

box.innerHTML = greeting;

console.log({ greeting, hours });

