const WORLD_SIZE = 20000;

const WORLD_MIN = -WORLD_SIZE/2;
const WORLD_MAX = WORLD_SIZE/2;


class World {

    constructor() {

        this.trees = [];
        this.backgroundColor = "#3fa34d";

        for (let i = 0; i < 150; i++) {

            this.trees.push({
                x: Math.random() * WORLD_SIZE - WORLD_MAX,
                y: Math.random() * WORLD_SIZE - WORLD_MAX,
                radius: 20 + Math.random() * 20
            });
        }

        /*this.knowledgeCards = [];

        for (const cardData of KNOWLEDGE_CARD_DATA) {
          this.knowledgeCards.push(new KnowledgeCard(900,700,cardData.image));
        }

        this.knowledgeCards.push(new KnowledgeCard(350,450,"assets/images/12/img1000.png"));*/
    }

    draw(ctx) {

        // Grass
        ctx.fillStyle = this.backgroundColor;
        ctx.fillRect(WORLD_MIN,WORLD_MIN,WORLD_SIZE,WORLD_SIZE)

        // Grid
        ctx.strokeStyle = "#2f7d32";
        ctx.lineWidth = 1;

        const grid = 100;

        for (let x = WORLD_MIN; x <= WORLD_MAX; x += grid) {
            ctx.beginPath();
            ctx.moveTo(x, WORLD_MIN);
            ctx.lineTo(x, WORLD_MAX);
            ctx.stroke();
        }

        for (let y = WORLD_MIN; y <= WORLD_MAX; y += grid) {
            ctx.beginPath();
            ctx.moveTo(WORLD_MIN, y);
            ctx.lineTo(WORLD_MAX, y);
            ctx.stroke();
        }

        // Trees
        for (const tree of this.trees) {

            // trunk
            ctx.fillStyle = "#7B4B22";
            ctx.fillRect(tree.x - 5, tree.y - 10, 10, 20);

            // leaves
            ctx.beginPath();
            ctx.arc(tree.x, tree.y - 20, tree.radius, 0, Math.PI * 2);

            ctx.fillStyle = "#1B8F3A";
            ctx.fill();
        }

        /*for (const card of this.knowledgeCards) {
          card.draw(ctx);
        }*/
    }
}

