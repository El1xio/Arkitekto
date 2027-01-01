import React, { useEffect, useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Check,
  Copy,
  Layers,
  MapPin,
  Sparkles,
  Users,
  Compass,
  Tag,
  Globe2,
  Maximize2,
} from 'lucide-react';
import type { ArchitecturalEra } from '../data/eras';
import { BlueprintSvg } from './BlueprintSvg';

interface MoodboardModalProps {
  era: ArchitecturalEra | null;
  total: number;
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
}

export const MoodboardModal: React.FC<MoodboardModalProps> = ({
  era,
  total,
  onClose,
  onNavigate,
}) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [zoomIndex, setZoomIndex] = useState<number | null>(null);

  useEffect(() => {
    setZoomIndex(null);
  }, [era?.id]);

  useEffect(() => {
    if (!era) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomIndex !== null) setZoomIndex(null);
        else onClose();
      } else if (zoomIndex !== null) {
        if (e.key === 'ArrowLeft') {
          setZoomIndex((prev) => (prev === null ? null : (prev - 1 + era.images.length) % era.images.length));
        } else if (e.key === 'ArrowRight') {
          setZoomIndex((prev) => (prev === null ? null : (prev + 1) % era.images.length));
        }
      } else {
        if (e.key === 'ArrowLeft') onNavigate(-1);
        if (e.key === 'ArrowRight') onNavigate(1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [era, zoomIndex, onClose, onNavigate]);

  if (!era) return null;

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1400);
    } catch {
      // ignore
    }
  };

  const zoomedImg = zoomIndex !== null ? era.images[zoomIndex] : null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Moodboard architectural — ${era.name}`}
      onClick={onClose}
    >
      <div
        className="modal-sheet"
        style={{ '--era-accent': era.accentColor } as React.CSSProperties}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="modal-header">
          <div className="modal-header__left">
            <span className="modal-index">
              {String(era.index).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <span className="modal-period">{era.period}</span>
            <span className="modal-region">
              <Globe2 size={12} /> {era.region}
            </span>
          </div>
          <div className="modal-header__actions">
            <button
              type="button"
              className="modal-nav-btn"
              onClick={() => onNavigate(-1)}
              disabled={era.index === 1}
              aria-label="Moodboard précédent"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="modal-nav-btn"
              onClick={() => onNavigate(1)}
              disabled={era.index === total}
              aria-label="Moodboard suivant"
            >
              <ChevronRight size={18} />
            </button>
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Fermer le moodboard"
            >
              <X size={19} />
            </button>
          </div>
        </header>

        <div className="modal-body">
          <div className="modal-title-block">
            <h2 className="modal-title">{era.name}</h2>
            <p className="modal-subtitle">{era.subtitle}</p>
            <div className="modal-keywords">
              {era.moodKeywords.map((kw) => (
                <span key={kw} className="modal-keyword">
                  {kw}
                </span>
              ))}
            </div>
          </div>

          {/* 8-Photo Editorial Moodboard Gallery (click any photo for Lightbox with arrows) */}
          <div className="modal-gallery-8">
            {era.images.map((img, i) => (
              <figure
                key={img.src}
                className={`modal-photo-card ${i === 0 ? 'modal-photo-card--lead8' : ''}`}
                onClick={() => setZoomIndex(i)}
                title="Cliquer pour agrandir la photo"
              >
                <img src={img.src} alt={img.caption} />
                <span className="photo-zoom-icon" aria-hidden="true">
                  <Maximize2 size={13} />
                </span>
                <figcaption>{img.caption}</figcaption>
              </figure>
            ))}
          </div>

          {/* Sub-genres & Micro-styles */}
          <div className="modal-panel">
            <h3>
              <Tag size={14} /> Sous-genres &amp; variantes ({era.subgenres.length})
            </h3>
            <div className="subgenres-grid">
              {era.subgenres.map((sg) => (
                <div key={sg.name} className="subgenre-card">
                  <strong>{sg.name}</strong>
                  <p>{sg.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="modal-grid-3">
            <div className="modal-panel modal-panel--summary">
              <h3>Esprit du style</h3>
              <p>{era.summary}</p>
              <div className="innovation-callout">
                <span className="innovation-callout__label">
                  <Sparkles size={13} /> Percée structurelle
                </span>
                <p>{era.innovation}</p>
              </div>
            </div>

            <div className="modal-panel modal-panel--blueprint">
              <h3>
                <Compass size={14} /> Épure architecturale
              </h3>
              <div className="modal-blueprint-frame">
                <BlueprintSvg eraId={era.id} />
              </div>
            </div>
          </div>

          <div className="modal-grid-2">
            <div className="modal-panel">
              <h3>Palette chromatique (cliquer pour copier)</h3>
              <div className="modal-palette">
                {era.palette.map((swatch) => {
                  const isCopied = copiedHex === swatch.hex;
                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      className="swatch-btn"
                      onClick={() => handleCopyHex(swatch.hex)}
                    >
                      <span
                        className="swatch-btn__color"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span className="swatch-btn__info">
                        <strong>{swatch.name}</strong>
                        <small>
                          {isCopied ? (
                            <>
                              <Check size={11} /> Copié !
                            </>
                          ) : (
                            <>
                              {swatch.hex} <Copy size={10} />
                            </>
                          )}
                        </small>
                      </span>
                    </button>
                  );
                })}
              </div>

              <h3 className="mt-section">
                <Layers size={14} /> Matériaux signature
              </h3>
              <div className="material-list">
                {era.materials.map((mat) => (
                  <span key={mat} className="material-pill">
                    {mat}
                  </span>
                ))}
              </div>
            </div>

            <div className="modal-panel">
              <h3>
                <MapPin size={14} /> Œuvres emblématiques
              </h3>
              <ul className="landmarks-list">
                {era.iconicBuildings.map((b) => (
                  <li key={b.name}>
                    <div>
                      <strong>{b.name}</strong>
                      <span>{b.location}</span>
                    </div>
                    <time>{b.year}</time>
                  </li>
                ))}
              </ul>

              <h3 className="mt-section">
                <Users size={14} /> Figures &amp; bâtisseurs
              </h3>
              <div className="figures-list">
                {era.keyFigures.map((fig) => (
                  <span key={fig} className="figure-tag">
                    {fig}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-size Photo Lightbox with Prev/Next navigation */}
      {zoomedImg && zoomIndex !== null && (
        <div
          className="lightbox-overlay"
          onClick={(e) => {
            e.stopPropagation();
            setZoomIndex(null);
          }}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setZoomIndex(null)}
            aria-label="Fermer l’image"
          >
            <X size={22} />
          </button>

          <button
            type="button"
            className="lightbox-nav lightbox-nav--prev"
            onClick={(e) => {
              e.stopPropagation();
              setZoomIndex((zoomIndex - 1 + era.images.length) % era.images.length);
            }}
            aria-label="Photo précédente"
          >
            <ChevronLeft size={26} />
          </button>

          <img
            src={zoomedImg.src}
            alt={zoomedImg.caption}
            onClick={(e) => e.stopPropagation()}
          />

          <button
            type="button"
            className="lightbox-nav lightbox-nav--next"
            onClick={(e) => {
              e.stopPropagation();
              setZoomIndex((zoomIndex + 1) % era.images.length);
            }}
            aria-label="Photo suivante"
          >
            <ChevronRight size={26} />
          </button>

          <p className="lightbox-caption">
            <span>
              {zoomIndex + 1} / {era.images.length} —{' '}
            </span>
            {zoomedImg.caption}
          </p>
        </div>
      )}
    </div>
  );
};
