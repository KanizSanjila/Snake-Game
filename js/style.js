// game constant and variables
let direction = {x:0, y:0};
let fooSound = new Audio('assets/freesound_community-snake-hissing-6092.mp3');
let gameOverSound = new Audio('/assets/alphix-game-over-417465.mp3')
let moveSound = new Audio('assets/freesound_community-hissing-sound-41717.mp3');
let musicSound = new Audio('assets/tanweraman-snake-rattle-sound-hq-240150.mp3');
let speed = 2;
let lastPaintTime = 0;
let snakeArr = [
    {x:13, y:15}
]

let food = {x:6, y:7}
// game functions
function main(ctime){
    window.requestAnimationFrame(main);
if((ctime - lastPaintTime)/1000 < 1/speed){
    return;
}
lastPaintTime = ctime;
gameEngine();
    // console.log(ctime)
}

function  gameEngine(){
    // part-1:updating the snake array and food

    // part-2:display the snake and food
    // display the snake
   board.innerHTML = "";
   snakeArr.forEach((e,index) =>{
   let snakeElement =document.createElement('div');
      snakeElement.style.gridRowStart = e.y;
      snakeElement.style.gridColumnStart = e.x;
      if(index === 0){
          snakeElement.classList.add('head') 
      }
      else{
          snakeElement.classList.add('snake')
      }
      board.appendChild(snakeElement);
   })
//display the food
let foodElement =document.createElement('div');
      foodElement.style.gridRowStart = food.y;
      foodElement.style.gridColumnStart =food.x;
      foodElement.classList.add('food')
      board.appendChild(foodElement);
}

// main logic starts here
window.requestAnimationFrame(main);
window.addEventListener('keydown', e=>{
    inputDir = {x:0 , y:1}
    moveSound.play();
    switch(e.key){
      case 'ArrowUp':
         console.log('ArrowUp')
         break;

      case 'ArrowDown':
         console.log('ArrowDown')
         break;

      case 'ArrowLeft':
         console.log('ArrowLeft')
         break;

      case 'ArrowRight':
         console.log('ArrowRight')
         break;

        default:
            break;
      
    }
});