import { Hero } from '../entities/hero';
import { Enemy, type EnemyType } from '../entities/enemy';

export type CombatEvent =
    | { type: 'hero_attack'; damage: number }
    | { type: 'enemy_attack'; damage: number }
    | { type: 'enemy_died'; kills: number; healAmount: number }
    | { type: 'hero_died' };

const HEAL_ON_KILL = 20;

export function enemyTypeForKills(kills: number): EnemyType {
    if (kills < 5) return 'slime';
    if (kills < 10) return 'goblin';
    return 'troll';
}

export class CombatSystem {
    private heroTimer = 0;
    private enemyTimer = 0;
    private animTimer = 0;
    private animating = false;
    private kills = 0;

    private listeners: ((e: CombatEvent) => void)[] = [];

    private hero: Hero;
    private enemy: Enemy;

    constructor(hero: Hero, enemy: Enemy) {
        this.hero = hero;
        this.enemy = enemy;
    }

    on(cb: (e: CombatEvent) => void) {
        this.listeners.push(cb);
    }

    private emit(e: CombatEvent) {
        this.listeners.forEach(cb => cb(e));
    }

    // Troca o inimigo atual (chamado pelo main.ts ao spawnar um novo)
    setEnemy(enemy: Enemy) {
        this.enemy = enemy;
        this.enemyTimer = 0;
    }

    getKills() {
        return this.kills;
    }

    update(delta: number) {
        if (!this.hero.isAlive() || !this.enemy.isAlive()) return;

        // Ataque do herói
        this.heroTimer += delta;
        if (this.heroTimer >= 1 / this.hero.speed) {
            this.heroTimer = 0;
            const dmg = this.enemy.takeDamage(this.hero.atk);
            this.emit({ type: 'hero_attack', damage: dmg });

            if (!this.enemy.isAlive()) {
                this.kills++;

                // Cura o herói
                const healAmount = Math.min(HEAL_ON_KILL, this.hero.maxHp - this.hero.hp);
                this.hero.hp += healAmount;

                this.emit({ type: 'enemy_died', kills: this.kills, healAmount });
            }
        }

        // Ataque do inimigo
        this.enemyTimer += delta;
        if (this.enemyTimer >= 1 / this.enemy.speed) {
            this.enemyTimer = 0;
            const dmg = this.hero.takeDamage(this.enemy.atk);
            this.emit({ type: 'enemy_attack', damage: dmg });

            if (!this.hero.isAlive()) {
                this.emit({ type: 'hero_died' });
            }
        }

        // Animação de ataque
        if (this.animating) {
            this.animTimer += delta * 4;
            this.hero.attackAnim(this.animTimer);
            this.enemy.hitAnim(this.animTimer);
            if (this.animTimer >= 1) {
                this.animating = false;
                this.animTimer = 0;
                this.hero.attackAnim(0);
                this.enemy.hitAnim(0);
            }
        }
    }

    triggerAttackAnim() {
        this.animating = true;
        this.animTimer = 0;
    }
}