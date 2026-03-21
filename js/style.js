// game constant and variables
let inputDir = {x:0, y:0};
let foodSound = new Audio('assets/freesound_community-hissing-sound-41717.mp3');
let gameOverSound = new Audio('/assets/alphix-game-over-417465.mp3')
let musicSound = new Audio('assets/freesound_community-snake-hissing-6092.mp3');
let moveSound = new Audio('assets/assets/freesound_community-ambiance-without-people-58819.mp3');
let speed = 4;
let score = 0;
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

function isCollide(snake){
    for(let i=1; i< snakeArr.length; i++){
        if(snake[i].x ===snake[0].x && snake[i].y ===snake[0].y){
          return true;
        }
    }
    if(snake[0].x >= 18 || snake[0].x<=0 && snake[i].y >= 0 || snake[0].y >= 18 || snake.y <= 0){
        return true;
    }
}

function  gameEngine(){
    // part-1:updating the snake array and food
  if(isCollide(snakeArr)){
    gameOverSound.play();
    musicSound.pause();
    inputDir = {x:0, y:0};
    alert('game over.press any key to play again!');
    snakeArr = [{x:13, y:15}];
    musicSound.play();
    score = 0;
  }

// if you have eaten the food,increment the score and regenerate the food
if(snakeArr[0].y === food.y && snakeArr[0].x === food.x){
    foodSound.play();
    score+=1;
    scoreBox.innerHTML="score" + score;
  snakeArr.unshift({x: snakeArr[0].x + inputDir.x,y: snakeArr[0].y + inputDir.y});
  let a = 2;
  let b = 16;
  food = {x:Math.round(a+(b-a)* Math.random()),y:Math.round(a+(b-a)* Math.random())}
}

// moving the snake
for(let i=snakeArr.length - 2; i>=0; i--){
    snakeArr[i+1] = {...snakeArr[i]};
}

snakeArr[0].x += inputDir.x;
snakeArr[0].y += inputDir.y;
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
let hiScore =localStorage.getItem('hiScore');
window.requestAnimationFrame(main);
window.addEventListener('keydown', e=>{
    inputDir = {x:0 , y:1}
    moveSound.play();
    switch(e.key){
      case 'ArrowUp':
         console.log('ArrowUp')
         inputDir.x = 0;
         inputDir.y= -1;
         break;

      case 'ArrowDown':
         console.log('ArrowDown')
         inputDir.x = 0;
         inputDir.y= 1;
         break;

      case 'ArrowLeft':
         console.log('ArrowLeft')
         inputDir.x = -1;
         inputDir.y= 0;
         break;

      case 'ArrowRight':
         console.log('ArrowRight')
         inputDir.x = 1;
         inputDir.y= 0;
         break;

        default:
            break;
      
    }
});