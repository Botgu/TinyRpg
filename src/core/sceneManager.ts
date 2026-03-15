import * as THREE from 'three';

export class SceneManager {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.OrthographicCamera;

  constructor() {
    this.renderer = new THREE.WebGLRenderer({ antialias: true }); //O WebGLREnder usa GPU para renderizar a cena
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setClearColor(0x1a1a2e); //Background color
    document.body.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();

    const aspect = window.innerWidth / window.innerHeight;
    const frustum = 10; //Define quantas unidades do mundo cabem na tela
    this.camera = new THREE.OrthographicCamera(
      -frustum * aspect, frustum * aspect,  // left, right
      frustum, -frustum,                   // top, bottom
      0.1, 100                             // near, far
    );
    this.camera.position.set(0, 2, 10);
    this.camera.lookAt(0, 0, 0);

    this.setupLights();
    window.addEventListener('resize', () => this.onResize());
  }

  private setupLights() {
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    this.scene.add(ambient);

    const dir = new THREE.DirectionalLight(0xffffff, 1);
    dir.position.set(5, 10, 5);
    this.scene.add(dir);
  }

  //Calcula redimensionamento da cena
  private onResize() {
    const aspect = window.innerWidth / window.innerHeight;
    const frustum = 10;
    this.camera.left = -frustum * aspect;
    this.camera.right = frustum * aspect;
    this.camera.top = frustum;
    this.camera.bottom = -frustum;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }
}