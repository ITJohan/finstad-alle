import * as THREE from "three";

const geometry = new THREE.PlaneGeometry(100, 100);
const material = new THREE.MeshBasicMaterial({
  color: 0x00ff00,
  side: THREE.DoubleSide,
});

const world = new THREE.Mesh(geometry, material);
world.rotation.x = Math.PI / 2;

export { world };
