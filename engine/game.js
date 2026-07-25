const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const world = new World();

const players = [
    new Player(-100, 0),
    //new Tortoise(100, 0),
    //new Elephant(0,100),
    //new Rabbit(0,-100)
];

const player = players[0];
/*const tortoise = players[1];
const elephant = players[2];
const rabbit = players[3];*/

const camera = new Camera();


let lastTime = 0;
let fps = 0;
let gameState = "explore";
let gameTime = 0;

const GAME_DURATION = 300; // 5 minutes
const SPEED_MULTIPLIER = 10;

const cardManager = new CardManager();
//const fightManager = new FightManager();
const effectsManager = new EffectsManager();

let currentCard = null;

const input = new InputManager(canvas);

window.addEventListener("keydown", (e) => {

    if (gameState !== "gameOver") return;

    if (e.key === "Enter") {
        location.reload();
    }

});


function canAnswerQuestion() {

    if (gameState !== "question") return false;

    if (input.hoveredAnswer === -1) return false;

    return true;
}




canvas.addEventListener("mousedown", () => {

    if (!canAnswerQuestion()) return;

    answerQuestion(input.hoveredAnswer);

});


/*canvas.addEventListener("mousedown", () => {
    input.pressedAnswer = input.hoveredAnswer;
    if (gameState !== "question") return;

    if (input.hoveredAnswer === -1) return; 

    answerQuestion(input.hoveredAnswer);

});*/

function answerQuestion(answer) {

    if (answer === currentCard.answer) {

        player.points += 4;

        effectsManager.addFloatingText(
            "+4",
            currentCard.x,
            currentCard.y,
            "#4CAF50"
        );

    } else {

        player.points -= 1;

        effectsManager.addFloatingText(
            "-1",
            currentCard.x,
            currentCard.y,
            "#F44336"
        );

    }

    cardManager.removeCard(currentCard);

    currentCard = null;
    gameState = "explore";

    input.hoveredAnswer = -1;
    input.pressedAnswer = -1;
}

canvas.addEventListener("mouseup", () => {
    input.pressedAnswer = -1;
});

function updateTimer(dt) {

    if (gameState !== "gameOver") {
        gameTime += dt;
    }

    if (gameTime >= GAME_DURATION) {
        gameState = "gameOver";
    }

}


function updateGame(dt) {

    if (gameState === "explore") {

        player.update(dt, cardManager);

        if (player.hitCooldown <= 0) {

            const touchedCard = cardManager.checkCollision(player);

            if (touchedCard) {
                currentCard = touchedCard;
                console.log("Question:", currentCard.answer);
                gameState = "question";
            }
        }
    }

    player.speed =
        (player.baseSpeed + gameTime * player.speedMultiplier + player.points * player.pointsMultiplier)
}

function drawWorld() {
  
  ctx.save();

  ctx.translate(-camera.x, -camera.y);

  world.draw(ctx);
  cardManager.draw(ctx);
  player.draw(ctx);
  effectsManager.draw(ctx);

  ctx.restore();

}


function drawStatusPanel() {

    const remaining = Math.max(0, GAME_DURATION - gameTime);
    const minutes = Math.floor(remaining / 60);
    const seconds = Math.floor(remaining % 60);

    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.direction = "ltr";

    const panelX = 100;
    const panelY = 100;
    const panelWidth = 400;
    const panelHeight = 180;

    // Shadow
    ctx.shadowColor = "rgba(0,0,0,0.35)";
    ctx.shadowBlur = 15;
    ctx.shadowOffsetY = 4;

    // Background
    ctx.fillStyle = "rgba(35,45,60,0.85)";
    ctx.fillRect(panelX, panelY, panelWidth, panelHeight);

    // Border
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "#F6C445";
    ctx.lineWidth = 5;
    ctx.strokeRect(panelX, panelY, panelWidth, panelHeight);

    // Title
    ctx.fillStyle = "#F6C445";
    ctx.font = "bold 22px Arial";
    ctx.textBaseline = "top";
    ctx.fillText("STATUS", panelX + 16, panelY + 12);

    // Divider
    ctx.strokeStyle = "rgba(255,255,255,0.25)";
    ctx.beginPath();
    ctx.moveTo(panelX + 15, panelY + 42);
    ctx.lineTo(panelX + panelWidth - 15, panelY + 42);
    ctx.stroke();

    // Content
    ctx.fillStyle = "white";
    ctx.font = "bold 32px Arial";

    ctx.fillText(
      `Time : ${minutes}:${seconds.toString().padStart(2, "0")}`,
      panelX + 18,
      panelY + 58
    );

    ctx.font = "bold 26px Arial";
    ctx.fillText(
      `X : ${Math.round(player.x)}`,
      panelX + 18,
      panelY + 94
    );

    ctx.fillText(
      `Y : ${Math.round(player.y)}`,
      panelX + 18,
      panelY + 126
    );


}



function gameLoop(timestamp) {

    const dt = (timestamp - lastTime) / 1000;
    lastTime = timestamp;

    fps = Math.round(1 / dt);

    const nearby = cardManager.isCardNearby(player.x, player.y, 2500);
    //canvas.style.backgroundColor = nearby ? "#1b5e20" : "#7f0000";
    world.backgroundColor = nearby ? "#3fa34d" : "#b22222"; 

    /*tortoise.update(dt, cardManager, gameTime);
    elephant.update(dt, cardManager, gameTime);
    rabbit.update(dt, cardManager, gameTime);*/

    updateTimer(dt);

    effectsManager.update(dt);
     
    updateGame(dt);


    camera.update(player);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawWorld();

    if (gameState === "question") {
      drawQuestionPopup(ctx,canvas,currentCard,input.hoveredAnswer,input.pressedAnswer);
    }

    //drawScorePanel(ctx, canvas, player);
    drawLeaderboard(ctx, canvas, players);
    
    // Reset to screen coordinates
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    drawStatusPanel();
  
    ctx.restore();   

    if (gameState === "gameOver") {
        drawGameOver(ctx, canvas, player);
    }

    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
