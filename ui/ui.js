function drawLeaderboard(ctx, canvas, players) {

    const w = 720;
    const rowHeight = 48;
    const topPadding = 65;
    const bottomPadding = 20;

    const h = topPadding + players.length * rowHeight + bottomPadding;

    const x = (canvas.width - w) / 2;
    const y = 15;

    const leaderboard = [...players].sort((a, b) => b.points - a.points);

    // Shadow
    ctx.fillStyle = "rgba(0,0,0,0.25)";
    ctx.beginPath();
    ctx.roundRect(x + 4, y + 4, w, h, 15);
    ctx.fill();

    // Background
    ctx.fillStyle = "rgba(255,255,255,0.96)";
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 15);
    ctx.fill();

    // Border
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Trophy
    ctx.font = "20px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#b8860b";
    //ctx.fillText("🏆 SCORE", x + w / 2, y + 22);
    ctx.fillText("🏆 LEADERBOARD", x + w / 2, y + 22);

    // Score
    //ctx.font = "bold 34px Arial";
    //ctx.fillStyle = "#222";
    //ctx.fillText(players[0].points, x + w / 2, y + 50);

    ctx.font = "bold 34px Arial";
    ctx.fillStyle = "#222";
    ctx.textAlign = "left";

    leaderboard.forEach((p, index) => {

      //const yPos = y + 40 + index * 30;

      const yPos = y + 65 + index * 32;

      const rank =
        index === 0 ? "🥇" :
        index === 1 ? "🥈" :
        index === 2 ? "🥉" : `${index + 1}.`;

      ctx.fillText(
          `${rank} ${p.name}`,
          x + 15,
          yPos
      );

      speed = p.speed/100.0

      ctx.textAlign = "right";

      ctx.fillText(
          `${p.points} VP   Lv ${p.attack.toFixed(1)}    Spd ${speed.toFixed(1)}`,
          x + w - 15,
          yPos
      );

      ctx.textAlign = "left";
    });


}

function drawGameOver(ctx, canvas, player) {

    // Dark overlay
    ctx.fillStyle = "rgba(0,0,0,0.85)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // GAME OVER
    ctx.fillStyle = "#ff4040";
    ctx.font = "bold 72px Arial";
    ctx.textAlign = "center";
    ctx.fillText(
        "GAME OVER",
        canvas.width / 2,
        canvas.height / 2 - 120
    );

    // Final Score
    ctx.fillStyle = "#FFD700";
    ctx.font = "bold 42px Arial";
    ctx.fillText(
        `Score : ${player.points}`,
        canvas.width / 2,
        canvas.height / 2 - 20
    );

    // Small separator
    ctx.strokeStyle = "#666";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 180, canvas.height / 2 + 30);
    ctx.lineTo(canvas.width / 2 + 180, canvas.height / 2 + 30);
    ctx.stroke();

    // Restart instruction
    ctx.fillStyle = "white";
    ctx.font = "28px Arial";
    ctx.fillText(
        "Press ENTER to Play Again",
        canvas.width / 2,
        canvas.height / 2 + 90
    );

    // Tip
    ctx.fillStyle = "#bbbbbb";
    ctx.font = "22px Arial";
    ctx.fillText(
        "Can you beat your previous score?",
        canvas.width / 2,
        canvas.height / 2 + 140
    );

    ctx.textAlign = "left";
}

