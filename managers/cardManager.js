class CardManager {
    constructor() {
        this.cards = [];
        for (let i = 0; i < CARD_DATA.length && i < CARD_SPAWNS.length; i++) {
          const data = CARD_DATA[i];
          const spawn = CARD_SPAWNS[i];

          this.cards.push(
            new Card(
              spawn.x,
              spawn.y,
              data.image,
              data.answer,
              100
          )
      );
      }
    }

    draw(ctx) {
        for (const card of this.cards) {
            card.draw(ctx);
        }
    }

    checkCollision(player) {

        for (const card of this.cards) {

            const left = card.x - card.width / 2;
            const right = card.x + card.width / 2;
            const top = card.y - card.height / 2;
            const bottom = card.y + card.height / 2;

            const closestX = Math.max(left, Math.min(player.x, right));
            const closestY = Math.max(top, Math.min(player.y, bottom));

            const dx = player.x - closestX;
            const dy = player.y - closestY;

            if (dx * dx + dy * dy <= player.radius * player.radius) {
              return card;
            }
      }

      return null;
    }

    removeCard(card) {
      this.cards = this.cards.filter(c => c !== card);
    }

}
