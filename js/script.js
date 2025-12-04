// ==============================
// 1. Variáveis principais
// ==============================
const game = document.getElementById("game");
const cells = [];

let snake = [
    { x: 3, y: 0 },
    { x: 2, y: 0 },
    { x: 1, y: 0 }
];

let direction = { x: 1, y: 0 };
let food = { x: 5, y: 5 };
let score = 0;
let highscore = Number(localStorage.getItem("snakeHighscore")) || 0;

let previousSnakeCells = [];
let previousFoodCell = null;

let lastUpdate = 0;
let speed = 8;
let animLoop = null;

document.getElementById("highscore").textContent = "Recorde: " + highscore;


// ==============================
// 2. Criar tabuleiro (400 células)
// ==============================
for (let i = 0; i < 400; i++) {
    let div = document.createElement("div");
    div.classList.add("cell");
    game.appendChild(div);
    cells.push(div);
}


// ==============================
// 3. Funções de desenho
// ==============================
function drawnSnake() {
    previousSnakeCells.forEach(i =>
        cells[i]?.classList.remove("snake")
    );

    let newSnakeCells = [];

    snake.forEach(part => {
        let index = part.y * 20 + part.x;
        cells[index].classList.add("snake");
        newSnakeCells.push(index);
    });

    previousSnakeCells = newSnakeCells;
}

function drawnFood() {
    if (previousFoodCell !== null) {
        cells[previousFoodCell].classList.remove("food");
    }

    let index = food.y * 20 + food.x;
    cells[index].classList.add("food");
    previousFoodCell = index;
}

function draw() {
    drawnSnake();
    drawnFood();
}


// ==============================
// 4. Lógica do jogo
// ==============================
function update() {
    let head = snake[0];
    let newhead = {
        x: head.x + direction.x,
        y: head.y + direction.y
    };

    // parede
    if (newhead.x < 0 || newhead.x > 19 || newhead.y < 0 || newhead.y > 19) {
        return gameOver("Você bateu na parede!");
    }

    // corpo
    if (snake.some(p => p.x === newhead.x && p.y === newhead.y)) {
        return gameOver("Você bateu no próprio corpo!");
    }

    snake.unshift(newhead);

    // comeu comida
    if (newhead.x === food.x && newhead.y === food.y) {

        score++;
        document.getElementById("score").textContent = "Pontos: " + score;

        if (score > highscore) {
            highscore = score;
            localStorage.setItem("snakeHighscore", highscore);
            document.getElementById("highscore").textContent = "Recorde: " + highscore;
        }

        spawnFood();
    } else {
        snake.pop();
    }
}


// ==============================
// 5. Criar comida
// ==============================
function spawnFood() {

    let valid = false;

    while (!valid) {
        let newFood = {
            x: Math.floor(Math.random() * 20),
            y: Math.floor(Math.random() * 20)
        };

        valid = !snake.some(part =>
            part.x === newFood.x && part.y === newFood.y
        );

        if (valid) {
            food = newFood;
        }
    }
}


// ==============================
// 6. GAME OVER
// ==============================
function gameOver(reason) {
    document.getElementById("reason").textContent = reason;
    document.getElementById("gameover").classList.add("show");

    cancelAnimationFrame(animLoop);

    document.getElementById("restartBtn").onclick = () => location.reload();
}


// ==============================
// 7. Loop principal
// ==============================
function gameLoop(timestamp) {

    if (timestamp - lastUpdate > 1000 / speed) {
        update();
        lastUpdate = timestamp;
    }

    draw();
    animLoop = requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);


// ==============================
// 8. Controles
// ==============================
document.addEventListener("keydown", e => {
    if (e.key === "ArrowUp" && direction.y === 0) direction = { x: 0, y: -1 };
    if (e.key === "ArrowDown" && direction.y === 0) direction = { x: 0, y: 1 };
    if (e.key === "ArrowLeft" && direction.x === 0) direction = { x: -1, y: 0 };
    if (e.key === "ArrowRight" && direction.x === 0) direction = { x: 1, y: 0 };
});


// ==============================
// 9. Primeiro desenho
// ==============================
draw();
