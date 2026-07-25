class Bot extends Player {

    constructor(x, y) {
        super(x, y);

        this.baseSpeed = 200;
        this.speed = 200;
        this.baseAttack = 5;
        this.attack = 5;
        this.speedMultiplier = 2;
        this.penalty = 10;
        this.target = null;
        this.name = "Bot";
        this.lastDecisionSecond = -1;
        this.moveX = 0;
        this.moveY = 0;
        this.fillcolour = "orange";
        this.state = "SEARCHING";
        this.targetCard = null;
        this.readStartTime = 0;
        this.readDistance = 120;
    }

    update(dt, cardManager, gameTime) {

      /*if (this.target === null || !cardManager.cards.includes(this.target) || this.target.answer > this.attack) {
          this.target = this.chooseTarget(cardManager);
      }*/

      if (this.state === "SEARCHING") {

          this.targetCard = this.chooseTarget(cardManager);
           if (!this.targetCard)
              return;
            
           
                  
           this.state = "MOVING";
      }


      if (!this.targetCard)
         return;

			if (!cardManager.cards.includes(this.targetCard)) {

    		this.targetCard = null;
    		this.state = "SEARCHING";
    		return;
		  }

      const dx = this.targetCard.x - this.x;
      const dy = this.targetCard.y - this.y;

      //const dist = Math.hypot(dx, dy);
      const centerDist = Math.hypot(dx, dy);
      const edgeDist = cardManager.distanceToCard(this, this.targetCard);
      //const dist = cardManager.distanceToCard(this, this.targetCard);

      if (this.state === "MOVING" && edgeDist <= this.readDistance) {

          this.state = "READING";
          this.readStartTime = gameTime;
          return;
      }

      if (this.state === "READING") {

        if (gameTime - this.readStartTime < 1.0)
          return;

       if (this.targetCard.answer <= this.attack) {

          this.state = "GRABBING";


       } else {

          this.targetCard = null;
          this.state = "SEARCHING";
       }

       return;
      }



      let stopDistance = 1;

      if (this.state === "MOVING")
        stopDistance = this.readDistance;

      if (edgeDist > stopDistance) {

        this.x += dx / centerDist * this.speed * dt;
        this.y += dy / centerDist * this.speed * dt;
      }


      /*if (dist > 1) {

          this.x += dx / dist * this.speed * dt;
          this.y += dy / dist * this.speed * dt;
      }*/

      // Check what card we touched
      const touchedCard = cardManager.checkCollision(this);

      /*if (touchedCard) {
          console.log("Touched:", touchedCard.answer, "State:", this.state);
      }*/

      if (touchedCard) {

             if (touchedCard.answer <= this.attack) {

                  this.consumeCard(cardManager, touchedCard, gameTime);

             } else {

                  this.applyPenalty(touchedCard);
             }

            this.targetCard = null;
            this.state = "SEARCHING";

            return;
      }

      this.attack = this.baseAttack + this.attackMultiplier*this.defeatedCards / 10 - this.penaltyMultiplier*this.penaltyCount/10;
      this.speed = (this.baseSpeed + gameTime * this.speedMultiplier) * (this.baseAttack / this.attack);
    }

    isPathBlocked(cardManager, targetCard) {

        const corridorWidth = 120;

        const ax = this.x;
        const ay = this.y;

        const bx = targetCard.x;
        const by = targetCard.y;

        const abx = bx - ax;
        const aby = by - ay;

        const abLengthSq = abx * abx + aby * aby;

        for (const card of cardManager.cards) {

            if (card === targetCard)
                continue;
  
            const apx = card.x - ax;
            const apy = card.y - ay;

            // Projection of AP onto AB
            const t = (apx * abx + apy * aby) / abLengthSq;

            // Ignore cards behind us or beyond target
            if (t <= 0 || t >= 1)
                continue;

            const closestX = ax + t * abx;
            const closestY = ay + t * aby;

            const dx = card.x - closestX;
            const dy = card.y - closestY;

            const distance = Math.hypot(dx, dy);

            if (distance < corridorWidth)
                return true;
          }

          return false;
      }


    consumeCard(cardManager, card , gameTime) {

        this.points += card.answer;

        this.defeatedCards++;

        this.attack = this.baseAttack + this.attackMultiplier*this.defeatedCards / 10 - this.penaltyMultiplier*this.penaltyCount/10;

        this.speed = (this.baseSpeed + gameTime * this.speedMultiplier) * (this.baseAttack / this.attack);

        cardManager.removeCard(card);
    }

    chooseTarget(cardManager) {

        const N = 20;

        const nearest = cardManager.cards.filter(card => card.answer <= this.attack).sort((a, b) => {

        const da = Math.hypot(a.x - this.x, a.y - this.y);
        const db = Math.hypot(b.x - this.x, b.y - this.y);

        return da - db;
    
        }).slice(0, N);

        const unblocked = nearest.filter(card => !this.isPathBlocked(cardManager, card));
  
        const candidates = unblocked.length > 0 ? unblocked : nearest;

        if (candidates.length === 0)
          return null;

        return candidates[Math.floor(Math.random() * candidates.length)];

    }

    draw(ctx) {

        super.draw(ctx);

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius + 4, 0, Math.PI * 2);

        ctx.strokeStyle = "green";
        ctx.lineWidth = 8;
        ctx.stroke();
    }

}
