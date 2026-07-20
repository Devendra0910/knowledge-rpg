class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
      
        this.radius = 84;
        this.baseSpeed = 250;
        this.speed = 400;
        this.cardImage = new Image()
        this.cardImage.src = "assets/player/knowledgeKnight.png";

        this.hp = 100;
        this.baseAttack = 5;
        this.baseDefense = 5;
        this.attack = 5;
        this.defense = 5;
        this.points = 0;
        this.defeatedCards = 0;
    }

    update(dt) {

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

      this.x += dx * this.speed * dt;
      this.y += dy * this.speed * dt;

      this.x = Math.max(
        WORLD_MIN + this.radius,
        Math.min(this.x, WORLD_MAX - this.radius)
      );

      this.y = Math.max(
        WORLD_MIN + this.radius,
        Math.min(this.y, WORLD_MAX - this.radius)
      );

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
      const fontSize = 35 * TEXT_SCALE;
      const attackOffset = 25 * TEXT_SCALE;
      const defenseOffset = 30 * TEXT_SCALE;

      // Player circle
      ctx.beginPath();
      ctx.arc(this.x, this.y, radius, 0, Math.PI * 2);

      ctx.fillStyle = "dodgerblue";
      ctx.fill();

      ctx.strokeStyle = "white";
      ctx.lineWidth = border;
      ctx.stroke();

      // Stats
      ctx.fillStyle = "white";
      ctx.font = `bold ${fontSize}px Arial`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";


      ctx.fillText(
          `⚔ ${this.attack}`,
          this.x,
          this.y - attackOffset
      );

      ctx.fillText(
          `🛡 ${this.defense}`,
          this.x,
          this.y + defenseOffset
      );
    }

}
