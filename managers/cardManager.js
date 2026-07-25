class CardManager {
    constructor() {
        this.cards = [];
        for (let i = 0; i < CARD_DATA.length ; i++) {
          const data = CARD_DATA[i];
          
          const pos = this.getRandomSpawn(data.answer);

          this.cards.push(
            new Card(
              pos.x,
              pos.y,
              data.image,
              data.answer,
              100
          )
      );
      }
    }

    getNearestInQuadrants(px, py) {

        const result = {
          nw: Infinity,
          ne: Infinity,
          sw: Infinity,
          se: Infinity
        };

        for (const card of this.cards) {

          const dx = card.x - px;
          const dy = card.y - py;

          const dist = Math.hypot(dx, dy);

          if (dx < 0 && dy < 0) {
              result.nw = Math.min(result.nw, dist);
          }
          else if (dx >= 0 && dy < 0) {
              result.ne = Math.min(result.ne, dist);
          }
          else if (dx < 0 && dy >= 0) {
              result.sw = Math.min(result.sw, dist);
          }
          else {
              result.se = Math.min(result.se, dist);
          }
      }

        return result;
    }

    getRandomSpawn(answer) {

      const RING_WIDTH = 200;
      const MIN_DISTANCE = 400;

      const minR =  (1 + answer)*RING_WIDTH;
      const maxR = (answer + 20) * RING_WIDTH;

      while (true) {

          const angle = Math.random() * Math.PI * 2;

          const radius = Math.sqrt(
              Math.random() * (maxR * maxR - minR * minR) +
              minR * minR
          );

          const x = radius * Math.cos(angle);
          const y = radius * Math.sin(angle);

          let valid = true;

          for (const card of this.cards) {

              const dx = card.x - x;
              const dy = card.y - y;

              if (dx * dx + dy * dy < MIN_DISTANCE * MIN_DISTANCE) {
                  valid = false;
                  break;
              }
          }

          if (valid) {
              return { x, y };
          }
      }
    }

    isCardNearby(x, y, radius) {

      const r2 = radius * radius;

      return this.cards.some(card => {
          const dx = card.x - x;
          const dy = card.y - y;
          return dx * dx + dy * dy <= r2;
      });
    }


    draw(ctx) {
        for (const card of this.cards) {
            card.draw(ctx);
        }
    }

    getCardDistanceVector(player, card) {

      const left = card.x - card.width / 2;
      const right = card.x + card.width / 2;
      const top = card.y - card.height / 2;
      const bottom = card.y + card.height / 2;

      const closestX = Math.max(left, Math.min(player.x, right));
      const closestY = Math.max(top, Math.min(player.y, bottom));

      const dx = player.x - closestX;
      const dy = player.y - closestY;

      return { dx, dy };
    }

    canReachCard(player, card) {

      const { dx, dy } = this.getCardDistanceVector(player, card);
      return dx * dx + dy * dy <= player.radius * player.radius;
    }

    distanceToCard(player, card) {

      const { dx, dy } = this.getCardDistanceVector(player, card);
      return Math.hypot(dx, dy);
    }

    checkCollision(player) {

        for (const card of this.cards) {

          if (this.canReachCard(player, card)) {
              return card;
          }
      }

      return null;
    }

    /*checkCollision(player) {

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
    }*/
    
    isBlocking(player, card) {
      return card.answer > player.attack;
    }
    
    checkMovementCollision(player) {

        const SHRINK = 45;

        for (const card of this.cards) {

            if (!this.isBlocking(player, card))
              continue;

            const left   = card.x - card.width / 2 + SHRINK;
            const right  = card.x + card.width / 2 - SHRINK;
            const top    = card.y - card.height / 2 + SHRINK;
            const bottom = card.y + card.height / 2 - SHRINK;

            const closestX = Math.max(left, Math.min(player.x, right));
            const closestY = Math.max(top, Math.min(player.y, bottom));

            const dx = player.x - closestX;
            const dy = player.y - closestY;

            if (dx * dx + dy * dy <= player.radius * player.radius) {
                return true;
            }
        }

      return false;
    }

    removeCard(card) {
      this.cards = this.cards.filter(c => c !== card);
    }

}
