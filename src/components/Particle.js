export class Particle {
  constructor(x, y, color) {
    this.baseX = x;
    this.baseY = y;
    this.x = x;
    this.y = y;
    this.color = color;
    this.size = 2.2;
    
    // Physics properties for fast movement
    this.vx = 0;
    this.vy = 0;
    this.spring = 0.12; // Strong spring for fast return
    this.friction = 0.94; // Low friction for smooth movement
    this.pushForce = 1.5; // Strong push force
  }

  draw(ctx) {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.size, this.size);
  }

  update(mouse) {
    let targetX = this.baseX;
    let targetY = this.baseY;
    
    // Mouse interaction - fast push effect
    if (mouse.x && mouse.y) {
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < mouse.radius) {
        // Calculate push force (stronger when closer)
        const force = Math.pow((mouse.radius - distance) / mouse.radius, 1.5) * this.pushForce * 8;
        const angle = Math.atan2(dy, dx);
        
        // Apply immediate velocity change for instant response
        this.vx += Math.cos(angle) * force;
        this.vy += Math.sin(angle) * force;
        
        // Push target position away
        targetX += Math.cos(angle) * force * 3;
        targetY += Math.sin(angle) * force * 3;
      }
    }
    
    // Spring force toward target
    const springX = (targetX - this.x) * this.spring;
    const springY = (targetY - this.y) * this.spring;
    
    this.vx += springX;
    this.vy += springY;
    
    // Apply friction
    this.vx *= this.friction;
    this.vy *= this.friction;
    
    // Update position
    this.x += this.vx;
    this.y += this.vy;
    
    // Snap to exact position when very close (for stability)
    if (Math.abs(this.x - this.baseX) < 0.1 && Math.abs(this.vx) < 0.1) {
      this.x = this.baseX;
      this.vx = 0;
    }
    if (Math.abs(this.y - this.baseY) < 0.1 && Math.abs(this.vy) < 0.1) {
      this.y = this.baseY;
      this.vy = 0;
    }
  }
}