class FightManager {

    constructor() {

      this.active = false;

      this.player = null;
      this.enemy = null;
      this.card = null;

      this.turn = "enemy";
      this.turnTimer = 0;

      this.animation = {
        active: false,
        attacker: null,
        timer: 0,
        duration: 0.25,
        damage: 0
      };

      this.damageTexts = [];
    }

    startFight(player, card) {

      this.active = true;

      this.player = player;
      this.enemy = card;
      this.card = card;

      this.turn = "enemy";
      this.turnTimer = 0;

      this.animation.active = false;
    }

    update(dt) {

      for (let i = this.damageTexts.length - 1; i >= 0; i--) {

          const d = this.damageTexts[i];

          d.life -= dt;
          d.yOffset += d.vy * dt;

          // slow down while moving upward
          d.vy += 180 * dt;

          if (d.life <= 0) {
            this.damageTexts.splice(i, 1);
          }
      }

      if (!this.active) return;

      if (this.animation.active) {

        this.animation.timer += dt;

        if (this.animation.timer >= this.animation.duration) {

          this.animation.active = false;

          if (this.animation.attacker === "enemy") {

              this.player.hp -= this.animation.damage;
              
              this.damageTexts.push({
                text: "-" + this.animation.damage,
                target: "player",
                yOffset: -120,
                vy: -90,
                life: 0.7,
                maxLife: 0.7
              });

              this.player.hp = Math.max(0, this.player.hp);

              if (this.player.hp <= 0) {
                  this.active = false;
                  return "gameOver";
              }

              this.turn = "player";
              this.turnTimer = 0;
          }
          else {

              this.enemy.hp -= this.animation.damage;
              
              this.damageTexts.push({
                text: "-" + this.animation.damage,
                target: "enemy",
                yOffset: -120,
                vy: -90,
                life: 0.7,
                maxLife: 0.7
              });

              this.enemy.hp = Math.max(0, this.enemy.hp);

              if (this.enemy.hp <= 0) {
                this.player.points += this.enemy.value;
                this.active = false;
                return "playerWon";
              }

              this.turn = "enemy";
              this.turnTimer = 0;
          }
        }

        return;
      }
        
      this.turnTimer += dt;
      if (this.turnTimer < 0.5) return;

      this.turnTimer = 0;

      if (this.turn === "enemy") {

          this.animation.active = true;
          this.animation.attacker = "enemy";
          this.animation.timer = 0;

          this.animation.damage = this.performAttack(
            this.enemy.attack,
            this.player.defense
          );

          this.turn = "enemyAnimation";
          return;
      }
      else {

          this.animation.active = true;
          this.animation.attacker = "player";
          this.animation.timer = 0;

          this.animation.damage = this.performAttack(this.player.attack,this.enemy.defense);

          this.turn = "playerAnimation";
          return;
          
      }
    }

    performAttack(attackerAttack, defenderDefense) {

        let damage = 0;

        for (let i = 0; i < 10; i++) {

          const attack = Math.floor(Math.random() * (attackerAttack + 1));
          const defense = Math.floor(Math.random() * (defenderDefense + 1));

          if (attack > defense) {
              damage += attack;
          }
      }

        return damage;
      }


    drawPanel(ctx, x, y, title, hp, attack, defense) {

      // ---------- Layout ----------
      const PANEL_WIDTH = 300;
      const PANEL_HEIGHT = 220;
      const PANEL_RADIUS = 20;

      const SHADOW_OFFSET = 7;
      const BORDER_WIDTH = 3;

      const PADDING_X = 25;

      const TITLE_Y = 42;

      const HP_BAR_Y = 65;
      const HP_BAR_WIDTH = 240;
      const HP_BAR_HEIGHT = 26;

      const HP_TEXT_X = PADDING_X + HP_BAR_WIDTH / 2;
      const HP_TEXT_Y = HP_BAR_Y + 19;

      const ATK_Y = 135;
      const DEF_Y = 175;

      // ---------- Colors ----------
      const PANEL_COLOR = "rgba(25,35,55,0.90)";
      const SHADOW_COLOR = "rgba(0,0,0,0.40)";
      const BORDER_COLOR = "#d4af37";
      const TITLE_COLOR = "#FFD700";
      const HP_BG_COLOR = "#444";
      const HP_FILL_COLOR = "#4CAF50";
      const HP_BORDER_COLOR = "#FFF";
      const HP_TEXT_COLOR = "#FFF";
      const ATK_COLOR = "#ff8080";
      const DEF_COLOR = "#80c8ff";

      // ---------- Shadow ----------
      ctx.fillStyle = SHADOW_COLOR;
      ctx.beginPath();
      ctx.roundRect(
          x + SHADOW_OFFSET,
          y + SHADOW_OFFSET,
          PANEL_WIDTH,
          PANEL_HEIGHT,
          PANEL_RADIUS
      );
      ctx.fill();

      // ---------- Panel ----------
      ctx.fillStyle = PANEL_COLOR;
      ctx.beginPath();
      ctx.roundRect(
          x,
          y,
          PANEL_WIDTH,
          PANEL_HEIGHT,
          PANEL_RADIUS
      );
      ctx.fill();

      // ---------- Border ----------
      ctx.strokeStyle = BORDER_COLOR;
      ctx.lineWidth = BORDER_WIDTH;
      ctx.stroke();

      // ---------- Title ----------
      ctx.fillStyle = TITLE_COLOR;
      ctx.font = "bold 22px Arial";
      ctx.textAlign = "left";
      ctx.fillText(title, x + PADDING_X, y + TITLE_Y);

      // ---------- HP Bar Background ----------
      ctx.fillStyle = HP_BG_COLOR;
      ctx.fillRect(
          x + PADDING_X,
          y + HP_BAR_Y,
          HP_BAR_WIDTH,
          HP_BAR_HEIGHT
      );

      // ---------- HP Bar ----------
      ctx.fillStyle = HP_FILL_COLOR;
      ctx.fillRect(
          x + PADDING_X,
          y + HP_BAR_Y,
          hp * HP_BAR_WIDTH / 100,
          HP_BAR_HEIGHT
      );

      ctx.strokeStyle = HP_BORDER_COLOR;
      ctx.strokeRect(
          x + PADDING_X,
          y + HP_BAR_Y,
          HP_BAR_WIDTH,
          HP_BAR_HEIGHT
      );

      // ---------- HP Text ----------
      ctx.fillStyle = HP_TEXT_COLOR;
      ctx.font = "bold 18px Arial";
      ctx.textAlign = "center";
      ctx.fillText(
          `${hp}/100`,
          x + HP_TEXT_X,
          y + HP_TEXT_Y
      );

      ctx.textAlign = "left";

      // ---------- Stats ----------
      ctx.font = "20px Arial";

      ctx.fillStyle = ATK_COLOR;
      ctx.fillText(
          `⚔ ATK : ${attack}`,
          x + PADDING_X,
          y + ATK_Y
      );

      ctx.fillStyle = DEF_COLOR;
      ctx.fillText(
          `🛡 DEF : ${defense}`,
          x + PADDING_X,
          y + DEF_Y
      );
   }


    draw(ctx, canvas) {

      if (!this.active) return;

      // Dark overlay
      ctx.fillStyle = "rgba(0,0,0,0.75)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw card
      const w = 360;
      const h = 540;

      const cardW = 400;
      const cardH = 600;

      const gap = 140;

      // <-- INSERT THE NEW CODE HERE

      let playerOffset = 0;
      let enemyOffset = 0;

      if (this.animation.active) {

          const t = this.animation.timer / this.animation.duration;

          const distance = Math.sin(t * Math.PI) * 300;
                  
          if (this.animation.attacker === "player") {
              playerOffset = distance;
              enemyOffset = distance * 0.15;
          } else {
            enemyOffset = -distance;
            playerOffset = -distance * 0.15;
          }
      }



      // Player card
      ctx.drawImage(
        this.player.cardImage,
        canvas.width / 2 - gap - cardW + playerOffset,
        canvas.height / 2 - cardH / 2 + 40,
        cardW,
        cardH
      );

      // Enemy card
      ctx.drawImage(
        this.card.image,
        canvas.width / 2 + gap + enemyOffset,
        canvas.height / 2 - cardH / 2 + 40,
        cardW,
        cardH
      );

      ctx.fillStyle = "#FFD700";
      ctx.font = "bold 48px Arial";
      ctx.textAlign = "center";

      ctx.fillText(
        "VS",
        canvas.width / 2,
        canvas.height / 2 + 20
      );

      ctx.textAlign = "left";

      // ---------- Battle Stats ----------
      
      this.drawPanel(
          ctx,
          canvas.width / 2 - 3.5*gap,
          40,
          "PLAYER",
          this.player.hp,
          this.player.attack,
          this.player.defense 
      );

      this.drawPanel(
        ctx,
        canvas.width / 2 + 1.5*gap,
        40,
        "ENEMY",
        this.enemy.hp,
        this.enemy.attack,
        this.enemy.defense
      );

      for (const d of this.damageTexts) {

          let x, y;

          if (d.target === "player") {

              x = canvas.width / 2 - gap * 0.55;
              y = canvas.height / 2 - 40 + d.yOffset;;

          } else {

              x = canvas.width / 2 + gap * 0.55;
              y = canvas.height / 2 - 40 + d.yOffset;
          }

          ctx.save();

          ctx.globalAlpha = d.life / d.maxLife;

          ctx.font = "bold 48px Arial";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";

          ctx.lineWidth = 6;
          ctx.strokeStyle = "black";
          ctx.strokeText(d.text, x, y);

          ctx.fillStyle = "#ff4040";
          ctx.fillText(d.text, x, y);

          ctx.restore();
      }


    }

}
