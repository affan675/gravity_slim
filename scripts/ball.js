export class Ball {
    constructor(x, y, mass, isStatic = false) {
        this.x = x;
        this.y = y;
        this.mass = mass;
        this.isStatic = isStatic;
        
        // Give regular particles a subtle initial orbital/drift velocity
        this.vx = isStatic ? 0 : (Math.random() - 0.5) * 2;
        this.vy = isStatic ? 0 : (Math.random() - 0.5) * 2;
        
        this.trail = [];
        this.maxTrailLength = 30;
        
        this.updateAttributes();
    }

    updateAttributes() {
        // Radius scales with mass^(1/3) so volume increases realistically
        this.radius = Math.pow(this.mass, 1 / 3) * 4;
        this.color = this.determineColor();
    }

    determineColor() {
        if (this.isStatic) return '#ff1493'; // Deep Neon Pink for Suns
        if (this.mass < 30) return '#00f0ff';  // Small: Electric Cyan
        if (this.mass < 150) return '#bd00ff'; // Medium: Cosmic Purple
        return '#ff5500';                      // Large: Solar Orange
    }

    update(width, height) {
        if (this.isStatic) return;

        // Apply Euler integration step
        this.x += this.vx;
        this.y += this.vy;

        // Manage trail points
        this.trail.push({ x: this.x, y: this.y });
        if (this.trail.length > this.maxTrailLength) {
            this.trail.shift();
        }

        // Screen wrap-around behavior
        if (this.x < 0) { this.x += width; this.clearTrail(); }
        if (this.x > width) { this.x -= width; this.clearTrail(); }
        if (this.y < 0) { this.y += height; this.clearTrail(); }
        if (this.y > height) { this.y -= height; this.clearTrail(); }
    }

    clearTrail() {
        this.trail = [];
    }
}