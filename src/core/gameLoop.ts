export class GameLoop {
    private lastTime = 0;
    private running  = false;
    private onTick: (delta: number) => void;
  
    constructor(onTick: (delta: number) => void) {
      this.onTick = onTick;
    }
  
    start() {
      this.running = true;
      requestAnimationFrame((t) => this.loop(t));
    }
  
    stop() {
      this.running = false;
    }
  
    private loop(time: number) {
      if (!this.running) return;
      const delta = Math.min((time - this.lastTime) / 1000, 0.1); // segundos, max 100ms
      this.lastTime = time;
      this.onTick(delta);
      requestAnimationFrame((t) => this.loop(t));
    }
  }