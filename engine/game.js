const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const world = new World();
const player = new Player(0, 0);
const camera = new Camera();

let lastTime = 0;
let fps = 0;
let gameState = "explore";

const cardManager = new CardManager();
const fightManager = new FightManager();

window.addEventListener("keydown", (e) => {

    if (gameState !== "gameOver") return;

    if (e.key === "Enter") {
        location.reload();
    }

});


function gameLoop(timestamp) {

    const dt = (timestamp - lastTime) / 1000;
    lastTime = timestamp;

    fps = Math.round(1 / dt);
     
    if (gameState === "explore") {

       player.update(dt);

       const touchedCard = cardManager.checkCollision(player);

       if (touchedCard) {
          gameState = "fight";
          fightManager.startFight(player,touchedCard);
          //fightManager.update(dt);
          //console.log("Fight started!");
      }
    }
    else if (gameState === "fight") {
        const result =  fightManager.update(dt);
        if (result === "playerWon") {

          gameState = "explore";

          cardManager.removeCard(fightManager.card);

          player.hp = 100;
          player.defeatedCards += 1
          player.attack = player.baseAttack + (2*player.defeatedCards/10)
          player.defense =  player.baseDefense + (2*player.defeatedCards/10)
          player.speed = player.baseSpeed * (player.attack / player.baseAttack)
          player.draw(ctx)
        }

        if (result === "gameOver") {

          gameState = "gameOver";
        }

    }

    camera.update(player);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();

    ctx.translate(-camera.x, -camera.y);

    world.draw(ctx);
    cardManager.draw(ctx);
    player.draw(ctx);

    //ctx.save();
    //ctx.setTransform(1, 0, 0, 1, 0, 0);

    ctx.restore();
    drawScorePanel(ctx, canvas, player);


    // Draw UI in screen coordinates
    fightManager.draw(ctx, canvas);

    ctx.fillStyle = "white";
    ctx.font = "18px Arial";

    ctx.fillText(`FPS : ${fps}`, 20, 30);
    ctx.fillText(`Player X : ${Math.round(player.x)}`,20,60);
    ctx.fillText(`Player Y : ${Math.round(player.y)}`,20,90);
    
    if (gameState === "gameOver") {
        drawGameOver(ctx, canvas, player);
    }

    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
