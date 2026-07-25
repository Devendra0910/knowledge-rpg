class InputManager {

    constructor(canvas) {

        this.hoveredAnswer = -1;
        this.pressedAnswer = -1;

        canvas.addEventListener("mousemove", (e) => {
            this.onMouseMove(e, canvas);
        });

        canvas.addEventListener("mousedown", () => {
            this.onMouseDown();
        });
    }

    onMouseMove(e, canvas) {
    
         this.hoveredAnswer = -1;

         if (gameState !== "question") return;

         const rect = canvas.getBoundingClientRect();

         const mx = e.clientX - rect.left;
         const my = e.clientY - rect.top;

         const w = 650;
         const x = (canvas.width - w) / 2;
         const y = 180;

         const buttonSize = 70;
         const gap = 10;

         const startX = x + (w - (7 * buttonSize + 6 * gap)) / 2;
         const startY = y + 610;

         for (let i = 0; i <= 20; i++) {

            const row = Math.floor(i / 7);
            const col = i % 7;

            const bx = startX + col * (buttonSize + gap);
            const by = startY + row * (buttonSize + gap);

            if (
                mx >= bx &&
                mx <= bx + buttonSize &&
                my >= by &&
                my <= by + buttonSize
            ) {
                this.hoveredAnswer = i;
                break;
            }
        }

    }

    onMouseDown() {
      this.pressedAnswer = this.hoveredAnswer;
       
    }

    onMouseUp() {

    }

}
