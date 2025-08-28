export default class Ball {
  constructor(x, y, radius, color) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.color = color;
    this.speedX = 5;
    this.speedY = 5;
  }

  draw(ctx) {
    ctx.fillStyle = this.color;
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  move() {
    this.x += this.speedX;
    this.y += this.speedY;
  }

  reset(x, y) {
    this.x = x;
    this.y = y;
    this.speedX = -this.speedX;
  }
}