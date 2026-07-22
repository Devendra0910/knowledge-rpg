const WORLD_SIZE = 20000;

const WORLD_MIN = -WORLD_SIZE/2;
const WORLD_MAX = WORLD_SIZE/2;


class World {

    constructor() {

        this.decorations = [];
        this.backgroundColor = "#3fa34d";

        this.biomes = [
          { radius: 4000, color: "#6FCF5B", name: "meadow", level: 0 },
          { radius: 6000, color: "#3FA34D", name: "forest", level: 4 },
          { radius: 8000, color: "#C8B560", name: "desert", level: 8 },
          { radius: 9000, color: "#CFEFFF", name: "snow", level: 12 },
          { radius: 10000, color: "#7A3E1D", name: "volcano", level: 16 }
        ];

        this.generateBiomeDecorations(0,    4000,  200, "meadow");
        this.generateBiomeDecorations(4000, 6000, 120, "forest");
        this.generateBiomeDecorations(6000, 8000,  70, "desert");
        this.generateBiomeDecorations(8000, 9000,  70, "snow");
        this.generateBiomeDecorations(9000,10000,  60, "volcano");

        /*for (let i = 0; i < 150; i++) {

            this.trees.push({
                x: Math.random() * WORLD_SIZE - WORLD_MAX,
                y: Math.random() * WORLD_SIZE - WORLD_MAX,
                radius: 20 + Math.random() * 20
            });
        }*/

        /*this.knowledgeCards = [];

        for (const cardData of KNOWLEDGE_CARD_DATA) {
          this.knowledgeCards.push(new KnowledgeCard(900,700,cardData.image));
        }

        this.knowledgeCards.push(new KnowledgeCard(350,450,"assets/images/12/img1000.png"));*/
    }

    getBiome(x, y) {

      const d = Math.hypot(x, y);

      for (const biome of this.biomes) {
          if (d <= biome.radius)
              return biome;
      }

      return this.biomes[this.biomes.length - 1];
    }

    generateBiomeDecorations(minR, maxR, count, type) {

    for (let i = 0; i < count; i++) {

          const angle = Math.random() * Math.PI * 2;

          const radius = Math.sqrt(
            Math.random() * (maxR * maxR - minR * minR) +
            minR * minR
          );

          this.decorations.push({
            x: radius * Math.cos(angle),
            y: radius * Math.sin(angle),
            radius: 20 + Math.random() * 20,
            type
          });
      }
    }

    draw(ctx) {

        // Grass
        /*ctx.fillStyle = this.backgroundColor;
        ctx.fillRect(WORLD_MIN,WORLD_MIN,WORLD_SIZE,WORLD_SIZE)*/

        for (let i = this.biomes.length - 1; i >= 0; i--) {

          const biome = this.biomes[i];

          ctx.beginPath();
          ctx.arc(0, 0, biome.radius, 0, Math.PI * 2);

          ctx.fillStyle = biome.color;
          ctx.fill();
        } 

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
        for (const obj of this.decorations) {

            switch (obj.type) {

                case "meadow": 

                   const r = 15;

                  // Petals
                  ctx.fillStyle = "#FFE66D";

                  for (let i = 0; i < 5; i++) {
                    const a = i * Math.PI * 2 / 5;

                    ctx.beginPath();
                    ctx.arc(
                        obj.x + Math.cos(a) * r,
                        obj.y + Math.sin(a) * r,
                        r,
                        0,
                        Math.PI * 2
                      );
                    ctx.fill();
                  }

                  // Center
                  ctx.beginPath();
                  ctx.arc(obj.x, obj.y, 11, 0, Math.PI * 2);
                  ctx.fillStyle = "#F28C28";
                  ctx.fill();

                  // Stem
                  ctx.beginPath();
                  ctx.moveTo(obj.x, obj.y + 10);
                  ctx.lineTo(obj.x, obj.y + 50);
                  ctx.strokeStyle = "#2E8B57";
                  ctx.lineWidth = 7.5;
                  ctx.stroke();

                  break;
              

              /*case "meadow":

                ctx.beginPath();
                ctx.arc(obj.x, obj.y, 24, 0, Math.PI * 2);
                ctx.fillStyle = "#FFD93D";
                ctx.fill();

                break;
                */

              case "forest":

                // trunk
                ctx.fillStyle = "#7B4B22";
                ctx.fillRect(obj.x - 5, obj.y - 10, 10, 20);

                // leaves
                ctx.beginPath();
                ctx.arc(obj.x, obj.y - 20, obj.radius, 0, Math.PI * 2);

                ctx.fillStyle = "#1B8F3A";
                ctx.fill();

                break;
              }

        }

        /*for (const card of this.knowledgeCards) {
          card.draw(ctx);
        }*/
    }
}

