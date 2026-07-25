class EffectsManager {

    constructor() {
        this.floatingTexts = [];
    }

    addFloatingText(text, x, y, color) {

        this.floatingTexts.push({
            text,
            x,
            y,
            vy: -120,
            life: 0.8,
            maxLife: 0.8,
            color
        });

    }

    update(dt) {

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

}
