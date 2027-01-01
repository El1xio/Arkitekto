import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, GripHorizontal } from 'lucide-react';
import type { ArchitecturalEra } from '../data/eras';

interface TimelineScrubberProps {
  eras: ArchitecturalEra[];
  activeIndex: number;
  continuousPos: number;
  onSelectEra: (index: number) => void;
  onDragStart: () => void;
  onDragMove: (pos: number) => void;
  onDragEnd: (snappedIndex: number) => void;
}

export const TimelineScrubber: React.FC<TimelineScrubberProps> = ({
  eras,
  activeIndex,
  continuousPos,
  onSelectEra,
  onDragStart,
  onDragMove,
  onDragEnd,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const maxIndex = eras.length - 1;
  const clampedPos = Math.max(0, Math.min(maxIndex, continuousPos));
  const progressPct = (clampedPos / maxIndex) * 100;
  const cylinderAngle = Math.round(clampedPos * 27);
  const activeEra = eras[activeIndex];

  const posFromClientX = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return clampedPos;
    const ratio = (clientX - rect.left) / rect.width;
    return Math.max(0, Math.min(1, ratio)) * maxIndex;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button.timeline-node')) return;

    setIsDragging(true);
    onDragStart();
    trackRef.current?.setPointerCapture(e.pointerId);
    onDragMove(posFromClientX(e.clientX));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    onDragMove(posFromClientX(e.clientX));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      trackRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    const snapped = Math.round(posFromClientX(e.clientX));
    onDragEnd(snapped);
  };

  return (
    <footer className="timeline-dock" aria-label="Frise chronologique glisser-déposer">
      <div className="timeline-dock__inner">
        <button
          type="button"
          className="timeline-arrow"
          onClick={() => onSelectEra(Math.max(0, activeIndex - 1))}
          disabled={activeIndex === 0}
          aria-label="Style précédent"
        >
          <ChevronLeft size={18} />
        </button>

        <div
          ref={trackRef}
          className={`timeline-track-area ${isDragging ? 'is-dragging' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="slider"
          aria-label="Curseur temporel des styles architecturaux"
          aria-valuemin={1}
          aria-valuemax={eras.length}
          aria-valuenow={activeIndex + 1}
          aria-valuetext={`${activeEra.name} (${activeEra.period})`}
        >
          {isDragging && (
            <div
              className="timeline-drag-pill"
              style={{ left: `${progressPct}%`, borderColor: activeEra.accentColor }}
            >
              <strong>{activeEra.name}</strong>
              <span>{activeEra.period}</span>
            </div>
          )}

          <div className="timeline-rail">
            <div
              className="timeline-rail__fill"
              style={{
                width: `${progressPct}%`,
                background: `linear-gradient(90deg, rgba(255,255,255,0.22), ${activeEra.accentColor})`,
              }}
            />
          </div>

          <div className="timeline-nodes">
            {eras.map((era, idx) => {
              const pct = (idx / maxIndex) * 100;
              const isSelected = idx === activeIndex;
              const isPassed = idx <= clampedPos + 0.05;
              const showLabel =
                isSelected || idx === 0 || idx === maxIndex || idx % 8 === 0;
              return (
                <button
                  key={era.id}
                  type="button"
                  className={`timeline-node timeline-node--dense ${isSelected ? 'is-active' : ''} ${isPassed ? 'is-passed' : ''}`}
                  style={{ left: `${pct}%`, '--node-accent': era.accentColor } as React.CSSProperties}
                  onClick={() => onSelectEra(idx)}
                  title={`${era.name} (${era.period})`}
                  aria-label={`${era.name}, ${era.shortYear}`}
                >
                  <span className="timeline-node__dot" />
                  <span className={`timeline-node__year ${showLabel ? '' : 'is-hidden-tick'}`}>
                    {era.shortYear}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="timeline-handle"
            style={{
              left: `${progressPct}%`,
              borderColor: activeEra.accentColor,
              boxShadow: `0 0 22px ${activeEra.accentColor}55`,
            }}
          >
            <GripHorizontal size={13} />
          </div>
        </div>

        <button
          type="button"
          className="timeline-arrow"
          onClick={() => onSelectEra(Math.min(maxIndex, activeIndex + 1))}
          disabled={activeIndex === maxIndex}
          aria-label="Style suivant"
        >
          <ChevronRight size={18} />
        </button>

        <div className="timeline-hud">
          <span className="timeline-hud__era" style={{ color: activeEra.accentColor }}>
            {String(activeIndex + 1).padStart(2, '0')}/{eras.length}
          </span>
          <span className="timeline-hud__angle">{cylinderAngle}°</span>
        </div>
      </div>
    </footer>
  );
};
