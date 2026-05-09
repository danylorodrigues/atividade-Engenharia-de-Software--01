//controle do canvas
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

//UI/Ux
const score = document.querySelector(".score--value");
const finalScore = document.querySelector(".final-score > span");
const menu = document.querySelector(".menu-screen");
const buttonPlay = document.querySelector(".btn-play");

const audio = new Audio('./assets/point-sound.mp3');

const size = 30;

let snake = [
    {x: 270, y:240},
];

const incrementScore = () => {
    score.innerText = parseInt(score.innerText) + 10;
}

//n mexer
const randomNumber = (min, max) => {
    return Math.round(Math.random() * (max -min) + min);
}

//posiçao aleatoria com o tamanho do canvas
const randomPosition = () => {
    const number =randomNumber(0, canvas.width - size);
    return Math.round(number / 30) * 30;

}

//fruta colorida
const randomColor = () =>{
    const red = randomNumber(0, 255);
    const green = randomNumber(0, 255);
    const blue = randomNumber(0, 255);

    return `rgb(${red}, ${green}, ${blue})`
}

const food = {
    x: randomPosition(),
    y: randomPosition(),
    color: randomColor()
}

//variaveis
let direction;
let loopId;


//faz cobra aparecer na tela
const drawSnake = () =>{
    ctx.fillStyle="#750060";

    snake.forEach((position, index)=> {

        if(index == snake.length - 1){
            ctx.fillStyle = "#7c2f6f";
        }

        ctx.fillRect(position.x, position.y, size, size);
    })
}

const drawFood = () => {

    const{x, y, color} = food;
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.fillStyle = food.color;
    ctx.fillRect(food.x, food.y, size, size);
    ctx.shadowBlur = 0;

}

//faz cobra se mexer
const moveSnake = () =>{
    if(!direction) return;

    const head = snake[snake.length - 1];

    if(direction == "right"){
        snake.push({ x: head.x + size, y: head.y });
    }
    if(direction == "left"){
        snake.push({ x: head.x - size, y: head.y });
    }
    if(direction == "down"){
        snake.push({ x: head.x, y: head.y + size });
    }
    if(direction == "up"){
        snake.push({ x: head.x, y: head.y - size });
    }

    snake.shift();
    
}

const drawGrind = () => {
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#0d860d27";

    for(let i = 0; i < canvas.width; i += size ){
        ctx.beginPath();
        ctx.lineTo(i, 0);
        ctx.lineTo(i, 600);
        ctx.stroke();

        ctx.beginPath();
        ctx.lineTo(0, i);
        ctx.lineTo(600, i);
        ctx.stroke();

    }

}

const checkEat = () => {
    const head = snake[snake.length - 1];


    //faz cobra comer
    if(head.x == food.x && head.y == food.y){
        snake.push(head);
        audio.play();
        incrementScore();

        let x = randomPosition();
        let y = randomPosition();

        //garante que a comida n va nascer em cima da cobra/cabeça e faz ela nascer aleatoria
        while(snake.find((position) => position.x == x && position.y == y)){
            x = randomPosition();
            y = randomPosition();
        }
        
        food.x = x;
        food.y = y;

        food.color = randomColor();

    }

}

const checkColision = () => {
    const head = snake[snake.length - 1];
    const canvasLimit = canvas.width - size;
    //haha
    const neckIndice = snake.length - 2;
    const wallCollision = head.x < 0 || head.x > canvasLimit || head.y < 0 || head.y > canvasLimit

    const selfColision = snake.find((position, index) =>{
        return index < neckIndice && position.x == head.x && position.y == head.y
    });

    if(wallCollision || selfColision) {
        gameOver();

    }
}

const gameOver = () => {
    direction = undefined;

    menu.style.display = "flex";
    finalScore.innerText = score.innerText;
    canvas.style.filter = "blur(3px)";
}

//jogo em loop, igual func _delta()
const gameLoop = ()=>{
    clearInterval(loopId);

    ctx.clearRect(0, 0, 600, 600);
    drawGrind();
    drawFood();
    moveSnake();
    drawSnake();
    checkEat();
    checkColision();

    loopId = setTimeout(() =>{
        gameLoop();

    }, 200);//mile segundo/quanto - tempo + velocidade
}

gameLoop();

//movimento por clicar em teclas
document.addEventListener("keydown", ({key})=> { 
    if(key == "ArrowRight" && direction != "left"){
        direction = "right";
    }
    if(key == "ArrowLeft" && direction != "right"){
        direction = "left";
    }
    if(key == "ArrowUp" && direction != "down"){
        direction = "up";
    }
    if(key == "ArrowDown" && direction != "up"){
        direction = "down";
    }

});


//botao de jogar novamente
buttonPlay.addEventListener("click", () => {
    score.innerText = "00";
    menu.style.display = "none";
    canvas.style.filter = "none";

    snake = [{x: 270, y: 240}];
})
