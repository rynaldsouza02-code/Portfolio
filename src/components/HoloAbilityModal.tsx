import React, { useEffect, useRef, useState } from 'react';
import { RotateCw, X } from 'lucide-react';
import * as THREE from 'three';
import { ABILITY_CARD_STATS, CERTIFICATIONS, PROFILE } from '../data/portfolioData';

interface HoloAbilityModalProps {
  open: boolean;
  onClose: () => void;
}

const CornerFiligree: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    className={`pointer-events-none h-7 w-7 text-[#F3D785] drop-shadow-[0_1px_1px_rgba(0,0,0,0.45)] ${className}`}
    aria-hidden="true"
  >
    <path
      d="M3 22C3 11 11 3 22 3M3 14C6 9 9 6 14 3M7 27C7 16 16 7 27 7"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="8" cy="8" r="2.2" fill="currentColor" />
    <circle cx="15" cy="5.5" r="1.2" fill="currentColor" />
    <circle cx="5.5" cy="15" r="1.2" fill="currentColor" />
  </svg>
);

export const HoloAbilityModal: React.FC<HoloAbilityModalProps> = ({ open, onClose }) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [loadPct, setLoadPct] = useState(0);
  const [ready, setReady] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [rot, setRot] = useState({ rx: 0, ry: 0, gx: 65, gy: 35 });
  const dragOrigin = useRef<{ x: number; y: number; rx: number; ry: number } | null>(null);

  useEffect(() => {
    if (!open) {
      setLoadPct(0);
      setReady(false);
      setFlipped(false);
      setRot({ rx: 0, ry: 0, gx: 65, gy: 35 });
      return;
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    const start = performance.now();
    const dur = 480;
    let loadRaf = 0;
    const step = (now: number) => {
      const p = Math.min(100, Math.round(((now - start) / dur) * 100));
      setLoadPct(p);
      if (p < 100) {
        loadRaf = requestAnimationFrame(step);
      } else {
        setReady(true);
      }
    };
    loadRaf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(loadRaf);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  // Three.js Glowing Bokeh Ember Particle Backdrop
  useEffect(() => {
    if (!open) return;
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let glowTex: THREE.CanvasTexture | null = null;
    let rafId = 0;

    try {
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, w / h, 0.1, 100);
      camera.position.z = 5;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h);
      host.innerHTML = '';
      host.appendChild(renderer.domElement);

      // Soft circular radial-glow bokeh texture
      const texCanvas = document.createElement('canvas');
      texCanvas.width = 64;
      texCanvas.height = 64;
      const tctx = texCanvas.getContext('2d');
      if (tctx) {
        const g = tctx.createRadialGradient(32, 32, 1, 32, 32, 30);
        g.addColorStop(0, 'rgba(255, 195, 105, 1)');
        g.addColorStop(0.35, 'rgba(235, 130, 42, 0.72)');
        g.addColorStop(0.75, 'rgba(180, 75, 18, 0.18)');
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        tctx.fillStyle = g;
        tctx.fillRect(0, 0, 64, 64);
      }
      glowTex = new THREE.CanvasTexture(texCanvas);

      const count = 95;
      const positions = new Float32Array(count * 3);
      const speeds = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 13;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 8.5;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 4.5;
        speeds[i] = 0.003 + Math.random() * 0.007;
      }

      const geom = new THREE.BufferGeometry();
      geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const mat = new THREE.PointsMaterial({
        map: glowTex,
        size: 0.22,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const points = new THREE.Points(geom, mat);
      scene.add(points);

      const onResize = () => {
        if (!host || !renderer) return;
        const nw = host.clientWidth || window.innerWidth;
        const nh = host.clientHeight || window.innerHeight;
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      };
      window.addEventListener('resize', onResize);

      const animate = () => {
        rafId = requestAnimationFrame(animate);
        const pos = geom.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < count; i++) {
          let y = pos.getY(i) + speeds[i];
          if (y > 4.25) y = -4.25;
          pos.setY(i, y);
        }
        pos.needsUpdate = true;
        points.rotation.y += 0.0006;
        renderer?.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', onResize);
        geom.dispose();
        mat.dispose();
        glowTex?.dispose();
        renderer?.dispose();
      };
    } catch {
      return undefined;
    }
  }, [open]);

  if (!open) return null;

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragOrigin.current) {
      const dx = e.clientX - dragOrigin.current.x;
      const dy = e.clientY - dragOrigin.current.y;
      setRot((r) => ({
        ...r,
        rx: Math.max(-28, Math.min(28, dragOrigin.current!.rx - dy * 0.25)),
        ry: dragOrigin.current!.ry + dx * 0.35,
      }));
      return;
    }
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setRot({
      rx: (0.5 - py) * 16,
      ry: (px - 0.5) * 18,
      gx: px * 100,
      gy: py * 100,
    });
  };

  return (
    <div
      className="holo fixed inset-0 z-[90] flex flex-col justify-between p-5 md:p-7 select-none overflow-y-auto text-[#E8E4E0]"
      style={{
        background:
          'radial-gradient(ellipse 68% 62% at 50% 52%, rgba(96, 52, 16, 0.44) 0%, rgba(36, 19, 7, 0.28) 46%, #050404 84%), #050404',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Rynal D'Souza 3D Ability Card"
    >
      {/* Three.js Glowing Bokeh Embers */}
      <div ref={hostRef} className="pointer-events-none absolute inset-0" />

      {/* Top Row */}
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <div className="text-[11px] font-mono-label tracking-[0.2em] text-[#D7B98A]">
            RYNAL D&apos;SOUZA
          </div>
          <div className="text-xs italic text-[#B6A79D]">Ability card</div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-xs font-medium text-[#E8E4E0] hover:bg-white/15 transition cursor-pointer backdrop-blur-sm"
        >
          <X className="h-3.5 w-3.5" />
          Close
        </button>
      </div>

      {/* Center Stage */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center py-2">
        {!ready ? (
          <div className="text-center">
            <div className="text-xs font-mono-label tracking-[0.22em] text-[#A49797]">
              RYNAL D&apos;SOUZA
            </div>
            <div className="mt-2 text-sm font-mono-label tracking-widest text-[#E6B85C]">
              LOADING THE CARD {loadPct}%
            </div>
          </div>
        ) : (
          <div className="[perspective:1400px]">
            <div
              ref={cardRef}
              onPointerDown={(e) => {
                dragOrigin.current = { x: e.clientX, y: e.clientY, rx: rot.rx, ry: rot.ry };
              }}
              onPointerMove={onPointerMove}
              onPointerUp={() => {
                dragOrigin.current = null;
              }}
              onPointerLeave={() => {
                if (!dragOrigin.current) setRot({ rx: 0, ry: 0, gx: 65, gy: 35 });
              }}
              onDoubleClick={() => setFlipped((f) => !f)}
              style={{
                transform: `rotateX(${rot.rx}deg) rotateY(${rot.ry + (flipped ? 180 : 0)}deg)`,
                transformStyle: 'preserve-3d',
                transition: dragOrigin.current ? 'none' : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="relative h-[470px] sm:h-[495px] w-[325px] sm:w-[350px] cursor-grab active:cursor-grabbing rounded-[18px]"
            >
              {/* FRONT FACE: Ornate Gold-Filigree Rosewood Foil Trading Card */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  background:
                    'linear-gradient(135deg, #F6E299 0%, #C6983C 22%, #F9E59A 48%, #9D6F20 75%, #E7C266 100%)',
                }}
                className="absolute inset-0 rounded-[18px] p-[6px] shadow-[0_24px_70px_rgba(0,0,0,0.75),0_0_50px_rgba(218,145,45,0.22)]"
              >
                {/* Inner Rosewood Mauve Foil Card Surface */}
                <div
                  style={{
                    background:
                      'linear-gradient(160deg, #C7A8AF 0%, #A9868E 32%, #86656F 66%, #9E7C84 100%)',
                  }}
                  className="relative h-full w-full overflow-hidden rounded-[13px] border border-[#FCE8A6]/70 p-3 flex flex-col justify-between"
                >
                  {/* Subtle Woven Satin Texture */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(0deg, rgba(255,255,255,0.12) 0px, transparent 1px, transparent 3px), repeating-linear-gradient(90deg, rgba(0,0,0,0.08) 0px, transparent 1px, transparent 3px)',
                    }}
                  />

                  {/* Dynamic Diagonal Prismatic Holographic Foil Sweep */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-55 mix-blend-color-dodge"
                    style={{
                      background: `linear-gradient(118deg, transparent ${Math.max(5, rot.gx - 38)}%, rgba(255,80,170,0.32) ${rot.gx - 18}%, rgba(255,230,90,0.38) ${rot.gx - 4}%, rgba(75,245,175,0.34) ${rot.gx + 10}%, rgba(70,175,255,0.32) ${rot.gx + 22}%, transparent ${Math.min(98, rot.gx + 40)}%)`,
                    }}
                  />

                  {/* Ornate Gold Corner Filigrees */}
                  <CornerFiligree className="absolute left-1 top-1 z-20" />
                  <CornerFiligree className="absolute right-1 top-1 z-20 scale-x-[-1]" />
                  <CornerFiligree className="absolute left-1 bottom-1 z-20 scale-y-[-1]" />
                  <CornerFiligree className="absolute right-1 bottom-1 z-20 scale-[-1]" />

                  {/* 1. Top Cream Name Banner Ribbon */}
                  <div className="relative z-10 mx-2 mt-0.5 flex items-center justify-center">
                    <div className="relative w-full rounded-full border-2 border-[#D4AA4E] bg-[#F5EDE0] py-1.5 px-6 text-center shadow-[0_2px_6px_rgba(0,0,0,0.28),inset_0_1px_0_#fff]">
                      <span className="block text-[17px] sm:text-[18px] font-bold tracking-tight text-[#1E1715]">
                        {PROFILE.name}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setFlipped(true);
                        }}
                        title="Flip card"
                        className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-5 w-5 items-center justify-center rounded-full text-[#7C5B20] hover:bg-[#D4AA4E]/20 transition"
                      >
                        <RotateCw className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  {/* 2. Wide Framed Full-Color Portrait Box */}
                  <div className="relative z-10 mx-1 mt-2 h-[178px] sm:h-[192px] overflow-hidden rounded-[6px] border-2 border-[#D7AD50] shadow-[inset_0_0_24px_rgba(0,0,0,0.45),0_2px_6px_rgba(0,0,0,0.3)]">
                    {/* Studio Backdrop inside Portrait Frame */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 35%, #5D4B43 0%, #312622 62%, #191311 100%)',
                      }}
                    />
                    <img
                      src={PROFILE.avatarUrl}
                      alt={PROFILE.name}
                      className="relative z-10 h-full w-full object-contain object-bottom scale-[1.08] contrast-[1.05]"
                    />
                    {/* Prismatic Rainbow Streak over Portrait Right Edge */}
                    <div
                      className="pointer-events-none absolute inset-0 z-20 opacity-65 mix-blend-screen"
                      style={{
                        background: `linear-gradient(122deg, transparent ${Math.max(15, rot.gx - 22)}%, rgba(255,105,180,0.28) ${rot.gx - 6}%, rgba(255,220,85,0.34) ${rot.gx + 5}%, rgba(90,235,165,0.28) ${rot.gx + 16}%, transparent ${Math.min(95, rot.gx + 34)}%)`,
                      }}
                    />
                  </div>

                  {/* 3. Thin Cream Accent Strip */}
                  <div className="relative z-10 mx-1 mt-2 h-[14px] rounded-full border border-[#D4AA4E] bg-[#F5EDE0]/95 shadow-sm flex items-center justify-center">
                    <span className="text-[8px] font-mono-label tracking-[0.22em] text-[#5B4539]">
                      FULL-STACK · AI ARCHITECT
                    </span>
                  </div>

                  {/* 4. Ornate Stats Box with Diamond Pips & Center Ornament */}
                  <div className="relative z-10 mx-1 mt-2 flex-1 rounded-[8px] border-[1.5px] border-[#DFB95E] bg-gradient-to-b from-white/15 to-black/10 px-4 py-2.5 flex flex-col justify-center shadow-[inset_0_1px_0_rgba(255,245,210,0.35)]">
                    <div className="space-y-1.5">
                      {ABILITY_CARD_STATS.slice(0, 2).map((stat) => (
                        <div key={stat.label} className="flex items-center justify-between gap-2 text-[11px] sm:text-[12px]">
                          <span className="font-semibold text-[#1B1413] truncate w-[124px]">
                            {stat.label}
                          </span>
                          <div className="flex items-center gap-[3px]">
                            {Array.from({ length: 10 }).map((_, idx) => {
                              const filled = idx < Math.round(stat.diamonds);
                              return (
                                <span
                                  key={idx}
                                  className={`h-[5.5px] w-[5.5px] rounded-full border ${
                                    filled
                                      ? 'border-[#1E1615] bg-[#1E1615]'
                                      : 'border-[#3A2B29]/45 bg-transparent'
                                  }`}
                                />
                              );
                            })}
                          </div>
                          <span className="font-bold tabular-nums text-[#1B1413] w-6 text-right">
                            {stat.score}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Centered Gold Filigree Divider */}
                    <div className="my-2 flex items-center gap-2">
                      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#E5C169] to-[#E5C169]" />
                      <span className="h-2 w-2 rotate-45 border border-[#FCE8A6] bg-[#C6983C]" />
                      <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#E5C169] to-[#E5C169]" />
                    </div>

                    <div className="space-y-1.5">
                      {ABILITY_CARD_STATS.slice(2, 4).map((stat) => (
                        <div key={stat.label} className="flex items-center justify-between gap-2 text-[11px] sm:text-[12px]">
                          <span className="font-semibold text-[#1B1413] truncate w-[124px]">
                            {stat.label}
                          </span>
                          <div className="flex items-center gap-[3px]">
                            {Array.from({ length: 10 }).map((_, idx) => {
                              const filled = idx < Math.round(stat.diamonds);
                              return (
                                <span
                                  key={idx}
                                  className={`h-[5.5px] w-[5.5px] rounded-full border ${
                                    filled
                                      ? 'border-[#1E1615] bg-[#1E1615]'
                                      : 'border-[#3A2B29]/45 bg-transparent'
                                  }`}
                                />
                              );
                            })}
                          </div>
                          <span className="font-bold tabular-nums text-[#1B1413] w-6 text-right">
                            {stat.score}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 5. Bottom Cream Metadata Strip */}
                  <div className="relative z-10 mx-1 mt-2 mb-0.5 grid grid-cols-3 gap-1.5 rounded-full border border-[#D4AA4E] bg-[#F5EDE0] px-3 py-1.5 text-center shadow-sm">
                    <div className="text-[9.5px] leading-tight text-[#5B4539] truncate">
                      <span className="opacity-70">based </span>
                      <strong className="font-bold text-[#1E1715]">India</strong>
                    </div>
                    <div className="text-[9.5px] leading-tight text-[#5B4539] truncate border-x border-[#D4AA4E]/45 px-1">
                      <span className="opacity-70">works </span>
                      <strong className="font-bold text-[#1E1715]">8+ Live</strong>
                    </div>
                    <div className="text-[9.5px] leading-tight text-[#5B4539] truncate">
                      <span className="opacity-70">award </span>
                      <strong className="font-bold text-[#1E1715]">#1 Kaushal</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* BACK FACE */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  background:
                    'linear-gradient(135deg, #F6E299 0%, #C6983C 22%, #F9E59A 48%, #9D6F20 75%, #E7C266 100%)',
                }}
                className="absolute inset-0 rounded-[18px] p-[6px] shadow-[0_24px_70px_rgba(0,0,0,0.75)]"
              >
                <div
                  style={{
                    background:
                      'linear-gradient(160deg, #4B383E 0%, #2D2125 55%, #1D1518 100%)',
                  }}
                  className="relative h-full w-full overflow-hidden rounded-[13px] border border-[#FCE8A6]/70 p-5 flex flex-col justify-between text-[#F5EDE0]"
                >
                  <CornerFiligree className="absolute left-1 top-1" />
                  <CornerFiligree className="absolute right-1 top-1 scale-x-[-1]" />
                  <CornerFiligree className="absolute left-1 bottom-1 scale-y-[-1]" />
                  <CornerFiligree className="absolute right-1 bottom-1 scale-[-1]" />

                  <div className="relative z-10 flex items-center justify-between pt-1">
                    <span className="text-[10px] font-mono-label text-[#E8C978]">
                      VERIFIED CREDENTIALS
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFlipped(false);
                      }}
                      className="rounded-full border border-[#E8C978]/50 px-2.5 py-0.5 text-[10px] font-mono-label text-[#F5EDE0]"
                    >
                      FRONT
                    </button>
                  </div>

                  <div className="relative z-10 space-y-2.5 text-xs my-auto">
                    <div className="rounded-lg border border-[#E8C978]/35 bg-black/25 p-3">
                      <div className="text-[9px] font-mono-label text-[#D7B98A]">EXPERIENCE &amp; EDUCATION</div>
                      <div className="mt-1 font-semibold text-[#F5EDE0]">
                        Web Dev Intern · InAmigos Foundation
                      </div>
                      <div className="text-[11px] text-[#D7C6CA]">
                        BCA in Cyber Security (Expected 2027)
                      </div>
                    </div>

                    <div className="rounded-lg border border-[#E8C978]/35 bg-black/25 p-3">
                      <div className="text-[9px] font-mono-label text-[#D7B98A]">HONORS</div>
                      <ul className="mt-1 space-y-1 text-[11px] text-[#EFE2E5]">
                        <li>• 1st Prize — KAUSHAL 2026 AI in Agriculture</li>
                        <li>• National Finalist — MY Bharat Budget Quest</li>
                        <li>• Best NSS Volunteer Award (2026)</li>
                      </ul>
                    </div>

                    <div className="rounded-lg border border-[#E8C978]/35 bg-black/25 p-3">
                      <div className="text-[9px] font-mono-label text-[#D7B98A]">CERTIFICATIONS</div>
                      <ul className="mt-1 space-y-1 text-[11px] text-[#EFE2E5]">
                        {CERTIFICATIONS.map((c) => (
                          <li key={c.title} className="truncate">
                            • {c.title}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="relative z-10 text-center text-[10px] font-mono-label text-[#D7B98A]">
                    github.com/{PROFILE.githubHandle}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Hint */}
      <div className="relative z-10 text-center text-[11px] font-mono-label tracking-[0.18em] text-[#B6A79D]">
        HOVER TO TILT · DRAG TO ROTATE · DOUBLE-CLICK TO FLIP
      </div>
    </div>
  );
};
