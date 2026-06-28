export function handleCollisions(balls) {
    for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
            let b1 = balls[i];
            let b2 = balls[j];

            let dx = b2.x - b1.x;
            let dy = b2.y - b1.y;
            let dist = Math.sqrt(dx * dx + dy * dy);

            // Collision check based on combined radii
            if (dist < b1.radius + b2.radius) {
                let primary = b1;
                let secondary = b2;

                // Priority hierarchy: A static sun always absorbs mobile bodies
                if (b2.isStatic && !b1.isStatic) {
                    primary = b2;
                    secondary = b1;
                }

                let totalMass = primary.mass + secondary.mass;

                // Conservation of Momentum: v_final = (m1*v1 + m2*v2) / (m1 + m2)
                if (!primary.isStatic) {
                    primary.vx = (b1.vx * b1.mass + b2.vx * b2.mass) / totalMass;
                    primary.vy = (b1.vy * b1.mass + b2.vy * b2.mass) / totalMass;
                    
                    // Anchor new position gracefully at the barycenter (center of mass)
                    primary.x = (b1.x * b1.mass + b2.x * b2.mass) / totalMass;
                    primary.y = (b1.y * b1.mass + b2.y * b2.mass) / totalMass;
                }

                // Absorb qualities
                primary.mass = totalMass;
                primary.updateAttributes();
                primary.clearTrail(); // Soften visual tearing at conversion step

                // Splice the absorbed item out of sequence and offset counter index
                balls.splice(balls.indexOf(secondary), 1);
                i--; 
                break;
            }
        }
    }
}