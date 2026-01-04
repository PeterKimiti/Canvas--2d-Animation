const canvas = document.getElementById('network');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const colors = ['#7afcff', '#feff9c', '#ff65a3', '#caffbf'];
const dots = [];
const DOT_COUNT = 120;
const CONNECT_DISTANCE = 130;
const MOUSE_DISTANCE = 160;

const mouse = { x: null, y: null };

for (let i = 0; i < DOT_COUNT; i++) {
  dots.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 2 + 2,
    color: colors[Math.floor(Math.random() * colors.length)],
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4
  });
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function drawDots() {
  for (const dot of dots) {
    ctx.beginPath();
    ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
    ctx.fillStyle = dot.color;
    ctx.fill();
  }
}

function drawConnections() {
  for (let i = 0; i < dots.length; i++) {
    for (let j = i + 1; j < dots.length; j++) {
      const d = distance(dots[i], dots[j]);

      if (d < CONNECT_DISTANCE) {
        ctx.beginPath();
        ctx.moveTo(dots[i].x, dots[i].y);
        ctx.lineTo(dots[j].x, dots[j].y);
        ctx.strokeStyle = 'rgba(255,255,255,0.15)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }
}

function drawMouseConnections() {
  if (!mouse.x) return;

  for (const dot of dots) {
    const d = distance(mouse, dot);

    if (d < MOUSE_DISTANCE) {
      ctx.beginPath();
      ctx.moveTo(dot.x, dot.y);
      ctx.lineTo(mouse.x, mouse.y);
      ctx.strokeStyle = dot.color;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }
}

function updateDots() {
  for (const dot of dots) {
    dot.x += dot.vx;
    dot.y += dot.vy;

    if (dot.x < 0 || dot.x > canvas.width) dot.vx *= -1;
    if (dot.y < 0 || dot.y > canvas.height) dot.vy *= -1;
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  updateDots();
  drawConnections();
  drawMouseConnections();
  drawDots();

  requestAnimationFrame(animate);
}

animate();

window.addEventListener('mousemove', e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

window.addEventListener('mouseout', () => {
  mouse.x = null;
  mouse.y = null;
});

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
