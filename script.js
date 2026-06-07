document.addEventListener("DOMContentLoaded", function(){
    const gameArena = document.getElementById("game-arena");

    const arenaSize = 600;
    const cellSize = 20;

    let score = 0;
    let gameStarted = false;
    // Initial snake and food positions
    // move snake by increasing x or y by cellSize
    let snake = [{x : 200, y : 200}, {x : 180, y : 200}, {x : 160, y : 200}]; // [ head, body, tail ]
    let food = {x : 300, y : 300};

    let dx = cellSize; // Initial movement direction (right)
    let dy = 0;

    let gameIntervalId;  // store interval ID 
    let gameSpeed = 200; // Initial speed (milliseconds)

    InitiateGame();

    function InitiateGame(){
        const scoreBoard = document.createElement("div");
        // give a id to that div
        scoreBoard.id = "score-board";

        // add score board before game areana field
        document.body.insertBefore(scoreBoard, gameArena);

        // add a start button after game arena field(by default element will add at end)
        const startButton = document.createElement("button");
        startButton.textContent = "Start Game";
        // add class name to start button 
        startButton.classList.add("start-button");
        document.body.appendChild(startButton);

        // add event listener to start button
        startButton.addEventListener("click", ()=>{
            // hide start button after clicking
            startButton.style.display = "none";
            runGame();
        })

    }

    function runGame(){
        if(!gameStarted){
            gameStarted = true;
            document.addEventListener("keydown", changeDirection);
            gameLoop(); // Implement game loop
        }
    }

    function changeDirection(e){
        console.log("Key Pressed : ", e);

        const isGoingUp = dy === -cellSize;
        const isGoingDown = dy === cellSize;
        const isGoingLeft = dx === -cellSize;
        const isGoingRight = dx == cellSize;
        // Prevent snake from reversing

        // up key && moving up already && not moving down
        if(e.key === "ArrowUp" && !isGoingDown){
            dx = 0; // set to 0 else snake will move diagonally
            dy = -cellSize;
        }else if(e.key === "ArrowDown" && !isGoingUp){
            dx = 0;
            dy = cellSize;
        }else if(e.key === "ArrowLeft" && !isGoingRight){
            dx = -cellSize;
            dy = 0;
        }else if(e.key === "ArrowRight" && !isGoingLeft){
            dx = cellSize;
            dy = 0
        }
    }


    // Draw snake and food 
    function drawFoodAndSnake(){
        // clear game arena before redrawing
        gameArena.innerHTML = "";

        // draw snake
        snake.forEach((snakeCell)=>{
            const snakeElement = drawDiv(snakeCell.x, snakeCell.y, "snake");
            gameArena.appendChild(snakeElement)
        })
        // draw food
        const foodElement = drawDiv(food.x, food.y, "food");
        gameArena.appendChild(foodElement);
    }

    function drawDiv(x, y, className){
        const element = document.createElement("div");
        // add class name to that element 
        element.classList.add(className);
        // set position as per given position
        // Note - start position of a cell is top left corner of that cell
        element.style.left = `${x}px`;
        element.style.top = `${y}px`;

        return element;
    }

    function gameLoop(){
        // interval id is required to stop them game or change speed for interval
        gameIntervalId = setInterval(() =>{
            if(isGameOver()){
                clearInterval(gameIntervalId);  // Builtin method 
                gameStarted = false;
                alert("Game Over! Your score: " + score);
                return;
            }
            moveSnake();
            drawFoodAndSnake();
            drawScoreBoard();
        }, gameSpeed);
    }

    function isGameOver(){
        // snake collides with itself
        for(let i = 1; i < snake.length; i++){
            if(snake[0].x === snake[i].x && snake[0].y === snake[i].y){
                return true;
            }
        }
        // snake collides with walls (snake head is out of bounds)
        const hitByLeftWall = snake[0].x < 0;
        const hitByRightWall = snake[0].x > arenaSize - cellSize;
        const hitByTopWall = snake[0].y < 0;
        const hitByBoottomWall = snake[0].y > arenaSize - cellSize;
        

        return hitByLeftWall || hitByRightWall || hitByTopWall || hitByBoottomWall;
    }    

    function moveSnake(){
        const newHead = { x : snake[0].x + dx, y : snake[0].y + dy};
        // add new head to the front of the snake
        snake.unshift(newHead);

        // check if snake has eaten the food
        if(snake[0].x === food.x && snake[0].y === food.y){
            score += 10;
            moveFood();
            // increase speed every time food is eaten
            if(gameSpeed > 50){
                clearInterval(gameIntervalId);
                gameSpeed -= 10;
                gameLoop();
            }
        }else{
            // remove the tail of the snake because we are moving snake by adding newhead
            // and if we are not eating food then we need to remove the tail to maintain the length of the snake
            snake.pop();
        }
    }

    function moveFood(){
        let newX;
        let newY;

        // ensure food does not spawn on the snake
        do{
            newX = Math.floor(Math.random() * 30) * cellSize; // 30 because arena size is 600 and cell size is 20
            newY = Math.floor(Math.random() * 30) * cellSize;
        }while(snake.some(snakeCell => snakeCell.x === newX && snakeCell.y == newY));

        food = {x : newX, y : newY};
    }


    function drawScoreBoard(){
        const scoreBoard = document.getElementById("score-board");
        scoreBoard.textContent = "Score : " + score;
    }
    

})