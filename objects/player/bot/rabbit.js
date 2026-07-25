class Rabbit extends Bot {

    constructor(x, y) {
        super(x, y);

        this.name = "Rabbit";

        // Fastest bot
        this.baseSpeed = 400;
        this.speed = 400;
        this.baseAttack = 4;
        this.attack = 4;
        this.readDistance = 120;
        this.fillcolour = "White";
        this.fillStyle = "black";
        this.speedMultiplier = 3;
    }

    /*chooseTarget(cardManager) {

        let nearestCard = null;
        let nearestDistance = Infinity;

        for (const card of cardManager.cards) {

            // Ignore cards above our level
            if (card.answer > this.attack)
                continue;

            const distance = Math.hypot(
                card.x - this.x,
                card.y - this.y
            );

            if (distance < nearestDistance) {
                nearestDistance = distance;
                nearestCard = card;
            }
        }

        return nearestCard;
    }*/


}
