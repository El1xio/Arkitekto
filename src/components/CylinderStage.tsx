import React, { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowUpRight, Images } from 'lucide-react';
import type { ArchitecturalEra } from '../data/eras';

interface CylinderStageProps {
  eras: ArchitecturalEra[];
  targetIndex: number;
  externalPosRef: React.MutableRefObject<number | null>;
  isExternalDraggingRef: React.MutableRefObject<boolean>;
  onPosChange: (pos: number, velocity: number) => void;
  onActiveIndexChange: (index: number) => void;
  onOpenMoodboard: (era: ArchitecturalEra) => void;
}

export const CylinderStage: React.FC<CylinderStageProps> = ({
  eras,
  targetIndex,
  externalPosRef,
  isExternalDraggingRef,
  onPosChange,
  onActiveIndexChange,
  onOpenMoodboard,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const topRulerRef = useRef<SVGGElement>(null);
  const bottomRulerRef = useRef<SVGGElement>(null);

  const currentPosRef = useRef<number>(targetIndex);
  const targetPosRef = useRef<number>(targetIndex);
  const velocityRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const lastPointerXRef = useRef<number>(0);
  const lastPointerTimeRef = useRef<number>(0);
  const dragDistanceRef = useRef<number>(0);
  const lastReportedIndexRef = useRef<number>(targetIndex);
  const wheelSnapTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number>(0);

  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );
  const [draggingCursor, setDraggingCursor] = useState(false);

  const maxIndex = eras.length - 1;

  useEffect(() => {
    if (!isDraggingRef.current && !isExternalDraggingRef.current) {
      targetPosRef.current = targetIndex;
    }
  }, [targetIndex, isExternalDraggingRef]);

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const clampPos = useCallback(
    (v: number) => Math.max(0, Math.min(maxIndex, v)),
    [maxIndex]
  );

  // Exact 5-card concave cylinder composition:
  //   delta = 0  -> Main center (sharp, front, upright)
  //   delta = ±1 -> 2 inner flanking cards ("flou à net", slight angle & mild blur)
  //   delta = ±2 -> 2 outer side cards ("déformés et flous", pronounced cylindrical warp & strong blur)
  useEffect(() => {
    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (isExternalDraggingRef.current && externalPosRef.current !== null) {
        const extTarget = clampPos(externalPosRef.current);
        const prev = currentPosRef.current;
        currentPosRef.current += (extTarget - currentPosRef.current) * 0.28;
        velocityRef.current = ((currentPosRef.current - prev) / Math.max(dt, 0.008)) * 0.018;
        targetPosRef.current = extTarget;
      } else {
        const prev = currentPosRef.current;
        const stiffness = isDraggingRef.current ? 0.32 : 0.11;
        const diff = targetPosRef.current - currentPosRef.current;
        currentPosRef.current += diff * (1 - Math.pow(1 - stiffness, dt * 60));

        if (!isDraggingRef.current) {
          const instantVel = ((currentPosRef.current - prev) / Math.max(dt, 0.008)) * 0.018;
          velocityRef.current += (instantVel - velocityRef.current) * 0.25;
        }
      }

      const pos = currentPosRef.current;
      const vel = velocityRef.current;

      const rulerShift = -pos * 84;
      if (topRulerRef.current) {
        topRulerRef.current.setAttribute('transform', `translate(${rulerShift.toFixed(1)}, 0)`);
      }
      if (bottomRulerRef.current) {
        bottomRulerRef.current.setAttribute('transform', `translate(${rulerShift.toFixed(1)}, 0)`);
      }

      const velocityTilt = Math.max(-8, Math.min(8, vel * 20));
      const dynamicMotionBlur = Math.min(Math.abs(vel) * 28, 5.5);

      // Spacing calibrated so ALL 5 cards (center + 2 inner + 2 outer) are visible on screen
      const innerX = Math.max(210, Math.min(365, viewportWidth * 0.245));
      const outerX = Math.max(360, Math.min(640, viewportWidth * 0.435));

      for (let i = 0; i < eras.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const delta = i - pos;
        const absDelta = Math.abs(delta);

        // Show exactly 5 cards around center (smooth fade out beyond 2.4 -> 2.75)
        if (absDelta > 2.75) {
          el.style.visibility = 'hidden';
          el.style.pointerEvents = 'none';
          continue;
        }

        el.style.visibility = 'visible';
        el.style.pointerEvents = absDelta < 2.25 ? 'auto' : 'none';

        const sign = Math.sign(delta);
        let x: number;
        let z: number;
        let rotateY: number;
        let scaleX: number;
        let scaleY: number;
        let skewY: number;
        let blurPx: number;
        let opacity: number;
        let brightness: number;
        let saturate: number;

        if (absDelta <= 1) {
          // Tier 0 -> Tier 1 ("flou à net" transition smoothly from center to ±1)
          const t = absDelta;
          const ease = t * t * (3 - 2 * t);
          x = sign * innerX * t;
          z = 70 - ease * 95; // +70px at center -> -25px at ±1
          rotateY = -sign * 27 * ease + velocityTilt;
          scaleX = 1 - ease * 0.06;
          scaleY = 1 + ease * 0.03;
          skewY = sign * 1.5 * ease;
          blurPx = ease * 2.1 + dynamicMotionBlur * (0.18 + t * 0.3);
          opacity = 1 - ease * 0.13;
          brightness = 1 - ease * 0.14;
          saturate = 1 - ease * 0.1;
        } else if (absDelta <= 2) {
          // Tier 1 -> Tier 2 (outer sides strongly deformed & blurred)
          const t = absDelta - 1;
          const ease = t * t * (3 - 2 * t);
          x = sign * (innerX + (outerX - innerX) * t);
          z = -25 - ease * 60; // -25px -> -85px
          rotateY = -sign * (27 + 29 * ease) + velocityTilt; // 27° -> 56°
          scaleX = 0.94 - ease * 0.11; // 0.94 -> 0.83
          scaleY = 1.03 + ease * 0.16; // 1.03 -> 1.19 (cylindrical wall warp!)
          skewY = sign * (1.5 + 4.3 * ease); // 1.5° -> 5.8°
          blurPx = 2.1 + ease * 5.9 + dynamicMotionBlur * 0.55; // 2.1px -> 8.0px
          opacity = 0.87 - ease * 0.31; // 0.87 -> 0.56
          brightness = 0.86 - ease * 0.28; // 0.86 -> 0.58
          saturate = 0.9 - ease * 0.38; // 0.90 -> 0.52
        } else {
          // Smooth exit beyond ±2
          const t = (absDelta - 2) / 0.75;
          x = sign * (outerX + t * 180);
          z = -85 - t * 50;
          rotateY = -sign * (56 + t * 16) + velocityTilt;
          scaleX = 0.83 - t * 0.08;
          scaleY = 1.19 + t * 0.08;
          skewY = sign * (5.8 + t * 2.5);
          blurPx = 8.0 + t * 5.0;
          opacity = Math.max(0, 0.56 * (1 - t));
          brightness = 0.58 - t * 0.2;
          saturate = 0.52 - t * 0.2;
        }

        el.style.transform =
          `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, 0px, ${z.toFixed(1)}px) ` +
          `rotateY(${rotateY.toFixed(2)}deg) skewY(${skewY.toFixed(2)}deg) ` +
          `scale3d(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)}, 1)`;
        el.style.opacity = opacity.toFixed(3);
        el.style.filter = `blur(${blurPx.toFixed(2)}px) brightness(${brightness.toFixed(2)}) saturate(${saturate.toFixed(2)})`;
        el.style.zIndex = String(Math.round(220 - absDelta * 55));
      }

      onPosChange(pos, vel);
      const nearest = Math.round(clampPos(pos));
      if (nearest !== lastReportedIndexRef.current) {
        lastReportedIndexRef.current = nearest;
        onActiveIndexChange(nearest);
      }

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafRef.current);
  }, [eras.length, viewportWidth, clampPos, onPosChange, onActiveIndexChange, externalPosRef, isExternalDraggingRef]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button')) return;

    isDraggingRef.current = true;
    setDraggingCursor(true);
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();
    dragDistanceRef.current = 0;
    velocityRef.current = 0;
    stageRef.current?.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const now = performance.now();
    const dx = e.clientX - lastPointerXRef.current;
    const dt = Math.max(8, now - lastPointerTimeRef.current);

    dragDistanceRef.current += Math.abs(dx);
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = now;

    const sensitivity = Math.max(230, viewportWidth * 0.24);
    const deltaPos = -dx / sensitivity;

    let nextTarget = targetPosRef.current + deltaPos;
    if (nextTarget < 0) nextTarget = nextTarget * 0.35;
    if (nextTarget > maxIndex) nextTarget = maxIndex + (nextTarget - maxIndex) * 0.35;
    targetPosRef.current = nextTarget;

    const instVel = (-dx / dt) * 0.14;
    velocityRef.current = velocityRef.current * 0.55 + instVel * 0.45;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setDraggingCursor(false);
    try {
      stageRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    const momentum = velocityRef.current * 4.2;
    const projected = clampPos(targetPosRef.current + momentum);
    const snapped = Math.round(projected);
    targetPosRef.current = snapped;
    onActiveIndexChange(snapped);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const rawDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(rawDelta) < 2) return;

    const deltaPos = rawDelta * 0.0024;
    targetPosRef.current = clampPos(targetPosRef.current + deltaPos);
    velocityRef.current = Math.max(-0.45, Math.min(0.45, deltaPos * 1.4));

    if (wheelSnapTimerRef.current) {
      window.clearTimeout(wheelSnapTimerRef.current);
    }
    wheelSnapTimerRef.current = window.setTimeout(() => {
      const snapped = Math.round(clampPos(targetPosRef.current));
      targetPosRef.current = snapped;
      onActiveIndexChange(snapped);
    }, 150);
  };

  const handleCardClick = (era: ArchitecturalEra, idx: number) => {
    if (dragDistanceRef.current > 8) return;
    const distFromCenter = Math.abs(idx - currentPosRef.current);
    if (distFromCenter < 0.35) {
      onOpenMoodboard(era);
    } else {
      targetPosRef.current = idx;
      onActiveIndexChange(idx);
    }
  };

  const rulerTicks = Array.from({ length: eras.length * 6 - 5 }, (_, k) => k);

  return (
    <section
      ref={stageRef}
      className={`cylinder-stage ${draggingCursor ? 'is-dragging' : ''}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
      aria-label="Galerie cylindrique interactive des styles architecturaux"
    >
      {/* Top curved cylinder azimuth ruler */}
      <svg className="cylinder-ruler cylinder-ruler--top" viewBox="0 0 1440 44" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,36 Q720,4 1440,36" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <g ref={topRulerRef}>
          {rulerTicks.map((k) => {
            const x = 720 + k * 14;
            const isMajor = k % 6 === 0;
            const eraIdx = k / 6;
            const archOffset = Math.pow((x - 720) / 720, 2) * 16;
            return (
              <g key={k} opacity={isMajor ? 0.65 : 0.2}>
                <line
                  x1={x}
                  y1={isMajor ? 14 + archOffset : 20 + archOffset}
                  x2={x}
                  y2={30 + archOffset}
                  stroke="currentColor"
                  strokeWidth={isMajor ? 1.2 : 0.8}
                />
                {isMajor && eras[eraIdx] && (
                  <text x={x} y={11 + archOffset} textAnchor="middle" className="ruler-label">
                    {eras[eraIdx].shortYear}
                  </text>
                )}
              </g>
            );
          })}
        </g>
        <polygon points="720,26 715,18 725,18" fill="currentColor" opacity="0.85" />
      </svg>

      {/* Bottom curved cylinder horizon arc */}
      <svg className="cylinder-ruler cylinder-ruler--bottom" viewBox="0 0 1440 36" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,4 Q720,34 1440,4" fill="none" stroke="rgba(255,255,255,0.11)" strokeWidth="1" />
        <g ref={bottomRulerRef}>
          {rulerTicks.map((k) => {
            const x = 720 + k * 14;
            const isMajor = k % 6 === 0;
            return (
              <line
                key={k}
                x1={x}
                y1={8}
                x2={x}
                y2={isMajor ? 18 : 13}
                stroke="currentColor"
                strokeWidth={isMajor ? 1.1 : 0.7}
                opacity={isMajor ? 0.4 : 0.14}
              />
            );
          })}
        </g>
      </svg>

      {/* 3D Perspective Viewport */}
      <div className="cylinder-viewport">
        <div ref={cardsContainerRef} className="cylinder-track">
          {eras.map((era, idx) => {
            const isActive = idx === targetIndex;
            return (
              <article
                key={era.id}
                ref={(el) => {
                  cardRefs.current[idx] = el as HTMLDivElement | null;
                }}
                className={`era-card ${isActive ? 'is-active' : ''}`}
                style={{ '--era-accent': era.accentColor } as React.CSSProperties}
                onClick={() => handleCardClick(era, idx)}
                role="button"
                tabIndex={isActive ? 0 : -1}
                aria-label={`${era.name}, ${era.period}. Cliquez pour ${isActive ? 'ouvrir le moodboard' : 'centrer'}.`}
              >
                <header className="era-card__header">
                  <div className="era-card__meta">
                    <span className="era-card__index">
                      {String(era.index).padStart(2, '0')} / {String(eras.length).padStart(2, '0')}
                    </span>
                    <span className="era-card__period">{era.period}</span>
                  </div>
                  <h2 className="era-card__title">{era.name}</h2>
                  <p className="era-card__subtitle">{era.subtitle}</p>
                </header>

                {/* 5-Photo Bento Moodboard Preview on every card */}
                <div className="moodboard-bento-5">
                  <div className="bento-tile bento-tile--hero">
                    <img src={era.images[0].src} alt={era.images[0].caption} loading="lazy" draggable={false} />
                    <div className="bento-tile__scrim" />
                    <span className="bento-tile__caption">{era.images[0].caption}</span>
                  </div>
                  <div className="bento-tile bento-tile--sub1">
                    <img src={era.images[1].src} alt={era.images[1].caption} loading="lazy" draggable={false} />
                  </div>
                  <div className="bento-tile bento-tile--sub2">
                    <img src={era.images[2].src} alt={era.images[2].caption} loading="lazy" draggable={false} />
                  </div>
                  <div className="bento-tile bento-tile--sub3">
                    <img src={era.images[3].src} alt={era.images[3].caption} loading="lazy" draggable={false} />
                  </div>
                  <div className="bento-tile bento-tile--sub4">
                    <img src={era.images[4].src} alt={era.images[4].caption} loading="lazy" draggable={false} />
                    <span className="bento-more-badge">+{era.images.length - 5}</span>
                  </div>
                </div>

                {/* Mini palette strip + Sub-genre pills */}
                <div className="era-card__subgenres">
                  <div className="era-mini-strip" title="Palette du style">
                    {era.palette.map((sw) => (
                      <span key={sw.hex} style={{ backgroundColor: sw.hex }} />
                    ))}
                  </div>
                  <div className="subgenre-pills">
                    {era.subgenres.slice(0, 2).map((sg) => (
                      <span key={sg.name} className="subgenre-pill">
                        {sg.name}
                      </span>
                    ))}
                    {era.subgenres.length > 2 && (
                      <span className="subgenre-pill subgenre-pill--more">
                        +{era.subgenres.length - 2}
                      </span>
                    )}
                  </div>
                </div>

                <footer className="era-card__footer">
                  <div className="era-keywords">
                    {era.moodKeywords.slice(0, 2).map((kw) => (
                      <span key={kw} className="era-keyword">
                        {kw}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="open-moodboard-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenMoodboard(era);
                    }}
                  >
                    <Images size={13} />
                    <span>Moodboard ({era.images.length})</span>
                    <ArrowUpRight size={14} />
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </div>

      {/* Subtle peripheral vignette masks (narrow so the 2 outer deformed cards stay visible) */}
      <div className="peripheral-mask peripheral-mask--left" aria-hidden="true" />
      <div className="peripheral-mask peripheral-mask--right" aria-hidden="true" />
    </section>
  );
};
