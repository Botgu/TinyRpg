import * as THREE from 'three';

export type EnemyType = 'slime' | 'goblin' | 'troll';

interface EnemyStats {
  hp:    number;
  atk:   number;
  def:   number;
  speed: number;
  color: number;
}

const ENEMY_STATS: Record<EnemyType, EnemyStats> = {
  slime:  { hp: 80,  atk: 8,  def: 2, speed: 0.8, color: 0x8e44ad },
  goblin: { hp: 130, atk: 14, def: 5, speed: 1.2, color: 0x27ae60 },
  troll:  { hp: 200, atk: 20, def: 9, speed: 0.5, color: 0x922b21 },
};

export class Enemy {
  mesh:   THREE.Group;
  type:   EnemyType;
  hp:     number;
  maxHp:  number;
  atk:    number;
  def:    number;
  speed:  number;

  constructor(type: EnemyType) {
    this.type  = type;
    const s    = ENEMY_STATS[type];
    this.hp    = s.hp;
    this.maxHp = s.hp;
    this.atk   = s.atk;
    this.def   = s.def;
    this.speed = s.speed;
    this.mesh  = this.buildMesh(s.color);
    this.mesh.position.set(4, 0, 0);
  }

  private buildMesh(color: number): THREE.Group {
    const g = new THREE.Group();
    const mat = new THREE.MeshLambertMaterial({ color });

    if (this.type === 'slime') {
      // Corpo blob arredondado
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.7, 6, 5), mat);
      body.scale.y = 0.75;
      body.position.y = 0.55;
      g.add(body);

      // Olhos
      [-0.22, 0.22].forEach(x => {
        const eye = new THREE.Mesh(
          new THREE.SphereGeometry(0.1, 5, 5),
          new THREE.MeshLambertMaterial({ color: 0xff4444 })
        );
        eye.position.set(x, 0.75, 0.6);
        g.add(eye);
      });
    }

    if (this.type === 'goblin') {
      // Corpo magro
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.9, 0.4), mat);
      body.position.y = 0.5;
      g.add(body);

      // Cabeça grande
      const head = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 0.65, 0.5),
        new THREE.MeshLambertMaterial({ color: 0x1e8449 })
      );
      head.position.y = 1.25;
      g.add(head);

      // Orelhas pontudas
      [-0.38, 0.38].forEach(x => {
        const ear = new THREE.Mesh(
          new THREE.ConeGeometry(0.12, 0.3, 4),
          new THREE.MeshLambertMaterial({ color: 0x1e8449 })
        );
        ear.position.set(x, 1.65, 0);
        g.add(ear);
      });

      // Clava
      const club = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.15, 0.8, 5),
        new THREE.MeshLambertMaterial({ color: 0x784212 })
      );
      club.position.set(0.6, 0.7, 0);
      g.add(club);
    }

    if (this.type === 'troll') {
      // Corpo largo
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.3, 0.6), mat);
      body.position.y = 0.75;
      g.add(body);

      // Cabeça
      const head = new THREE.Mesh(
        new THREE.BoxGeometry(0.9, 0.7, 0.6),
        new THREE.MeshLambertMaterial({ color: 0x7b241c })
      );
      head.position.y = 1.75;
      g.add(head);

      // Chifres
      [-0.25, 0.25].forEach(x => {
        const horn = new THREE.Mesh(
          new THREE.ConeGeometry(0.1, 0.4, 4),
          new THREE.MeshLambertMaterial({ color: 0x4a235a })
        );
        horn.position.set(x, 2.2, 0);
        g.add(horn);
      });

      // Braços grossos
      [-0.85, 0.85].forEach(x => {
        const arm = new THREE.Mesh(
          new THREE.BoxGeometry(0.3, 0.9, 0.3),
          mat
        );
        arm.position.set(x, 0.8, 0);
        g.add(arm);
      });
    }

    return g;
  }

  takeDamage(amount: number): number {
    const dmg = Math.max(1, amount - this.def);
    this.hp = Math.max(0, this.hp - dmg);
    return dmg;
  }

  isAlive() {
    return this.hp > 0;
  }

  hitAnim(progress: number) {
    this.mesh.position.x = 4 + Math.sin(progress * Math.PI * 4) * 0.15;
  }
}