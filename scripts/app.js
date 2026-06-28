import { Ball } from './ball.js';
import { updatePhysics } from './physics.js';
import { handleCollisions } from './collisions.js';
import { drawScene } from './render.js';

const canvas = document.getElementById('simCanvas');
const ctx = canvas.getContext('2d');
const trailStatusEl = document.getElementById('trailStatus');

let balls = [];
let showTrails = true;
const G_CONSTANT = 0.2; 

// Initial Canvas setup
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Populate initial simulation view state
function init() {
    balls = [];
    const count = 4 + Math.floor(Math.random() * 2); // 4-5 initial items
    for (let i = 0; i < count; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const randomMass = 10 + Math.random() * 50;
        balls.push(new Ball(x, y, randomMass));
    }
}

// User Interaction Listeners
window.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    if (e.shiftKey) {
        // Spawn a massive, anchored fixed Sun
        balls.push(new Ball(clickX, clickY, 8000, true));
    } else {
        // Spawn standard orbital particle
        const randomMass = 8 + Math.random() * 40;
        balls.push(new Ball(clickX, clickY, randomMass, false));
    }
});

window.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'r') {
        init();
    }
    if (e.key.toLowerCase() === 't') {
        showTrails = !showTrails;
        trailStatusEl.textContent = showTrails ? 'ON' : 'OFF';
        trailStatusEl.className = `status ${showTrails ? 'active' : 'inactive'}`;
        if (!showTrails) {
            balls.forEach(b => b.clearTrail());
        }
    }
});

// Primary Loop Engine
function loop() {
    updatePhysics(balls, G_CONSTANT);
    handleCollisions(balls);
    
    // Update individual coordinates
    for (let ball of balls) {
        ball.update(canvas.width, canvas.height);
    }

    drawScene(ctx, canvas, balls, showTrails);
    requestAnimationFrame(loop);
}

// Fire up engine
init();
loop();