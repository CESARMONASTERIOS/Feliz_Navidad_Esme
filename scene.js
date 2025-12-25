const grass = document.getElementById("grass");
const scene = document.querySelector(".scene");
const sky = document.querySelector(".sky");

// ESTRELLAS
for (let i = 0; i < 180; i++) {
  const star = document.createElement("span");
  star.style.left = Math.random() * 100 + "vw";
  star.style.top = Math.random() * 60 + "vh";
  star.style.opacity = Math.random();
  star.style.animationDuration = 1 + Math.random() * 3 + "s";
  sky.appendChild(star);
}

// PASTO
for (let i = 0; i < 80; i++) {
  const base = Math.random() * 100;
  createGrass(base, 30);
  createGrass(base - 0.4, 18);
  createGrass(base + 0.4, 18);
}

function createGrass(left, height) {
  const g = document.createElement("span");
  g.style.left = left + "%";
  g.style.height = height + Math.random() * 15 + "px";
  grass.appendChild(g);
}

// TULIPANES
const colors = ["#e53935", "#ffb74d", "#9c27b0", "#ec407a"];
for (let i = 0; i < 5; i++) {
  const t = document.createElement("div");
  t.className = "tulip";
  t.style.left = 10 + i * 18 + "%";
  t.style.setProperty("--color", colors[i % colors.length]);

  t.innerHTML = `
    <div class="stem"></div>
    <div class="flower">
      <span class="petal side left"></span>
      <span class="petal mid left"></span>
      <span class="petal center"></span>
      <span class="petal mid right"></span>
      <span class="petal side right"></span>
    </div>
    <div class="leaf left"></div>
    <div class="leaf right"></div>
  `;
  scene.appendChild(t);

  // BRILLOS
  for (let j = 0; j < 8; j++) {
    const s = document.createElement("div");
    s.className = "sparkle";
    s.style.left = Math.random() * 80 + 10 + "px";
    s.style.bottom = Math.random() * 120 + "px";
    s.style.animationDelay = Math.random() * 2 + "s";
    t.appendChild(s);
  }
}
