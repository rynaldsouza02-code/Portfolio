import React, { useEffect, useRef, useState } from 'react';

interface PullCordThemeProps {
  darkMode: boolean;
  onToggle: () => void;
}

export const PullCordTheme: React.FC<PullCordThemeProps> = ({ darkMode, onToggle }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [pullOffset, setPullOffset] = useState(0);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const triggeredPull = useRef(false);
  const pullRef = useRef({ y: 0, swayX: 0 });
  const springRef = useRef({ y: 0, vy: 0, sway: 0, vSway: 0 });

  useEffect(() => {
    pullRef.current.y = pullOffset;
  }, [pullOffset]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const draw = () => {
      const s = springRef.current;
      const targetY = pullRef.current.y;
      const targetSway = pullRef.current.swayX;

      const ay = (targetY - s.y) * 0.19;
      s.vy = (s.vy + ay) * 0.77;
      s.y += s.vy;

      const aSway = (targetSway - s.sway) * 0.1;
      s.vSway = (s.vSway + aSway) * 0.86;
      s.sway += s.vSway;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = 68;
      const h = 230;
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const anchorX = 34;
      const baseCordLen = 132;
      const knobTopY = baseCordLen + s.y;
      const knobCenterX = anchorX + s.sway;
      const angle = Math.atan2(s.sway * 0.45, knobTopY);

      // Helper: point along quadratic Bezier rope
      const ctrlX = anchorX + s.sway * 0.42;
      const ctrlY = knobTopY * 0.52;
      const bezierPt = (t: number) => {
        const mt = 1 - t;
        return {
          x: mt * mt * anchorX + 2 * mt * t * ctrlX + t * t * knobCenterX,
          y: mt * mt * 0 + 2 * mt * t * ctrlY + t * t * (knobTopY + 3),
        };
      };

      // 1. Soft Wall Shadow under Braided Rope
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(anchorX + 3.5, 0);
      ctx.quadraticCurveTo(ctrlX + 3.5, ctrlY, knobCenterX + 4.5, knobTopY + 4);
      ctx.strokeStyle = darkMode ? 'rgba(0, 0, 0, 0.45)' : 'rgba(26, 24, 24, 0.11)';
      ctx.lineWidth = 4.6;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();

      // 2. Braided / Twisted Natural Cotton Rope Body
      const ropeWidth = 4.5;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(anchorX, 0);
      ctx.quadraticCurveTo(ctrlX, ctrlY, knobCenterX, knobTopY + 3);
      const ropeGrad = ctx.createLinearGradient(anchorX - 3, 0, anchorX + 3, 0);
      if (darkMode) {
        ropeGrad.addColorStop(0, '#9E9589');
        ropeGrad.addColorStop(0.5, '#D8D1C7');
        ropeGrad.addColorStop(1, '#7D756B');
      } else {
        ropeGrad.addColorStop(0, '#C5BCB1');
        ropeGrad.addColorStop(0.48, '#F2EDE6');
        ropeGrad.addColorStop(1, '#9A9085');
      }
      ctx.strokeStyle = ropeGrad;
      ctx.lineWidth = ropeWidth;
      ctx.lineCap = 'butt';
      ctx.stroke();

      // Diagonal braided twist ridges clipped tightly to rope width
      const steps = Math.max(24, Math.floor(knobTopY / 3.8));
      for (let i = 0; i < steps; i++) {
        const t = i / steps;
        const p = bezierPt(t);
        const pNext = bezierPt(Math.min(1, t + 0.025));
        const dx = pNext.x - p.x;
        const dy = pNext.y - p.y;
        const theta = Math.atan2(dy, dx);

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(theta - Math.PI / 2);

        // Dark diagonal groove
        ctx.beginPath();
        ctx.moveTo(-ropeWidth * 0.48, -1.3);
        ctx.lineTo(ropeWidth * 0.48, 1.3);
        ctx.strokeStyle = darkMode ? 'rgba(30, 26, 22, 0.55)' : 'rgba(92, 82, 72, 0.42)';
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Bright diagonal thread highlight
        ctx.beginPath();
        ctx.moveTo(-ropeWidth * 0.44, -2.5);
        ctx.lineTo(ropeWidth * 0.44, 0.1);
        ctx.strokeStyle = darkMode ? 'rgba(255, 250, 244, 0.25)' : 'rgba(255, 252, 248, 0.65)';
        ctx.lineWidth = 0.85;
        ctx.stroke();

        ctx.restore();
      }
      ctx.restore();

      // 3. Turned Walnut Wood Teardrop Knob + Brass Ferrule
      ctx.save();
      ctx.translate(knobCenterX, knobTopY);
      ctx.rotate(-angle * 0.55);

      // Soft cast wall shadow behind knob
      ctx.save();
      ctx.translate(5, 6);
      ctx.beginPath();
      ctx.moveTo(-4, 7);
      ctx.bezierCurveTo(-5, 13, -12, 20, -11.5, 27);
      ctx.bezierCurveTo(-11, 35.5, -5.5, 39.5, 0, 39.5);
      ctx.bezierCurveTo(5.5, 39.5, 11, 35.5, 11.5, 27);
      ctx.bezierCurveTo(12, 20, 5, 13, 4, 7);
      ctx.closePath();
      ctx.fillStyle = darkMode ? 'rgba(0, 0, 0, 0.55)' : 'rgba(26, 24, 24, 0.18)';
      ctx.filter = 'blur(4px)';
      ctx.fill();
      ctx.restore();

      // Teardrop Wooden Body
      const woodPath = () => {
        ctx.beginPath();
        ctx.moveTo(-4.3, 6.5);
        ctx.bezierCurveTo(-5.2, 12.5, -12.2, 19.5, -11.6, 27);
        ctx.bezierCurveTo(-11, 35.2, -5.8, 39, 0, 39);
        ctx.bezierCurveTo(5.8, 39, 11, 35.2, 11.6, 27);
        ctx.bezierCurveTo(12.2, 19.5, 5.2, 12.5, 4.3, 6.5);
        ctx.closePath();
      };

      woodPath();
      const woodGrad = ctx.createLinearGradient(-12, 12, 12, 34);
      woodGrad.addColorStop(0, '#2A1508');
      woodGrad.addColorStop(0.26, '#5D351B');
      woodGrad.addColorStop(0.58, '#8E5831');
      woodGrad.addColorStop(0.84, '#663B1D');
      woodGrad.addColorStop(1, '#3B200F');
      ctx.fillStyle = woodGrad;
      ctx.fill();

      // Subtle Vertical Woodgrain Lines clipped inside teardrop
      ctx.save();
      woodPath();
      ctx.clip();
      const grains = [-8.5, -6, -3.6, -1.3, 1.1, 3.5, 6.2, 8.6];
      grains.forEach((gx, idx) => {
        ctx.beginPath();
        ctx.moveTo(gx * 0.45, 6);
        ctx.quadraticCurveTo(gx * 1.05, 23, gx * 0.72, 39);
        ctx.strokeStyle =
          idx % 2 === 0 ? 'rgba(28, 12, 4, 0.34)' : 'rgba(196, 134, 82, 0.22)';
        ctx.lineWidth = idx % 2 === 0 ? 1.05 : 0.8;
        ctx.stroke();
      });

      // Soft warm ambient bounce at bottom right
      const bounceGrad = ctx.createRadialGradient(4, 34, 1, 3, 33, 11);
      bounceGrad.addColorStop(0, 'rgba(218, 152, 95, 0.25)');
      bounceGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = bounceGrad;
      ctx.fillRect(-14, 6, 28, 36);

      // Glossy Curved Specular Highlight Pill on lower-left surface
      ctx.save();
      ctx.translate(-5.2, 27.5);
      ctx.rotate(-0.22);
      ctx.beginPath();
      ctx.ellipse(0, 0, 1.85, 5.2, 0, 0, Math.PI * 2);
      const specGrad = ctx.createLinearGradient(0, -5, 0, 5);
      specGrad.addColorStop(0, 'rgba(255, 252, 245, 0.72)');
      specGrad.addColorStop(1, 'rgba(255, 252, 245, 0.14)');
      ctx.fillStyle = specGrad;
      ctx.fill();
      ctx.restore();

      ctx.restore();

      // Subtle rim stroke around wood bulb
      woodPath();
      ctx.strokeStyle = 'rgba(25, 12, 4, 0.35)';
      ctx.lineWidth = 0.7;
      ctx.stroke();

      // 4. Brushed Brass Ferrule / Collar at neck
      const collarW = 9.6;
      const collarH = 8.2;
      const collarX = -collarW / 2;
      const collarY = 0;

      const brassGrad = ctx.createLinearGradient(collarX, 0, collarX + collarW, 0);
      brassGrad.addColorStop(0, '#6F582D');
      brassGrad.addColorStop(0.28, '#C9AA6B');
      brassGrad.addColorStop(0.52, '#E5CA8E');
      brassGrad.addColorStop(0.78, '#A9884B');
      brassGrad.addColorStop(1, '#5D4822');

      ctx.beginPath();
      ctx.roundRect(collarX, collarY, collarW, collarH, 1.5);
      ctx.fillStyle = brassGrad;
      ctx.fill();

      // Fine horizontal brass collar rings
      ctx.strokeStyle = 'rgba(60, 44, 14, 0.45)';
      ctx.lineWidth = 0.75;
      [2.8, 5.5].forEach((ry) => {
        ctx.beginPath();
        ctx.moveTo(collarX + 0.5, ry);
        ctx.lineTo(collarX + collarW - 0.5, ry);
        ctx.stroke();
      });

      ctx.restore();

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [darkMode]);

  const triggerBounceAndToggle = () => {
    springRef.current.vy += 10.5;
    springRef.current.vSway += (Math.random() > 0.5 ? 1 : -1) * 3.6;
    onToggle();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    triggeredPull.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragStartRef.current) return;
    const dy = Math.max(0, Math.min(48, e.clientY - dragStartRef.current.y));
    const dx = Math.max(-18, Math.min(18, (e.clientX - dragStartRef.current.x) * 0.45));
    pullRef.current.swayX = dx;
    setPullOffset(dy);
    if (dy > 22 && !triggeredPull.current) {
      triggeredPull.current = true;
      triggerBounceAndToggle();
    }
  };

  const handlePointerUp = () => {
    if (dragStartRef.current && !triggeredPull.current) {
      triggerBounceAndToggle();
    }
    dragStartRef.current = null;
    triggeredPull.current = false;
    pullRef.current.swayX = 0;
    setPullOffset(0);
  };

  return (
    <div
      id="cord"
      className="fixed right-2 sm:right-5 top-0 z-[52] select-none pointer-events-none"
      style={{ width: '68px', height: '230px' }}
    >
      <canvas ref={canvasRef} className="cord__cv block w-[68px] h-[230px]" />
      <button
        type="button"
        role="switch"
        aria-checked={darkMode}
        aria-label="Dark mode (pull the cord)"
        title={darkMode ? 'Pull cord for light mode' : 'Pull cord for dark mode'}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerBounceAndToggle();
          }
        }}
        style={{
          transform: `translate(-50%, ${pullOffset}px)`,
          transition:
            dragStartRef.current === null
              ? 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)'
              : 'none',
        }}
        className="pointer-events-auto absolute left-[34px] top-[128px] h-12 w-9 cursor-grab active:cursor-grabbing rounded-full bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      />
    </div>
  );
};
