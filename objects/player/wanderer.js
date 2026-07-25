class Wanderer extends Player {

    constructor(x, y) {
        super(x, y);

        this.speed = 450;
        this.baseSpeed = 450;

        this.attack = 5;
        this.baseAttack = 5;

        this.target = null;
    }

    update(dt, cardManager) {

        if (
            this.target == null ||
            !cardManager.cards.includes(this.target) ||
            this.target.answer > this.attack
        ) {
            this.chooseTarget(cardManager);
        }

        if (!this.target)
            return;

        const dx = this.target.x - this.x;
        const dy = this.target.y - this.y;

        const dist = Math.hypot(dx, dy);

        if (dist > 1) {
            this.x += dx / dist * this.speed * dt;
            this.y += dy / dist * this.speed * dt;
        }

        if (dist < this.radius + 40) {

            this.points += this.target.answer;

            this.defeatedCards++;

            this.attack = this.baseAttack + this.defeatedCards / 10;

            this.speed = this.baseSpeed * (this.attack / this.baseAttack);

            cardManager.removeCard(this.target);

            this.target = null;
        }
    }

    chooseTarget(cardManager) {

        let best = null;
        let bestDistance = Infinity;

        for (const card of cardManager.cards) {

            if (card.answer > this.attack)
                continue;

            const d = Math.hypot(
                card.x - this.x,
                card.y - this.y
            );

            if (d < bestDistance) {
                bestDistance = d;
                best = card;
            }
        }

        this.target = best;
    }

    draw(ctx) {

        super.draw(ctx);

        ctx.beginPath();

        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);

        ctx.strokeStyle = "red";
        ctx.lineWidth = 8;
        ctx.stroke();
    }
}
