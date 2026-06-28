export function drawScene(ctx, canvas, balls, showTrails) {
    // Clear display frame
    ctx.fillStyle = '#05050c';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 1. Render Ghost Trails
    if (showTrails) {
        for (let ball of balls) {
            if (ball.trail.length < 2) continue;

            ctx.beginPath();
            ctx.moveTo(ball.trail[0].x, ball.trail[0].y);

            for (let i = 1; i < ball.trail.length; i++) {
                let p1 = ball.trail[i - 1];
                let p2 = ball.trail[i];

                // Don't draw trailing lines crossing across the display viewport during a screen wrap
                if (Math.abs(p2.x - p1.x) < canvas.width / 2 && Math.abs(p2.y - p1.y) < canvas.height / 2) {
                    ctx.lineTo(p2.x, p2.y);
                } else {
                    ctx.stroke();
                    ctx.beginPath();
                    ctx.moveTo(p2.x, p2.y);
                }
            }

            ctx.strokeStyle = ball.color;
            ctx.globalAlpha = 0.12;
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.globalAlpha = 1.0; // Reset alpha map
        }
    }

    // 2. Render Planets / Glowing Circles
    for (let ball of balls) {
        ctx.beginPath();
        
        // Radiant cosmic glow effect using radial canvas gradients
        let gradient = ctx.createRadialGradient(
            ball.x, ball.y, ball.radius * 0.05, 
            ball.x, ball.y, ball.radius
        );
        gradient.addColorStop(0, '#ffffff');
        gradient.addColorStop(0.2, ball.color);
        gradient.addColorStop(1, 'transparent');

        ctx.fillStyle = gradient;
        ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
        ctx.fill();
    }
}