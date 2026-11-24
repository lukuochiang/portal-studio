/* Bloom — 轻量氛围烟花 + 漂浮气球（陶土 / 橄榄 / 暖沙） */
(function () {
  'use strict';

  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var canvas = document.createElement('canvas');
  canvas.className = 'fireworks-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  var ctx = canvas.getContext('2d');
  if (!ctx) { canvas.remove(); return; }

  var COLORS = ['#B06A4C', '#8E4A31', '#8C9C79', '#D8C7A9'];
  var BALLOON_COLORS = ['#B06A4C', '#8C9C79', '#D8C7A9'];
  var particles = [];
  var rockets = [];
  var balloons = [];
  var running = false;
  var dpr = 1;
  var art = document.querySelector('.hero-art');

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(innerWidth * dpr);
    canvas.height = Math.floor(innerHeight * dpr);
    canvas.style.width = innerWidth + 'px';
    canvas.style.height = innerHeight + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function addParticle(x, y, vx, vy, color, size, life) {
    if (particles.length > 420) return;
    particles.push({ x: x, y: y, px: x, py: y, vx: vx, vy: vy, color: color, size: size, life: life, max: life });
  }

  function explode(x, y, scale) {
    var n = Math.round(44 + Math.random() * 20) * scale;
    var color = COLORS[Math.floor(Math.random() * COLORS.length)];
    var accent = COLORS[Math.floor(Math.random() * COLORS.length)];
    for (var i = 0; i < n; i++) {
      var a = (Math.PI * 2 * i) / n + Math.random() * .16;
      var s = (1.8 + Math.random() * 3.8) * scale;
      addParticle(x, y, Math.cos(a) * s, Math.sin(a) * s,
        Math.random() < .78 ? color : accent,
        .9 + Math.random() * 1.5, 48 + Math.random() * 32);
    }
    start();
  }

  function launch(targetX, targetY, scale) {
    targetX = Math.max(40, Math.min(innerWidth - 40, targetX));
    targetY = Math.max(60, Math.min(innerHeight * .72, targetY));
    rockets.push({
      x: targetX + (Math.random() - .5) * 60,
      y: innerHeight + 10,
      targetY: targetY,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      scale: scale || 1
    });
    start();
  }

  function addBalloon() {
    if (balloons.length >= 8 || document.hidden) return;
    balloons.push({
      x: innerWidth * (.06 + Math.random() * .88),
      y: innerHeight + 20 + Math.random() * 60,
      s: .62 + Math.random() * .72,
      vy: 1.2 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      sway: .006 + Math.random() * .011,
      color: BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)],
      alpha: .2 + Math.random() * .2
    });
    start();
  }

  function drawBalloon(b) {
    var w = 22 * b.s;
    var h = 28 * b.s;
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(Math.sin(b.phase) * .09);
    ctx.globalAlpha = b.alpha;
    ctx.fillStyle = b.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, w, h, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-3 * b.s, h - 1);
    ctx.lineTo(3 * b.s, h - 1);
    ctx.lineTo(0, h + 5 * b.s);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = b.color;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, h + 5 * b.s);
    ctx.quadraticCurveTo(8 * b.s, h + 30 * b.s, -2 * b.s, h + 58 * b.s);
    ctx.stroke();
    ctx.globalAlpha = b.alpha * .55;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.ellipse(-w * .36, -h * .35, w * .17, h * .25, -.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function tick() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.lineCap = 'round';

    for (var r = rockets.length - 1; r >= 0; r--) {
      var k = rockets[r];
      k.x += (Math.random() - .5) * .5;
      k.y -= 7.4;
      ctx.beginPath();
      ctx.moveTo(k.x, k.y + 7);
      ctx.lineTo(k.x, k.y);
      ctx.strokeStyle = k.color;
      ctx.globalAlpha = .55;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.globalAlpha = 1;
      if (k.y <= k.targetY || Math.random() < .012) {
        explode(k.x, k.y, k.scale);
        rockets.splice(r, 1);
      }
    }

    for (var i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      p.px = p.x; p.py = p.y;
      p.x += p.vx; p.y += p.vy;
      p.vx *= .985; p.vy = p.vy * .985 + .055;
      p.life--;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      var alpha = Math.min(1, p.life / p.max * 1.5);
      ctx.beginPath();
      ctx.moveTo(p.px, p.py);
      ctx.lineTo(p.x, p.y);
      ctx.strokeStyle = p.color;
      ctx.globalAlpha = alpha * .85;
      ctx.lineWidth = p.size;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * .7, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = alpha * .9;
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    for (var b = balloons.length - 1; b >= 0; b--) {
      var o = balloons[b];
      o.y -= o.vy;
      o.phase += o.sway;
      o.x += Math.sin(o.phase) * .28;
      drawBalloon(o);
      if (o.y < -110) balloons.splice(b, 1);
    }

    if (!particles.length && !rockets.length && !balloons.length) {
      running = false;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      return;
    }
    requestAnimationFrame(tick);
  }

  function start() {
    if (running) return;
    running = true;
    requestAnimationFrame(tick);
  }

  function ambientFirework() {
    if (document.hidden) return;
    launch(innerWidth * (.08 + Math.random() * .84), innerHeight * (.1 + Math.random() * .46), .72);
  }

  var fireworkTimer = setInterval(ambientFirework, 4600);
  var balloonTimer = setInterval(addBalloon, 2400);
  setTimeout(ambientFirework, 1200);
  setTimeout(addBalloon, 500);
  setTimeout(addBalloon, 1700);

  if (art) {
    art.addEventListener('click', function (e) {
      launch(e.clientX, e.clientY, 1.2);
    });
  }

  function pause() {
    clearInterval(fireworkTimer);
    clearInterval(balloonTimer);
  }
  function resume() {
    fireworkTimer = setInterval(ambientFirework, 4600);
    balloonTimer = setInterval(addBalloon, 2400);
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) pause(); else resume();
  });

  window.BloomFireworks = {
    launch: launch,
    burst: explode,
    balloon: addBalloon,
    stop: function () { pause(); }
  };
})();
