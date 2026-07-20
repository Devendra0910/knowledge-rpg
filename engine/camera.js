class Camera {

    constructor() {
        this.x = 0;
        this.y = 0;
    }

    update(player) {

      // Keep player in the center of the screen
      this.x = player.x - canvas.width / 2;
      this.y = player.y - canvas.height / 2;

      // Prevent camera from showing outside the world
      this.x = Math.max(
        WORLD_MIN,
        Math.min(
            this.x,
            WORLD_MAX - canvas.width
        )
      );

      this.y = Math.max(
          WORLD_MIN,
          Math.min(
            this.y,
            WORLD_MAX - canvas.height
          )
      );
    }
}
