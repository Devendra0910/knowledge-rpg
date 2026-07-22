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
let gameTime = 0;

const GAME_DURATION = 300; // 5 minutes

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

    const nearby = cardManager.isCardNearby(player.x, player.y, 2500);
    //canvas.style.backgroundColor = nearby ? "#1b5e20" : "#7f0000";
    world.backgroundColor = nearby ? "#3fa34d" : "#b22222";  

    if (gameState !== "gameOver") {
      gameTime += dt;
    }

    if (gameTime >= GAME_DURATION) {
      gameState = "gameOver";
    }

    fightManager.updateFloatingTexts(dt);
     
    if (gameState === "explore") {

       player.update(dt);


       let touchedCard = null;

       if (player.hitCooldown <= 0) {
          touchedCard = cardManager.checkCollision(player);
       }

       if (touchedCard) {
          gameState = "fight";
          fightManager.startFight(player,touchedCard);
          //fightManager.update(dt);
          //console.log("Fight started!");
      }
    }
    else if (gameState === "fight") {
        const result =  fightManager.update(dt);
        if (result === "consume") {

          gameState = "explore";

          cardManager.removeCard(fightManager.card);

          player.hp = 100;
          player.defeatedCards += 1
          player.attack = player.baseAttack + (player.defeatedCards/10)
          player.speed = player.baseSpeed * (player.attack / player.baseAttack)
          player.draw(ctx)
        }

        if (result === "penalty") {

          gameState = "explore";
          player.hitCooldown = 0.5;
          player.points = Math.max(0, player.points - 5);
          const dx = player.x - fightManager.card.x;
          const dy = player.y - fightManager.card.y;

          const len = Math.hypot(dx, dy);

          player.x += (dx / len) * 40;
          player.y += (dy / len) * 40;
        }

    }

    camera.update(player);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();

    ctx.translate(-camera.x, -camera.y);

    world.draw(ctx);
    cardManager.draw(ctx);
    player.draw(ctx);

    fightManager.draw(ctx);

    //ctx.save();
    //ctx.setTransform(1, 0, 0, 1, 0, 0);

    ctx.restore();
    drawScorePanel(ctx, canvas, player);
    
    // Reset to screen coordinates
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    const q = cardManager.getNearestInQuadrants(player.x, player.y);

		ctx.fillStyle = "white";
		ctx.font = "bold 48px Arial";

    TEXT_GAP = 35

		ctx.textAlign = "left";
		ctx.fillText(`Nearest Card Distance: ↖ ${Math.round(q.nw)}`, TEXT_GAP, TEXT_GAP);

		ctx.textAlign = "right";
		ctx.fillText(`Nearest Card Distance: ↗ ${Math.round(q.ne)}`, canvas.width - TEXT_GAP, TEXT_GAP);

		ctx.textAlign = "left";
		ctx.fillText(`Nearest Card Distance: ↙ ${Math.round(q.sw)}`, TEXT_GAP, canvas.height - TEXT_GAP);

		ctx.textAlign = "right";
		ctx.fillText(`Nearest Card Distance ↘ ${Math.round(q.se)}`, canvas.width - TEXT_GAP, canvas.height - TEXT_GAP);    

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

    ctx.restore();   

    if (gameState === "gameOver") {
        drawGameOver(ctx, canvas, player);
    }

    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
