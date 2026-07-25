class FightManager {

    constructor() {
        this.active = false;

        this.player = null;
        this.card = null;

        this.result = null;

        this.timer = 0;
        this.duration = 0.25;

        this.playerOffset = 0;
        this.cardScale = 1;
        this.playerScale = 1;
        this.floatingTexts = [];
    }

    startFight(player, card) {

        this.active = true;

        this.player = player;
        this.card = card;

        this.floatingTexts.push({
          text: player.attack >= card.value
            ? "+" + card.value
            : "-" + player.penalty,
            x: card.x,
            y: card.y,
            vy: -120,
            life: 0.8,
            maxLife: 0.8,
            color: player.attack >= card.value ? "gold" : "red"
         });
        console.log(this.floatingTexts);

        this.timer = 0;

        this.result =
            player.attack >= card.value
                ? "consume"
                : "gameOver";
    }

    update(dt) {

        if (!this.active) return;

        this.timer += dt;

        const t = Math.min(this.timer / this.duration, 1);

        const distance = Math.sin(t * Math.PI) * 180;


        if (this.result === "consume") {

            this.playerOffset = distance;
            this.cardScale = 1 - t;
            this.playerScale = 1;

        } else {

            this.playerOffset = distance * 0.25;
            this.playerScale = 1 - t * 0.5;
            this.cardScale = 1;
        }

        if (t < 1)
            return;

        this.active = false;

        if (this.result === "consume") {

            this.player.points += this.card.value;

            // Optional progression
            // this.player.value = Math.max(this.player.value, this.card.value + 1);

            return "consume";
        }

        return "penalty";
    }

   draw(ctx) {

      for (const t of this.floatingTexts) {

          ctx.save();

          ctx.globalAlpha = t.life / t.maxLife;

          ctx.font = "bold 108px Arial";
          ctx.textAlign = "center";

          ctx.strokeStyle = "black";
          ctx.lineWidth = 10;
          ctx.strokeText(t.text, t.x, t.y);

          ctx.fillStyle = t.color;
          ctx.fillText(t.text, t.x, t.y);

          ctx.restore();
        }
    }

    updateFloatingTexts(dt) {

        for (let i = this.floatingTexts.length - 1; i >= 0; i--) {

            const t = this.floatingTexts[i];

            t.life -= dt;
            t.y += t.vy * dt;
            t.vy += 180 * dt;

            if (t.life <= 0) {
              this.floatingTexts.splice(i, 1);
            }
      }
    }

    getPlayerOffset() {

        if (!this.active)
            return 0;

        return this.playerOffset;
    }

    getPlayerScale() {

        if (!this.active)
            return 1;

        return this.playerScale;
    }

    getCardScale(card) {

        if (!this.active)
            return 1;

        if (card !== this.card)
            return 1;

        return this.cardScale;
    }

    isAnimatingCard(card) {

        return this.active && this.card === card;
    }
}
