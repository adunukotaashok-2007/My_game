
const grid = document.getElementById("game-grid");
const search = document.getElementById("search");
let category = "All";

function render() {
  const q = search.value.toLowerCase();
  grid.innerHTML = "";

  GAMES.filter(g =>
    (category === "All" || g.category === category) &&
    (g.title + " " + g.description).toLowerCase().includes(q)
  ).forEach(g => {
    const c = document.createElement("article");
    c.className = "game-card";

    c.innerHTML = `
      <div class="game-thumb" style="background:${g.color}">
        ${g.icon}
      </div>
      <div class="game-info">
        <h3>${g.title}</h3>
        <p>${g.description}</p>
        <div class="game-meta">
          <span class="tag">${g.category}</span>
          <button class="play-btn">PLAY ↗</button>
        </div>
      </div>
    `;

    c.querySelector("button").onclick = () => launch(g);
    grid.append(c);
  });
}

document.querySelectorAll(".filter").forEach(b =>
  b.onclick = () => {
    document.querySelector(".filter.active")
      .classList.remove("active");

    b.classList.add("active");
    category = b.dataset.cat;
    render();
  }
);

search.oninput = render;
render();

const overlay = document.createElement("div");
overlay.className = "game-overlay";

overlay.innerHTML = `
  <div class="game-window">
    <header>
      <strong id="game-title">Game</strong>
      <button id="close-game">✕ Close</button>
    </header>
    <div class="game-area">
      <canvas id="game-canvas" width="720" height="420"></canvas>
      <div class="game-controls" id="game-controls"></div>
      <p class="game-help" id="game-help"></p>
    </div>
  </div>
`;

document.body.append(overlay);

let cleanup = null;

function launch(g) {
  if (cleanup) cleanup();

  document.getElementById("game-title").textContent = g.title;
  overlay.classList.add("open");

  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");
  const controls = document.getElementById("game-controls");
  const help = document.getElementById("game-help");

  controls.innerHTML = "";
  cleanup = g.start({
    canvas,
    ctx,
    controls,
    help
  }) || null;
}

function close() {
  if (cleanup) cleanup();

  cleanup = null;
  overlay.classList.remove("open");
}

document.getElementById("close-game").onclick = close;

overlay.addEventListener("click", e => {
  if (e.target === overlay) close();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") close();
});
