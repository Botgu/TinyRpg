import { Hero } from '../entities/hero';
import { Enemy } from '../entities/enemy';

export class HUD {
  private root: HTMLDivElement;

  constructor(private hero: Hero, private enemy: Enemy) {
    this.root = document.createElement('div');
    this.root.innerHTML = this.template();
    Object.assign(this.root.style, {
      position: 'absolute', top: '0', left: '0',
      width: '100%', height: '100%',
      pointerEvents: 'none', fontFamily: 'monospace'
    });
    document.body.appendChild(this.root);
  }

  private template() {
    return `
      <div id="hero-hud" style="position:absolute;top:32px;left:32px;color:#fff">
        <div style="font-size:13px;margin-bottom:4px">Herói</div>
        <div style="background:#333;border-radius:4px;width:160px;height:12px">
          <div id="hero-bar" style="background:#4a90d9;height:100%;border-radius:4px;width:100%"></div>
        </div>
        <div id="hero-hp" style="font-size:11px;margin-top:2px">100 / 100</div>
      </div>

      <div id="enemy-hud" style="position:absolute;top:32px;right:32px;color:#fff;text-align:right">
        <div style="font-size:13px;margin-bottom:4px">Inimigo</div>
        <div style="background:#333;border-radius:4px;width:160px;height:12px;margin-left:auto">
          <div id="enemy-bar" style="background:#8e44ad;height:100%;border-radius:4px;width:100%"></div>
        </div>
        <div id="enemy-hp" style="font-size:11px;margin-top:2px">80 / 80</div>
      </div>

      <div id="log" style="position:absolute;top:24px;left:50%;transform:translateX(-50%);
        color:#fff;font-size:13px;text-align:center;min-width:200px"></div>
    `;
  }

  update() {
    const hpct = (this.hero.hp / this.hero.maxHp) * 100;
    const epct = (this.enemy.hp / this.enemy.maxHp) * 100;

    (document.getElementById('hero-bar') as HTMLElement).style.width = `${hpct}%`;
    (document.getElementById('enemy-bar') as HTMLElement).style.width = `${epct}%`;
    (document.getElementById('hero-hp') as HTMLElement).textContent =
      `${this.hero.hp} / ${this.hero.maxHp}`;
    (document.getElementById('enemy-hp') as HTMLElement).textContent =
      `${this.enemy.hp} / ${this.enemy.maxHp}`;
  }

  log(msg: string) {
    const el = document.getElementById('log') as HTMLElement;
    el.textContent = msg;
    el.style.opacity = '1';
    setTimeout(() => el.style.opacity = '0', 1200);
  }

  setEnemy(enemy: Enemy) {
    this.enemy = enemy;
  }

}