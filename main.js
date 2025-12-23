// Scene, Camera, Renderer
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 25;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Light (Sun light)
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

const sunLight = new THREE.PointLight(0xffffff, 1.5);
scene.add(sunLight);

// Sun
const sunGeometry = new THREE.SphereGeometry(3, 32, 32);
const sunMaterial = new THREE.MeshBasicMaterial({ color: 0xffaa00 });
const sun = new THREE.Mesh(sunGeometry, sunMaterial);
scene.add(sun);

// Planet data
const planets = [];

function createPlanet(size, distance, color, speed, info) {
  const geometry = new THREE.SphereGeometry(size, 32, 32);
  const material = new THREE.MeshStandardMaterial({ color });
  const planet = new THREE.Mesh(geometry, material);

  const orbit = new THREE.Object3D();
  orbit.add(planet);
  planet.position.x = distance;
  scene.add(orbit);

  planets.push({ mesh: planet, orbit, speed, info });
}

// Create planets
createPlanet(1, 7, 0xaaaaaa, 0.02, {
  name: "Mercury",
  distance: "57.9 million km",
  radius: "2,439 km",
  fact: "Smallest planet"
});

createPlanet(1.4, 10, 0xff8800, 0.015, {
  name: "Venus",
  distance: "108.2 million km",
  radius: "6,051 km",
  fact: "Hottest planet"
});

createPlanet(1.5, 13, 0x0066ff, 0.01, {
  name: "Earth",
  distance: "149.6 million km",
  radius: "6,371 km",
  fact: "Only known planet with life"
});

createPlanet(1.2, 16, 0xff0000, 0.008, {
  name: "Mars",
  distance: "227.9 million km",
  radius: "3,389 km",
  fact: "Red Planet"
});

// Raycaster for click detection
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

window.addEventListener("click", (event) => {
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);

  const intersects = raycaster.intersectObjects(
    planets.map(p => p.mesh)
  );

  if (intersects.length > 0) {
    const clicked = intersects[0].object;
    const planet = planets.find(p => p.mesh === clicked);
    showInfo(planet.info);
  }
});

// Info Panel function
function showInfo(info) {
  document.getElementById("planetName").innerText = info.name;
  document.getElementById("distance").innerText = info.distance;
  document.getElementById("radius").innerText = info.radius;
  document.getElementById("fact").innerText = info.fact;

  document.getElementById("infoPanel").classList.add("active");
}

// Animation loop
function animate() {
  requestAnimationFrame(animate);

  planets.forEach(p => {
    p.orbit.rotation.y += p.speed;
    p.mesh.rotation.y += 0.01;
  });

  renderer.render(scene, camera);
}

animate();

// Resize handling
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
