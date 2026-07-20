class Card {

    constructor(x, y, imagePath,answer,hp) {

        this.x = x;
        this.y = y;

        this.width = 270;
        this.height = 400;

        this.image = new Image();
        this.image.src = imagePath;
        
        this.answer = answer;
        this.attack = answer;
        this.defense = answer;
        this.hp = hp;
        this.value = answer;
    }

    draw(ctx) {

        ctx.drawImage(
            this.image,
            this.x - this.width / 2,
            this.y - this.height / 2,
            this.width,
            this.height
        );
    }
}
