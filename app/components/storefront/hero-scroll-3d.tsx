"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { ShieldCheck, Sparkles } from "lucide-react";

/**
 * High-Precision Calligraphic SVG Path for Italic "MS" (viewBox 1000 x 500)
 */
const HAUTE_COUTURE_MS_PATH =
  "M 0 320 C 120 320, 210 320, 290 330 C 315 332, 348 165, 368 138 C 382 120, 405 265, 422 285 C 438 265, 475 120, 495 138 C 512 155, 515 315, 535 330 C 552 342, 565 305, 582 315 C 605 358, 688 355, 692 290 C 696 235, 582 215, 588 165 C 594 115, 675 112, 698 155 C 712 178, 840 155, 1000 155";

export function HeroScroll3D() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hiddenSvgPathRef = useRef<SVGPathElement>(null);
  const brandTitleWrapRef = useRef<HTMLDivElement>(null);
  const luxeWindowRef = useRef<HTMLDivElement>(null);
  const luxeCaptionRef = useRef<HTMLDivElement>(null);

  const introDrawRef = useRef<{ progress: number }>({ progress: 0 });
  const scrollProgressRef = useRef<number>(0);
  const pointerRef = useRef<{ x: number; y: number; sx: number; sy: number }>({
    x: 0,
    y: 0,
    sx: 0,
    sy: 0,
  });

  const [activeCheckpoint, setActiveCheckpoint] = useState<number>(1);
  const [luxeBannerSrc, setLuxeBannerSrc] = useState("/silver_home_banner_2.webp");

  useEffect(() => {
    const canvas = canvasRef.current;
    const svgPath = hiddenSvgPathRef.current;
    if (!canvas || !svgPath) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;

    // Pre-sample 420 high-precision points from the Calligraphic "MS" SVG path
    const totalLen = svgPath.getTotalLength();
    const sampledMS: Array<{ nx: number; ny: number }> = Array.from(
      { length: 420 },
      (_, i) => {
        const pt = svgPath.getPointAtLength((i / 419) * totalLen);
        return {
          nx: pt.x / 1000,
          ny: pt.y / 500,
        };
      }
    );

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const onMouseMove = (e: MouseEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    // Helper: Draw a 4-point diamond star glint on a metallic filament
    const drawDiamondStar = (
      x: number,
      y: number,
      radius: number,
      alpha: number,
      warm: boolean
    ) => {
      if (alpha <= 0.02) return;
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      ctx.moveTo(0, -radius * 2.4);
      ctx.quadraticCurveTo(0, 0, radius * 2.4, 0);
      ctx.quadraticCurveTo(0, 0, 0, radius * 2.4);
      ctx.quadraticCurveTo(0, 0, -radius * 2.4, 0);
      ctx.quadraticCurveTo(0, 0, 0, -radius * 2.4);
      ctx.closePath();
      ctx.fillStyle = warm
        ? `rgba(229, 211, 179, ${alpha.toFixed(3)})`
        : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
      ctx.fill();
      ctx.restore();
    };

    const renderFrame = (time: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const timeSec = time * 0.001;
      const drawP = introDrawRef.current.progress;
      const p = scrollProgressRef.current;

      // Smooth cursor damping for subtle 3D parallax
      pointerRef.current.sx +=
        (pointerRef.current.x - pointerRef.current.sx) * 0.05;
      pointerRef.current.sy +=
        (pointerRef.current.y - pointerRef.current.sy) * 0.05;
      const mx = pointerRef.current.sx;
      const my = pointerRef.current.sy;

      if (p > 0.82) {
        animId = requestAnimationFrame(renderFrame);
        return;
      }

      const cx = w * 0.5;
      const cy = h * 0.5;

      // Timeline math mapped to the 4 UX Checkpoints
      const msCollapse = Math.min(1, Math.max(0, (p - 0.02) / 0.16));
      const meetProgress = Math.min(1, Math.max(0, (p - 0.05) / 0.32));
      const collapseToSeam = Math.min(1, Math.max(0, (p - 0.64) / 0.1));
      const fadeOut = 1 - Math.min(1, Math.max(0, (p - 0.73) / 0.08));

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // =========================================================================
      // 1. 3D BILATERAL FILIGREE LOOM & ORBITAL HALO CROWN
      //    Threads shoot from Left & Right edges and weave into a 3D perspective
      //    halo framing "miso by Sonia" rather than flat horizontal sine waves.
      // =========================================================================
      if (meetProgress > 0.005 && fadeOut > 0.01) {
        const pairs = 18;
        const segs = 84;
        const haloRadiusX = Math.min(w * 0.34, 460);
        const haloRadiusY = Math.min(h * 0.28, 230);

        for (let i = 0; i < pairs; i++) {
          const norm = i / (pairs - 1) - 0.5; // -0.5 to 0.5
          const pairDelay = (i / pairs) * 0.22;
          const localMeet = Math.min(
            1,
            Math.max(0, (meetProgress - pairDelay) / (1 - pairDelay))
          );

          if (localMeet <= 0.01) continue;

          const reach = 1 - Math.pow(1 - localMeet, 3);
          const isChampagne = i % 3 === 0;
          const isHeroFilament = i % 3 === 0;

          // Upper half of threads arch above "miso", lower half arch below "miso"
          // so the center typography sits inside a clean 3D woven diamond/halo!
          const bandSign = norm >= 0 ? 1 : -1;
          const bandIndex = Math.abs(norm) * 2; // 0 to 1

          for (let side = -1; side <= 1; side += 2) {
            const startX = side === -1 ? 0 : w;
            const currentEndX = side === -1 ? cx * reach : w - cx * reach;

            // Edge anchor tightly pinched near outer wings, fanning gracefully
            const edgeY =
              cy +
              norm * h * 0.62 +
              Math.sin(timeSec * 0.8 + i) * 10;

            // Center docking point forms the top and bottom crown of the 3D Halo
            const crownArchY =
              cy +
              bandSign *
                (haloRadiusY * (0.48 + bandIndex * 0.58) +
                  Math.cos(i * 0.9 + timeSec * 0.9) * 14) +
              my * 16;

            const pts: { x: number; y: number }[] = [];

            for (let s = 0; s <= segs; s++) {
              const u = s / segs; // 0 at screen edge, 1 at center nexus
              const px = startX + (currentEndX - startX) * u;

              // Smooth S-curve interpolation from outer edge into the central halo arch
              const smoothU = u * u * (3 - 2 * u);
              const envelope = Math.sin(u * Math.PI);

              // Subtle 3D twisted chain-link harmonic (not a wide screen-filling wave)
              const twistHarmonic =
                Math.sin(u * Math.PI * 3 - timeSec * 1.6 + i * 0.7 * side) *
                (14 + bandIndex * 12) *
                envelope;

              // Bow outward around the letters as u approaches 0.65..1.0
              const haloBulge =
                bandSign *
                Math.sin(Math.pow(u, 1.2) * Math.PI * 0.85) *
                (haloRadiusY * 0.38) *
                (1 - bandIndex * 0.35);

              const rawY =
                edgeY * (1 - smoothU) +
                crownArchY * smoothU +
                twistHarmonic +
                haloBulge;

              // Collapse all filaments into the single laser seam (cy) at Stage 4
              const py = rawY * (1 - collapseToSeam) + cy * collapseToSeam;
              pts.push({ x: px, y: py });
            }

            const baseAlpha = isHeroFilament ? 0.58 : 0.24;
            const alpha = baseAlpha * localMeet * fadeOut;

            // PASS 1: Soft Metallic Halo on Primary Filaments
            if (isHeroFilament) {
              ctx.beginPath();
              pts.forEach((pt, idx) =>
                idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)
              );
              ctx.strokeStyle = isChampagne
                ? `rgba(229, 211, 179, ${(alpha * 0.22).toFixed(3)})`
                : `rgba(255, 255, 255, ${(alpha * 0.16).toFixed(3)})`;
              ctx.lineWidth = 4.2;
              ctx.lineCap = "round";
              ctx.stroke();
            }

            // PASS 2: Crisp Spun-Silver / Champagne Core
            ctx.beginPath();
            pts.forEach((pt, idx) =>
              idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)
            );
            if (isChampagne) {
              ctx.strokeStyle = `rgba(229, 211, 179, ${alpha.toFixed(3)})`;
            } else if (i % 3 === 1) {
              ctx.strokeStyle = `rgba(255, 255, 255, ${(alpha * 0.95).toFixed(3)})`;
            } else {
              ctx.strokeStyle = `rgba(190, 200, 220, ${(alpha * 0.78).toFixed(3)})`;
            }
            ctx.lineWidth = isHeroFilament ? 1.45 : 0.75;
            ctx.stroke();

            // Traveling Specular Light Bead racing from edge to center
            // if (isHeroFilament && pts.length > 10) {
            //   const pulsePos = (timeSec * 0.38 + i * 0.17) % 1;
            //   const pulseIdx = Math.min(
            //     pts.length - 1,
            //     Math.floor(pulsePos * pts.length)
            //   );
            //   const bead = pts[pulseIdx];
            //   if (bead) {
            //     drawDiamondStar(
            //       bead.x,
            //       bead.y,
            //       2.8,
            //       alpha * 0.85,
            //       isChampagne
            //     );
            //   }
            // }

            // Center Nexus Star when Left & Right threads lock together
            // if (side === 1 && reach > 0.94 && collapseToSeam < 0.85 && isHeroFilament) {
            //   const tip = pts[pts.length - 1];
            //   if (tip) {
            //     drawDiamondStar(
            //       tip.x,
            //       tip.y,
            //       3.4,
            //       ((reach - 0.94) / 0.06) * 0.75 * fadeOut,
            //       true
            //     );
            //   }
            // }
          }
        }

        // Subtle 3D Equatorial Jewelry Ring framing "miso by Sonia" in the background
        if (meetProgress > 0.35 && collapseToSeam < 0.9) {
          const ringAlpha =
            Math.min(1, (meetProgress - 0.35) / 0.4) *
            (1 - collapseToSeam) *
            fadeOut *
            0.32;

          for (let rIdx = 0; rIdx < 2; rIdx++) {
            ctx.beginPath();
            const tilt = (rIdx === 0 ? 1 : -1) * 0.16 + my * 0.08;
            for (let a = 0; a <= 120; a++) {
              const theta = (a / 120) * Math.PI * 2 + timeSec * 0.25;
              const rx = Math.cos(theta) * (haloRadiusX * (1.05 + rIdx * 0.12));
              const ry = Math.sin(theta) * (haloRadiusY * (0.72 + rIdx * 0.1));

              const px = cx + rx * Math.cos(tilt) - ry * Math.sin(tilt) + mx * 14;
              const py =
                (cy + rx * Math.sin(tilt) + ry * Math.cos(tilt)) *
                  (1 - collapseToSeam) +
                cy * collapseToSeam;

              if (a === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.strokeStyle =
              rIdx === 0
                ? `rgba(229, 211, 179, ${ringAlpha.toFixed(3)})`
                : `rgba(255, 255, 255, ${(ringAlpha * 0.7).toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }
      }

      // =========================================================================
      // 2. CALLIGRAPHIC ITALIC "MS" (4-Pass 3D Tubular Liquid-Silver Wire)
      // =========================================================================
      if (drawP > 0.005 && fadeOut > 0.01) {
        const totalPts = sampledMS.length;
        const maxIdx = Math.max(2, Math.floor(totalPts * drawP));

        const boxW = Math.min(w, 1150);
        const boxH = Math.min(h * 0.72, 460);
        const offsetX = (w - boxW) * 0.5;
        const offsetY = (h - boxH) * 0.5;

        const msCoords: { x: number; y: number }[] = [];

        for (let i = 0; i < maxIdx; i++) {
          const tNorm = i / (totalPts - 1);
          const pt = sampledMS[i];

          let x0 = offsetX + pt.nx * boxW;
          if (i === 0) x0 = 0;
          if (i === totalPts - 1) x0 = w;
          const y0 = offsetY + pt.ny * boxH;

          // Subtle breathing + cursor parallax on the calligraphic MS
          const breath =
            Math.sin(tNorm * Math.PI * 4 + timeSec * 1.6) *
            2.5 *
            (1 - msCollapse);

          const flatX = tNorm * w;
          const flatY =
            cy +
            Math.sin(tNorm * Math.PI * 2 + timeSec) *
              14 *
              (1 - collapseToSeam);

          const x = x0 * (1 - msCollapse) + flatX * msCollapse;
          const y = (y0 + breath) * (1 - msCollapse) + flatY * msCollapse;

          msCoords.push({ x, y });
        }

        const msAlpha =
          (1 - msCollapse * 0.78 + collapseToSeam * 0.78) * fadeOut;

        if (msCoords.length > 1) {
          const grad = ctx.createLinearGradient(0, 0, w, 0);
          grad.addColorStop(
            0,
            `rgba(229, 211, 179, ${(0.18 * msAlpha).toFixed(3)})`
          );
          grad.addColorStop(
            0.24,
            `rgba(255, 255, 255, ${(0.98 * msAlpha).toFixed(3)})`
          );
          grad.addColorStop(
            0.5,
            `rgba(229, 211, 179, ${msAlpha.toFixed(3)})`
          );
          grad.addColorStop(
            0.76,
            `rgba(255, 255, 255, ${(0.98 * msAlpha).toFixed(3)})`
          );
          grad.addColorStop(
            1,
            `rgba(229, 211, 179, ${(0.18 * msAlpha).toFixed(3)})`
          );

          // PASS 1: Wide Soft Champagne Ambient Bloom
          ctx.beginPath();
          msCoords.forEach((pt, idx) =>
            idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)
          );
          ctx.strokeStyle = `rgba(229, 211, 179, ${(0.16 * msAlpha).toFixed(3)})`;
          ctx.lineWidth = 10 * (1 - msCollapse * 0.5);
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.stroke();

          // PASS 2: Brushed Sterling Mid-Halo
          ctx.beginPath();
          msCoords.forEach((pt, idx) =>
            idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)
          );
          ctx.strokeStyle = `rgba(229, 211, 179, ${(0.38 * msAlpha).toFixed(3)})`;
          ctx.lineWidth = 4.2 * (1 - msCollapse * 0.4);
          ctx.stroke();

          // PASS 3: Primary Metallic Gradient Core
          ctx.beginPath();
          msCoords.forEach((pt, idx) =>
            idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)
          );
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2.3 - msCollapse * 0.8 + collapseToSeam * 0.8;
          ctx.stroke();

          // PASS 4: Razor-Sharp White Specular Top Ridge
          ctx.beginPath();
          msCoords.forEach((pt, idx) =>
            idx === 0
              ? ctx.moveTo(pt.x, pt.y - 0.7)
              : ctx.lineTo(pt.x, pt.y - 0.7)
          );
          ctx.strokeStyle = `rgba(255, 255, 255, ${(0.85 * msAlpha).toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();

          // Live Diamond Spark at the Drawing Tip or Shimmering along the MS Monogram
          // const tipPt = msCoords[msCoords.length - 1];
          // if (drawP < 0.995 && tipPt) {
          //   drawDiamondStar(tipPt.x, tipPt.y, 6.2, msAlpha, false);
          // } else if (msCollapse < 0.3) {
          //   const shimmerIdx = Math.floor(
          //     ((timeSec * 0.22) % 1) * (msCoords.length - 1)
          //   );
          //   const sPt = msCoords[shimmerIdx];
          //   if (sPt) {
          //     drawDiamondStar(
          //       sPt.x,
          //       sPt.y,
          //       4.5,
          //       msAlpha * (1 - msCollapse * 3),
          //       true
          //     );
          //   }
          // }
        }
      }

      ctx.restore();
      animId = requestAnimationFrame(renderFrame);
    };

    animId = requestAnimationFrame(renderFrame);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  useGSAP(
    () => {
      if (!wrapperRef.current) return;

      // 1. Slow 4.0s draw of the Calligraphic "MS" on the 100% blank screen
      gsap.fromTo(
        introDrawRef.current,
        { progress: 0 },
        {
          progress: 1,
          duration: 4.0,
          ease: "power2.inOut",
        }
      );

      const charM = wrapperRef.current.querySelector(".char-m");
      const charI = wrapperRef.current.querySelector(".char-i");
      const charS = wrapperRef.current.querySelector(".char-s");
      const charO = wrapperRef.current.querySelector(".char-o");
      const soniaChars = wrapperRef.current.querySelectorAll(".flow-subchar");
      const statementBadge =
        wrapperRef.current.querySelector(".flow-statement");

      gsap.set(brandTitleWrapRef.current, { autoAlpha: 0 });

      gsap.set(charM, {
        opacity: 0,
        x: -220,
        y: 20,
        rotateY: -85,
        scale: 0.65,
        filter: "blur(12px)",
      });
      gsap.set(charI, {
        opacity: 0,
        x: 0,
        y: -190,
        scaleY: 2.3,
        rotateX: 75,
        filter: "blur(12px)",
      });
      gsap.set(charS, {
        opacity: 0,
        x: 0,
        y: 190,
        rotateZ: -42,
        scale: 0.35,
        filter: "blur(12px)",
      });
      gsap.set(charO, {
        opacity: 0,
        x: 220,
        y: -20,
        rotateY: 85,
        scale: 1.75,
        filter: "blur(12px)",
      });

      gsap.set(soniaChars, {
        opacity: 0,
        y: 28,
        scale: 0.85,
        filter: "blur(8px)",
      });

      if (statementBadge) {
        gsap.set(statementBadge, { opacity: 0, y: -20, filter: "blur(6px)" });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top top",
          end: "+=500%",
          pin: true,
          scrub: 1.3,
          snap: {
            snapTo: [0, 0.48, 0.96],
            duration: { min: 0.35, max: 0.85 },
            delay: 0.06,
            ease: "power3.inOut",
          },
          onUpdate: (self) => {
            const p = self.progress;
            scrollProgressRef.current = p;
            if (p < 0.08) setActiveCheckpoint(1);
            else if (p < 0.38) setActiveCheckpoint(2);
            else if (p < 0.68) setActiveCheckpoint(3);
            else setActiveCheckpoint(4);
          },
        },
      });

      tl.to(
        brandTitleWrapRef.current,
        { autoAlpha: 1, duration: 0.01 },
        0.07
      )
        .to(
          charM,
          {
            opacity: 1,
            x: 0,
            y: 0,
            rotateY: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.08,
            ease: "expo.out",
          },
          0.08
        )
        .to(
          charI,
          {
            opacity: 1,
            x: 0,
            y: 0,
            scaleY: 1,
            rotateX: 0,
            filter: "blur(0px)",
            duration: 0.08,
            ease: "back.out(1.4)",
          },
          0.14
        )
        .to(
          charS,
          {
            opacity: 1,
            x: 0,
            y: 0,
            rotateZ: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.08,
            ease: "expo.out",
          },
          0.2
        )
        .to(
          charO,
          {
            opacity: 1,
            x: 0,
            y: 0,
            rotateY: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.08,
            ease: "expo.out",
          },
          0.26
        )
        .to(
          soniaChars,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            stagger: 0.012,
            duration: 0.08,
            ease: "power3.out",
          },
          0.32
        )
        .to(
          statementBadge,
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.08,
            ease: "power3.out",
          },
          0.34
        )
        .to(
          brandTitleWrapRef.current,
          {
            scaleY: 0.08,
            scaleX: 1.15,
            autoAlpha: 0,
            filter: "blur(12px)",
            duration: 0.09,
            ease: "power2.inOut",
          },
          0.62
        )
        .fromTo(
          luxeWindowRef.current,
          {
            height: "2px",
            width: "75vw",
            opacity: 0,
          },
          {
            height: "2px",
            width: "90vw",
            opacity: 1,
            duration: 0.03,
            ease: "none",
          },
          0.69
        )
        .to(
          luxeWindowRef.current,
          {
            height: "90vh",
            width: "95vw",
            duration: 0.22,
            ease: "power3.inOut",
          },
          0.72
        )
        .fromTo(
          luxeCaptionRef.current,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.1, ease: "power3.out" },
          0.88
        );
    },
    { scope: wrapperRef }
  );

  const bySoniaChars = "by Sonia".split("");

  return (
    <section
      ref={wrapperRef}
      id="miso-luxe-walkthrough"
      className="relative h-screen w-full overflow-hidden bg-[#050508] select-none"
    >
      {/* Subtle Center Radial Spotlight */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(229,211,179,0.08)_0%,transparent_65%)]" />

      {/* Hidden SVG Reference Path */}
      <svg
        width="0"
        height="0"
        viewBox="0 0 1000 500"
        className="pointer-events-none absolute opacity-0"
        aria-hidden="true"
      >
        <path ref={hiddenSvgPathRef} d={HAUTE_COUTURE_MS_PATH} fill="none" />
      </svg>

      {/* Multi-Pass 3D Liquid-Silver Filigree Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-10 block"
      />

      {/* =========================================================
          FINAL LOOK SCREEN: 4 DISTINCT LETTER ANIMATIONS ("m-i-s-o")
         ========================================================= */}
      <div
        ref={brandTitleWrapRef}
        style={{ perspective: "1100px", visibility: "hidden", opacity: 0 }}
        className="pointer-events-none relative z-20 flex h-full w-full flex-col items-center justify-center px-4 text-center"
      >
        <div className="flow-statement mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#09090F]/80 backdrop-blur-xl px-4 py-1.5 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.34em] text-[#E5D3B3] shadow-lg">
          <Sparkles className="w-3 h-3" />
          <span>925 STERLING SILVER • MODERN HEIRLOOMS</span>
        </div>

        <h1
          aria-label="miso"
          className="flex items-baseline justify-center text-[23vw] sm:text-[16vw] md:text-[13.5vw] font-black tracking-[-0.05em] lowercase leading-[0.84] drop-shadow-[0_25px_60px_rgba(0,0,0,0.95)]"
        >
          <span className="char-m text-liquid-silver inline-block will-change-transform">
            m
          </span>
          <span className="char-i text-liquid-silver inline-block will-change-transform">
            i
          </span>
          <span className="char-s text-liquid-silver inline-block will-change-transform">
            s
          </span>
          <span className="char-o text-liquid-silver inline-block will-change-transform">
            o
          </span>
        </h1>

        <div
          aria-label="by Sonia"
          className="mt-3 flex items-center justify-center text-xs sm:text-base md:text-lg font-serif italic font-light text-[#E5D3B3]/90"
        >
          {bySoniaChars.map((char, idx) => (
            <span
              key={idx}
              className="flow-subchar inline-block tracking-[0.32em] will-change-transform"
            >
              {char === " " ? "\u00A0\u00A0" : char}
            </span>
          ))}
        </div>
      </div>

      {/* =========================================================
          UX CHECKPOINT PROGRESS INDICATOR
         ========================================================= */}
      <div
        className={`pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 rounded-full border border-white/12 bg-[#08080D]/85 backdrop-blur-xl px-4 py-1.5 transition-opacity duration-500 ${
          activeCheckpoint > 1 && activeCheckpoint < 4
            ? "opacity-100"
            : "opacity-0"
        }`}
      >
        {[
          { id: 1, label: "01 MS" },
          { id: 2, label: "02 WEAVE" },
          { id: 3, label: "03 MISO BY SONIA" },
          { id: 4, label: "04 LUXE" },
        ].map((cp) => (
          <div key={cp.id} className="flex items-center gap-1.5">
            <span
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeCheckpoint === cp.id
                  ? "w-5 bg-[#E5D3B3]"
                  : "w-1.5 bg-white/25"
              }`}
            />
            {activeCheckpoint === cp.id && (
              <span className="text-[9px] font-mono uppercase tracking-[0.22em] text-[#E5D3B3]">
                {cp.label}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* =========================================================
          STAGE 4: CENTER-THREAD SCREEN OPENING REVEAL OF MISO LUXE
         ========================================================= */}
      <div
        ref={luxeWindowRef}
        style={{ height: "0px", width: "75vw" }}
        className="pointer-events-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 overflow-hidden rounded-3xl border-y border-[#E5D3B3]/80 border-x border-white/15 shadow-[0_0_50px_rgba(229,211,179,0.28)] opacity-0"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95vw] h-[90vh]">
          <img
            src={luxeBannerSrc}
            onError={() =>
              setLuxeBannerSrc(
                "https://misobysonia.com/cdn/shop/files/silver_home_banner_2.webp?v=1739273197&width=2000"
              )
            }
            alt="Miso Luxe 925 Sterling Silver"
            className="h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-black/35" />
        </div>

        <div className="absolute top-6 left-6 right-6 z-10 flex items-center justify-between">
          <span className="miso-glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[10px] font-mono uppercase tracking-[0.22em] text-white">
            <ShieldCheck className="w-3.5 h-3.5 text-[#E5D3B3]" />
            925 STERLING SILVER ARCHIVE
          </span>
        </div>

        <div
          ref={luxeCaptionRef}
          className="absolute bottom-6 left-6 right-6 z-10 rounded-2xl miso-glass p-4 sm:px-7 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="text-center sm:text-left">
            <p className="text-[10px] font-mono uppercase tracking-[0.28em] text-[#E5D3B3]">
              MISO LUXE • CERTIFIED 92.5% SILVER
            </p>
            <p className="text-xs sm:text-sm text-zinc-200 mt-0.5 font-light">
              Handcrafted pieces shipped with a physical Certificate of Authenticity.
            </p>
          </div>

          <a
            href="#section-925-silver"
            className="rounded-full bg-[#E5D3B3] hover:bg-white text-black px-6 py-2.5 text-xs font-extrabold uppercase tracking-[0.2em] transition shrink-0"
          >
            Explore Collection →
          </a>
        </div>
      </div>
    </section>
  );
}
