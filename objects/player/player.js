class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
      
        this.radius = 84;
        this.baseSpeed = 200;
        this.speed = 200;
        this.cardImage = new Image()
        this.cardImage.src = "assets/player/knowledgeKnight.png";
        this.attackMultiplier = 4;
        this.pointsMultiplier = 2;
        this.penaltyMultiplier = 0;
        this.fillcolour = "dodgerblue";
        this.strokeStyle = "white";
        this.fillStyle = "white";

        this.hp = 100;
        this.baseAttack = 5;
        this.attack = 5;
        this.points = 0;
        this.defeatedCards = 0;
        this.hitCooldown = 0;
        this.name = "Devendra";
        this.speedMultiplier = 2;
        this.penalty = 10;
        this.penaltyCount = 0;
    }

    update(dt,cardManager) {

      if (this.hitCooldown > 0)
        this.hitCooldown -= dt;

      let dx = 0;
      let dy = 0;

      if (keys["w"] || keys["arrowup"]) dy--;
      if (keys["s"] || keys["arrowdown"]) dy++;
      if (keys["a"] || keys["arrowleft"]) dx--;
      if (keys["d"] || keys["arrowright"]) dx++;

      const length = Math.hypot(dx, dy);

      if (length > 0) {
          dx /= length;
          dy /= length;
      }

      const moveX = dx * this.speed * dt;
      const moveY = dy * this.speed * dt;

      // Try moving on X
      this.x += moveX;

      if (cardManager.checkMovementCollision(this)) {
        this.x -= moveX;
      }

      // Try moving on Y
      this.y += moveY;

      if (cardManager.checkMovementCollision(this)) {
        this.y -= moveY;
      } 

      this.x = Math.max(
        WORLD_MIN + this.radius,
        Math.min(this.x, WORLD_MAX - this.radius)
      );

      this.y = Math.max(
        WORLD_MIN + this.radius,
        Math.min(this.y, WORLD_MAX - this.radius)
      );

    }

    applyPenalty(card) {

      this.hitCooldown = 0.5;
      this.points = Math.max(0, this.points - this.penalty);
      this.penaltyCount = this.penaltyCount + 1

      const dx = this.x - card.x;
      const dy = this.y - card.y;

      const len = Math.hypot(dx, dy);

      if (len > 0) {
          this.x += (dx / len) * 40;
          this.y += (dy / len) * 40;
     }
    }

    /*draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);

        ctx.fillStyle = "dodgerblue";
        ctx.fill();

        ctx.strokeStyle = "white";
        ctx.lineWidth = 3;
        ctx.stroke();
    }*/
    
    

    draw(ctx) {

      const SCALE = 1;   // Change this one value
      const TEXT_SCALE = 1;

      const radius = this.radius * SCALE;
      const border = 7.5 * SCALE;
      const fontSize = 50 * TEXT_SCALE;
      const attackOffset = 25 * TEXT_SCALE;

      // Player circle
      ctx.beginPath();
      ctx.arc(this.x, this.y, radius, 0, Math.PI * 2);

      ctx.fillStyle = this.fillcolour;
      ctx.fill();

      ctx.strokeStyle = this.strokeStyle;
      ctx.lineWidth = border;
      ctx.stroke();

      // Stats
      ctx.fillStyle = this.fillStyle;
      ctx.font = `bold ${fontSize}px Arial`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      ctx.fillText(
        this.attack.toFixed(1),
        this.x,
        this.y
      );


    }

}
