function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
}


function drawQuestionPopup(ctx, canvas, card, hoveredAnswer , pressedAnswer) {

    

    ctx.fillStyle = "rgba(0,0,0,0.6)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const w = 650;
    const h = 880;

    const x = (canvas.width - w) / 2;
    const y = 180 //(canvas.height - h) / 2;

    ctx.fillStyle = "#f8f8f5";
    ctx.shadowColor = "rgba(0,0,0,0.35)";
    ctx.shadowBlur = 30;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 10;


    roundRect(ctx, x, y, w, h, 20);
    ctx.fill();

    ctx.strokeStyle = "#8B6B2E";
    ctx.lineWidth = 5;

    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;



    const cardWidth = 325;
    const cardHeight = 480;

    ctx.shadowColor = "rgba(0,0,0,0.28)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 8;

   ctx.drawImage(
      card.image,
      x + (w - cardWidth) / 2,
      y + 90,
      cardWidth,
      cardHeight
   );

   ctx.shadowBlur = 0;
   ctx.shadowOffsetX = 0;
   ctx.shadowOffsetY = 0;

   ctx.textAlign = "center";

   ctx.shadowColor = "rgba(255,255,255,0.7)";
   ctx.shadowBlur = 4;

   ctx.fillStyle = "#1E3A5F";
   ctx.font = "bold 46px Arial";

   ctx.fillText(
      "Choose the Correct Answer",
      canvas.width / 2,
      y + 55
   );

   ctx.shadowBlur = 0;

   const buttonSize = 70;
   const gap = 10;

   const startX = x + (w - (7 * buttonSize + 6 * gap)) / 2;
   const startY = y + 610;

   ctx.font = "bold 28px Arial";
   ctx.textAlign = "center";
   ctx.textBaseline = "middle";

   for (let i = 0; i <= 20; i++) {

     const row = Math.floor(i / 7);
     const col = i % 7;

     const bx = startX + col * (buttonSize + gap);
     const by = startY + row * (buttonSize + gap);

     const isHovered = (hoveredAnswer === i);
     const drawSize = isHovered ? buttonSize * 1.08 : buttonSize;

     const drawX = bx - (drawSize - buttonSize) / 2;
     const drawY = by - (drawSize - buttonSize) / 2;

     const pressOffset = (pressedAnswer === i) ? 2 : 0; 

     const radius = 12;

     // Shadow
     if (isHovered) {
      ctx.shadowColor = "#FFD54A";
      ctx.shadowBlur = 20;
      ctx.shadowOffsetY = 0;
    } else {
      ctx.shadowColor = "rgba(0,0,0,0.35)";
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 4;
    }

     // Gradient
     const gradient = ctx.createLinearGradient(drawX,drawY + pressOffset ,drawX,drawY + pressOffset + drawSize);

     gradient.addColorStop(0, "#3d5a80");
     gradient.addColorStop(1, "#1b263b");

     roundRect(ctx, drawX, drawY, drawSize, drawSize, radius);

     ctx.fillStyle = gradient;
     ctx.fill();

     ctx.shadowBlur = 0;
     ctx.shadowOffsetY = 0;

     // Gold border
     ctx.lineWidth = 3;
     ctx.strokeStyle = isHovered ? "#FFE87C" : "#CDA434";
     ctx.stroke();

     // Small highlight
     ctx.beginPath();
     ctx.moveTo(drawX + 10, drawY + pressOffset + 12);
     ctx.lineTo(drawX + buttonSize - 10, drawY + pressOffset + 12);
     ctx.fillText(i,bx + buttonSize / 2,by + buttonSize / 2 + 1);
     ctx.strokeStyle = "rgba(255,255,255,0.25)";
     ctx.lineWidth = 2;
     ctx.stroke();

     // Number
     ctx.fillStyle = "white";
     ctx.font = "bold 30px Arial";
     ctx.textAlign = "center";
     ctx.textBaseline = "middle";

     ctx.fillText(i,drawX + drawSize / 2,drawY + pressOffset + drawSize / 2);

    }
}
