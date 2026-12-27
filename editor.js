const canvas = document.getElementById("stage"),
      ctx = canvas.getContext("2d"),
      $ = id => document.getElementById(id);

let objects = [
  { type: "player",   name: "Player",   x: 90,  y: 285, w: 42, h: 42, color: "#6df3e4" },
  { type: "platform", name: "Ground",   x: 35,  y: 350, w: 570, h: 18, color: "#64748b" },
  { type: "circle",   name: "Coin",     x: 300, y: 220, w: 28, h: 28, color: "#fbbf24" }
];

let selected = 0,
    playing = false,
    drag = null,
    raf = 0;

/* ---------- Drawing ---------- */

function draw() {
  ctx.fillStyle = "#0b1222";
  ctx.fillRect(0, 0, 640, 400);

  ctx.strokeStyle = "#1b2940";
  for (let x = 0; x < 640; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 400);
    ctx.stroke();
  }
  for (let y = 0; y < 400; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(640, y);
    ctx.stroke();
  }

  objects.forEach((o, i) => {
    ctx.fillStyle = o.color;

    if (o.type === "circle") {
      ctx.beginPath();
      ctx.arc(o.x + o.w / 2, o.y + o.h / 2, o.w / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(o.x, o.y, o.w, o.h);
    }

    if (i === selected) {
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.strokeRect(o.x - 4, o.y - 4, o.w + 8, o.h + 8);
      ctx.setLineDash([]);
    }
  });

  if (playing) {
    ctx.fillStyle = "#fff";
    ctx.font = "13px Arial";
    ctx.fillText("TEST MODE · Press STOP to edit", 15, 22);
  }
}

/* ---------- Object list ---------- */

function list() {
  $("objects").innerHTML = objects
    .map((o, i) => `<div data-i="${i}" style="${i === selected ? "color:#6df3e4" : ""}">${i === selected ? "▸" : "•"} ${o.name} (${o.type})</div>`)
    .join("");

  document.querySelectorAll(".object-list div").forEach(d => {
    d.onclick = () => select(+d.dataset.i);
  });
}

/* ---------- Selection ---------- */

function select(i) {
  selected = i;
  const o = objects[i];
  if (!o) return;

  $("name").value = o.name;
  $("color").value = o.color;
  $("x").value = o.x;
  $("y").value = o.y;
  $("w").value = o.w;
  $("h").value = o.h;

  list();
  draw();
}

/* ---------- Add object ---------- */

function add(type) {
  const defaults = {
    player:   ["Player",   "#6df3e4", 40, 40],
    circle:   ["Coin",     "#fbbf24", 28, 28],
    platform: ["Platform", "#64748b", 140, 18],
    enemy:    ["Enemy",    "#fb7185", 38, 38]
  };
  const d = defaults[type];

  objects.push({
    type,
    name: d[0],
    x: (180 + Math.random() * 100) | 0,
    y: (130 + Math.random() * 80) | 0,
    w: d[2],
    h: d[3],
    color: d[1]
  });

  select(objects.length - 1);
}

document.querySelectorAll("[data-add]").forEach(b => {
  b.onclick = () => add(b.dataset.add);
});

/* ---------- Apply / Delete ---------- */

$("apply").onclick = () => {
  let o = objects[selected];
  if (!o) return;

  o.name = $("name").value || o.type;
  o.color = $("color").value;

  ["x", "y", "w", "h"].forEach(k => {
    o[k] = Math.max(1, Number($(k).value) || 1);
  });

  draw();
  list();
};

$("delete").onclick = () => {
  if (selected < 0 || !objects[selected]) return;

  objects.splice(selected, 1);
  selected = Math.min(selected, objects.length - 1);

  if (selected >= 0) {
    select(selected);
  } else {
    list();
    draw();
  }
};

/* ---------- Pointer / drag ---------- */

function pos(e) {
  let r = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - r.left) * 640 / r.width,
    y: (e.clientY - r.top) * 400 / r.height
  };
}

canvas.onpointerdown = e => {
  if (playing) return;

  let p = pos(e);
  let i = objects.findLastIndex(o =>
    p.x >= o.x && p.x <= o.x + o.w &&
    p.y >= o.y && p.y <= o.y + o.h
  );

  if (i >= 0) {
    select(i);
    drag = { dx: p.x - objects[i].x, dy: p.y - objects[i].y };
    canvas.setPointerCapture(e.pointerId);
  }
};

canvas.onpointermove = e => {
  if (!drag || playing) return;

  let p = pos(e);
  let o = objects[selected];

  o.x = Math.max(0, Math.min(640 - o.w, p.x - drag.dx));
  o.y = Math.max(0, Math.min(400 - o.h, p.y - drag.dy));

  $("x").value = Math.round(o.x);
  $("y").value = Math.round(o.y);

  draw();
};

canvas.onpointerup = () => { drag = null; };

/* ---------- Play / Stop ---------- */

$("play").onclick = () => {
  playing = true;
  let player = objects.find(o => o.type === "player");

  let key = e => {
    if (!player) return;

    const d = {
      ArrowLeft:  [-8, 0],
      ArrowRight: [8, 0],
      ArrowUp:    [0, -8],
      ArrowDown:  [0, 8]
    }[e.key];

    if (d) {
      player.x = Math.max(0, Math.min(640 - player.w, player.x + d[0]));
      player.y = Math.max(0, Math.min(400 - player.h, player.y + d[1]));
      draw();
      e.preventDefault();
    }
  };

  document.addEventListener("keydown", key);
  window._editorKey = key;
  draw();
};

$("stop").onclick = () => {
  playing = false;
  if (window._editorKey) {
    document.removeEventListener("keydown", window._editorKey);
  }
  draw();
};

/* ---------- Save / Export / Load ---------- */

function project() {
  return {
    app: "Ultimate Game Studio",
    version: 1,
    objects
  };
}

function download(name, data, type) {
  let a = document.createElement("a");
  let url = URL.createObjectURL(new Blob([data], { type }));
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

$("save").onclick = () => {
  download(
    "my-game-project.json",
    JSON.stringify(project(), null, 2),
    "application/json"
  );
};

$("export").onclick = () => {
  download(
    "my-scene.json",
    JSON.stringify(project(), null, 2),
    "application/json"
  );
};

$("load").onclick = () => {
  let input = document.createElement("input");
  input.type = "file";
  input.accept = ".json,application/json";

  input.onchange = () => {
    let f = input.files[0];
    if (!f) return;

    let r = new FileReader();

    r.onload = () => {
      try {
        let p = JSON.parse(r.result);
        if (!Array.isArray(p.objects)) throw Error();

        objects = p.objects;
        selected = objects.length ? 0 : -1;

        if (selected >= 0) {
          select(0);
        } else {
          list();
          draw();
        }
      } catch (e) {
        alert("That file is not a valid Game Studio project.");
      }
    };

    r.readAsText(f);
  };

  input.click();
};

/* ---------- Init ---------- */

select(0);
