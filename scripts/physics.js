export function updatePhysics(balls, G = 0.15) {
    // Phase 1: Compute gravitational attraction adjustments (Euler integration)
    for (let i = 0; i < balls.length; i++) {
        let b1 = balls[i];
        if (b1.isStatic) continue;

        let ax = 0;
        let ay = 0;

        for (let j = 0; j < balls.length; j++) {
            if (i === j) continue;
            let b2 = balls[j];

            let dx = b2.x - b1.x;
            let dy = b2.y - b1.y;
            let distSq = dx * dx + dy * dy;
            let dist = Math.sqrt(distSq);

            // Softening factor to handle tight close encounters and division by zero
            if (dist < 2) continue; 

            // Newton's law: F = G * (m1 * m2) / r^2
            // Acceleration: a = F / m1 -> a = G * m2 / r^2
            let forceMag = (G * b2.mass) / distSq;

            ax += forceMag * (dx / dist);
            ay += forceMag * (dy / dist);
        }

        b1.vx += ax;
        b1.vy += ay;
    }
}