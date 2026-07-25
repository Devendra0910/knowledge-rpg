class Tortoise extends Bot {

    constructor(x, y) {
        super(x, y);

        this.name = "Tortoise";

        // Slowest bot
        this.baseSpeed = 160;
        this.speed = 160;
        this.baseAttack = 4.5;
        this.attack = 4.5;
        this.readDistance = 120;
        this.fillcolour = "Olive";
        this.speedMultiplier = 1;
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
