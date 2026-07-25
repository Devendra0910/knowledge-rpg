class Elephant extends Bot {

    constructor(x, y) {
        super(x, y);

        this.name = "Elephant";

        // Slowest bot
        this.baseSpeed = 180;
        this.speed = 180;
        this.baseAttack = 5.5;
        this.attack = 5.5;
        this.readDistance = 120;
        this.fillcolour = "Gray";
        this.attackMultiplier = 5;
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
