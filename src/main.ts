import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { world } from "./world";

const canvas = document.getElementById("canvas");

if (!canvas) throw new Error("Canvas not found");

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);
camera.position.set(2, 2, 2);

const controls = new OrbitControls(camera, canvas);
controls.update();

const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(window.innerWidth, window.innerHeight);

scene.add(world);

const ambientLight = new THREE.AmbientLight(0xffffff);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff);
directionalLight.position.x = 1;
directionalLight.position.y = 1;
scene.add(directionalLight);

const animate = () => {
  renderer.render(scene, camera);
};
renderer.setAnimationLoop(animate);
