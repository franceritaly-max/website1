import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

// Cielo stellato in canvas: leggero, niente WebGL, prestazioni solide
// anche su telefoni datati. Ogni tanto una stella cadente attraversa
// lo schermo — piccola magia per chi entra.
export default function Starfield({ shootingStars = true }) {
  const canvasRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let raf;
    let width, height;
    let stars = [];
    let shooting = null;
    let lastShotAt = 0;

    function resize() {
      width = canvas.width = canvas.offsetWidth * devicePixelRatio;
      height = canvas.height = canvas.offsetHeight * devicePixelRatio;
      const count = Math.floor((width * height) / 9000);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 * devicePixelRatio + 0.3,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 0.8,
      }));
    }

    function maybeSpawnShootingStar(time) {
      if (!shootingStars || reduced) return;
      if (shooting || time - lastShotAt < 6000) return;
      if (Math.random() < 0.006) {
        shooting = {
          x: Math.random() * width * 0.6,
          y: Math.random() * height * 0.3,
          vx: (6 + Math.random() * 4) * devicePixelRatio,
          vy: (3 + Math.random() * 2) * devicePixelRatio,
          life: 0,
        };
        lastShotAt = time;
      }
    }

    function draw(time) {
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        const twinkle = reduced ? 1 : 0.55 + 0.45 * Math.sin(time * 0.001 * s.speed + s.phase);
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = "#fff6e0";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      maybeSpawnShootingStar(time);

      if (shooting) {
        shooting.x += shooting.vx;
        shooting.y += shooting.vy;
        shooting.life += 1;

        const grad = ctx.createLinearGradient(
          shooting.x,
          shooting.y,
          shooting.x - shooting.vx * 6,
          shooting.y - shooting.vy * 6
        );
        grad.addColorStop(0, "rgba(255, 246, 224, 0.9)");
        grad.addColorStop(1, "rgba(255, 246, 224, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2 * devicePixelRatio;
        ctx.beginPath();
        ctx.moveTo(shooting.x, shooting.y);
        ctx.lineTo(shooting.x - shooting.vx * 6, shooting.y - shooting.vy * 6);
        ctx.stroke();

        if (shooting.life > 90 || shooting.x > width || shooting.y > height) {
          shooting = null;
        }
      }

      raf = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [shootingStars, reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
      }}
    />
  );
}
