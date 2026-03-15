import * as THREE from 'three';

export class Hero {
  mesh: THREE.Group;
  hp    = 100;
  maxHp = 100;
  atk   = 12;
  def   = 5;
  speed = 1.5; // ataques por segundo

  constructor() {
    this.mesh = this.buildMesh();
    this.mesh.position.set(-4, 0, 0);
  }

  private buildMesh(): THREE.Group {
    const g = new THREE.Group();

    // Corpo
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 1.1, 0.5),
      new THREE.MeshLambertMaterial({ color: 0x4a90d9 })
    );
    body.position.y = 0.55;
    g.add(body);

    // Cabeça
    const head = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 0.6, 0.5),
      new THREE.MeshLambertMaterial({ color: 0xf5cba7 })
    );
    head.position.y = 1.4;
    g.add(head);

    // Espada
    const sword = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.8, 0.1),
      new THREE.MeshLambertMaterial({ color: 0xaaaaaa })
    );
    sword.position.set(0.6, 0.8, 0);
    g.add(sword);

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

  // Animação de ataque: inclina levemente para frente
  attackAnim(progress: number) {
    this.mesh.rotation.z = Math.sin(progress * Math.PI) * 0.3;
  }
}