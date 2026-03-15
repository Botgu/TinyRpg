import './style.css';
import * as THREE from 'three';
import { SceneManager } from './core/sceneManager';
import { GameLoop } from './core/gameLoop';
import { Hero } from './entities/hero';
import { Enemy } from './entities/enemy';
import { CombatSystem, enemyTypeForKills } from './system/combatSystem';
import { HUD } from './ui/hud';

const scene = new SceneManager();
const hero = new Hero();
let enemy = new Enemy('slime');

scene.scene.add(hero.mesh);
scene.scene.add(enemy.mesh);

// Chão
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 4),
  new THREE.MeshLambertMaterial({ color: 0x2d5a27 })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.01;
scene.scene.add(floor);

const combat = new CombatSystem(hero, enemy);
const hud = new HUD(hero, enemy);

function spawnNextEnemy(kills: number) {
  // Remove o mesh do inimigo antigo da cena
  scene.scene.remove(enemy.mesh);

  // Cria o novo inimigo baseado no progresso
  const type = enemyTypeForKills(kills);
  enemy = new Enemy(type);
  scene.scene.add(enemy.mesh);

  // Atualiza as referências no combat e na HUD
  combat.setEnemy(enemy);
  hud.setEnemy(enemy);
}

combat.on((e) => {
  if (e.type === 'hero_attack') {
    combat.triggerAttackAnim();
    hud.log(`Herói causou ${e.damage} de dano!`);
  }
  if (e.type === 'enemy_attack') {
    hud.log(`Inimigo causou ${e.damage} de dano!`);
  }
  if (e.type === 'enemy_died') {
    const msg = e.healAmount > 0
      ? `Inimigo derrotado! +${e.healAmount} HP`
      : 'Inimigo derrotado!';
    hud.log(msg);
    spawnNextEnemy(e.kills);
  }
  if (e.type === 'hero_died') {
    hud.log('Herói foi derrotado...');
  }
  hud.update();
});

const loop = new GameLoop((delta) => {
  combat.update(delta);
  scene.render();
});

loop.start();