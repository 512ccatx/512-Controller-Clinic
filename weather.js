// weather.js - Falling White Controller Buttons (A, B, X, Y + PlayStation Shapes)
(function () {
   // Respect user's reduced-motion setting
   if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
   const canvas = document.createElement("canvas");
canvas.id = "weather-canvas";
   canvas.style.position = "fixed";
   canvas.style.top = "0";
   canvas.style.left = "0";
   canvas.style.width = "100%";
   canvas.style.height = "100%";
   canvas.style.pointerEvents = "none"; // Never blocks clicks on links/forms
   canvas.style.zIndex = "9999";
   document.body.appendChild(canvas);
   const ctx = canvas.getContext("2d");
   // --- TWEAKABLE SETTINGS ---
   const PARTICLE_COUNT = 40; // Increase for heavier "snow", decrease for lighter
   const SYMBOLS = ["A", "B", "X", "Y", "square", "circle", "cross", "triangle"];
   let width = (canvas.width = window.innerWidth);
   let height = (canvas.height = window.innerHeight);
   window.addEventListener("resize", () => {
       width = canvas.width = window.innerWidth;
       height = canvas.height = window.innerHeight;
   });
   function createParticle(startAtTop = false) {
       return {
           x: Math.random() * width,
           y: startAtTop ? -20 : Math.random() * height,
           size: Math.random() * 8 + 10,              // 10px to 18px
           speedY: Math.random() * 0.8 + 0.4,         // Gentle downward drift
           speedX: (Math.random() - 0.5) * 0.4,       // Slight horizontal sway
           rotation: Math.random() * Math.PI * 2,
           rotationSpeed: (Math.random() - 0.5) * 0.015,
           opacity: Math.random() * 0.45 + 0.25,      // Soft white (0.25 - 0.70)
           symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
       };
   }
   const particles = Array.from({ length: PARTICLE_COUNT }, () => createParticle(false));
   function drawSymbol(p) {
       ctx.save();
       ctx.translate(p.x, p.y);
       ctx.rotate(p.rotation);
       ctx.strokeStyle = `rgba(255, 255, 255, ${p.opacity})`;
       ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
       ctx.lineWidth = 1.8;
       ctx.lineCap = "round";
       ctx.lineJoin = "round";
       const r = p.size / 2;
       switch (p.symbol) {
           case "square":
               ctx.strokeRect(-r * 0.8, -r * 0.8, r * 1.6, r * 1.6);
               break;
           case "circle":
               ctx.beginPath();
               ctx.arc(0, 0, r * 0.85, 0, Math.PI * 2);
               ctx.stroke();
               break;
           case "cross":
               ctx.beginPath();
               ctx.moveTo(-r * 0.75, -r * 0.75);
               ctx.lineTo(r * 0.75, r * 0.75);
               ctx.moveTo(r * 0.75, -r * 0.75);
               ctx.lineTo(-r * 0.75, r * 0.75);
               ctx.stroke();
               break;
           case "triangle":
               ctx.beginPath();
               ctx.moveTo(0, -r * 0.9);
               ctx.lineTo(r * 0.9, r * 0.75);
               ctx.lineTo(-r * 0.9, r * 0.75);
               ctx.closePath();
               ctx.stroke();
               break;
           default:
               // Xbox / Nintendo A, B, X, Y letters
               ctx.font = `bold ${p.size}px Arial, sans-serif`;
               ctx.textAlign = "center";
               ctx.textBaseline = "middle";
               ctx.fillText(p.symbol, 0, 0);
               break;
       }
       ctx.restore();
   }
   function animate() {
       ctx.clearRect(0, 0, width, height);
       for (let i = 0; i < particles.length; i++) {
           const p = particles[i];
           p.y += p.speedY;
           p.x += p.speedX + Math.sin(p.y * 0.01) * 0.25;
           p.rotation += p.rotationSpeed;
           if (p.y > height + 20) {
               particles[i] = createParticle(true);
           } else if (p.x > width + 20) {
               p.x = -20;
           } else if (p.x < -20) {
               p.x = width + 20;
           }
           drawSymbol(p);
       }
       requestAnimationFrame(animate);
   }
   animate();
})();
