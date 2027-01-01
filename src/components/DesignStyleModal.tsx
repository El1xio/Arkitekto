import React, { useEffect, useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Check,
  Copy,
  ExternalLink,
  Layers,
  Code2,
  Type,
  Sparkles,
  BookOpen,
  Maximize2,
  Compass,
} from 'lucide-react';
import type { DesignStyle, DesignReferenceLink } from '../data/designStyles';

interface DesignStyleModalProps {
  styleItem: DesignStyle | null;
  total: number;
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
}

const KIND_LABELS: Record<DesignReferenceLink['kind'], string> = {
  site: 'Site Référence',
  tool: 'Outil',
  archive: 'Archive',
  article: 'Article / Guide',
};

export const DesignStyleModal: React.FC<DesignStyleModalProps> = ({
  styleItem,
  total,
  onClose,
  onNavigate,
}) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copiedCss, setCopiedCss] = useState<boolean>(false);
  const [zoomIndex, setZoomIndex] = useState<number | null>(null);

  useEffect(() => {
    setZoomIndex(null);
    setCopiedCss(false);
  }, [styleItem?.id]);

  const gallery = styleItem?.images?.length
    ? styleItem.images
    : styleItem
      ? [{ src: styleItem.image, caption: styleItem.name }]
      : [];

  useEffect(() => {
    if (!styleItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomIndex !== null) setZoomIndex(null);
        else onClose();
      } else if (zoomIndex !== null) {
        if (e.key === 'ArrowLeft') {
          setZoomIndex((prev) =>
            prev === null ? null : (prev - 1 + gallery.length) % gallery.length
          );
        } else if (e.key === 'ArrowRight') {
          setZoomIndex((prev) => (prev === null ? null : (prev + 1) % gallery.length));
        }
      } else {
        if (e.key === 'ArrowLeft') onNavigate(-1);
        if (e.key === 'ArrowRight') onNavigate(1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [styleItem, zoomIndex, gallery.length, onClose, onNavigate]);

  if (!styleItem) return null;

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1400);
    } catch {
      // ignore
    }
  };

  const handleCopyCss = async () => {
    try {
      await navigator.clipboard.writeText(styleItem.cssSignature);
      setCopiedCss(true);
      window.setTimeout(() => setCopiedCss(false), 1600);
    } catch {
      // ignore
    }
  };

  const zoomedImg = zoomIndex !== null ? gallery[zoomIndex] : null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Dossier Design — ${styleItem.name}`}
      onClick={onClose}
    >
      <div
        className="modal-sheet design-modal-sheet"
        style={{ '--era-accent': styleItem.accentColor } as React.CSSProperties}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="modal-header">
          <div className="modal-header__left">
            <span className="modal-index">
              {String(styleItem.index).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <span className="modal-period">{styleItem.era}</span>
            <span className="modal-region">{styleItem.categoryLabel}</span>
          </div>
          <div className="modal-header__actions">
            <button
              type="button"
              className="modal-nav-btn"
              onClick={() => onNavigate(-1)}
              disabled={styleItem.index === 1}
              aria-label="Style précédent"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="modal-nav-btn"
              onClick={() => onNavigate(1)}
              disabled={styleItem.index === total}
              aria-label="Style suivant"
            >
              <ChevronRight size={18} />
            </button>
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Fermer le dossier"
            >
              <X size={19} />
            </button>
          </div>
        </header>

        <div className="modal-body">
          {/* Editorial Header */}
          <div className="modal-title-block">
            <span className="design-modal-en">{styleItem.englishName}</span>
            <h2 className="modal-title">{styleItem.name}</h2>
            <p className="modal-subtitle">{styleItem.tagline}</p>
            <p className="design-modal-summary">{styleItem.summary}</p>
            <div className="modal-keywords">
              {styleItem.keywords.map((kw) => (
                <span key={kw} className="modal-keyword">
                  {kw}
                </span>
              ))}
            </div>
          </div>

          {/* 7-8 Photo Editorial Reference Gallery (click any photo for Lightbox) */}
          <div className="modal-gallery-8">
            {gallery.map((img, i) => (
              <figure
                key={img.src}
                className={`modal-photo-card ${i === 0 ? 'modal-photo-card--lead8' : ''}`}
                onClick={() => setZoomIndex(i)}
                title="Cliquer pour agrandir la référence"
              >
                <img src={img.src} alt={img.caption} loading="lazy" />
                <span className="photo-zoom-icon" aria-hidden="true">
                  <Maximize2 size={13} />
                </span>
                <figcaption>{img.caption}</figcaption>
              </figure>
            ))}
          </div>

          {/* Use Cases Strip */}
          <div className="design-modal-usecases">
            <span className="design-usecases-label">
              <Compass size={12} /> Idéal pour :
            </span>
            <div className="design-usecases-list">
              {styleItem.useCases.map((u) => (
                <span key={u} className="design-usecase-chip">
                  {u}
                </span>
              ))}
            </div>
          </div>

          {/* Principles & CSS Signature */}
          <div className="design-modal-grid">
            <section className="modal-panel">
              <h3 className="design-panel-title">
                <Sparkles size={14} /> Principes visuels & anatomie
              </h3>
              <ul className="design-principles-list">
                {styleItem.principles.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </section>

            <section className="modal-panel design-css-panel">
              <div className="design-css-head">
                <h3 className="design-panel-title">
                  <Code2 size={14} /> Signature CSS / Recette
                </h3>
                <button
                  type="button"
                  className="design-copy-css-btn"
                  onClick={handleCopyCss}
                >
                  {copiedCss ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedCss ? 'Copié' : 'Copier CSS'}</span>
                </button>
              </div>
              <pre className="design-css-code">
                <code>{styleItem.cssSignature}</code>
              </pre>

              <div className="design-typo-box">
                <span className="design-typo-label">
                  <Type size={13} /> Typographies emblématiques
                </span>
                <p>{styleItem.typography}</p>
              </div>
            </section>
          </div>

          {/* Palette */}
          <section className="modal-panel">
            <h3 className="design-panel-title">
              <Layers size={14} /> Palette chromatique (cliquer pour copier)
            </h3>
            <div className="design-palette-grid">
              {styleItem.palette.map((sw) => (
                <button
                  key={sw.hex}
                  type="button"
                  className="design-swatch-btn"
                  onClick={() => handleCopyHex(sw.hex)}
                >
                  <span
                    className="design-swatch-color"
                    style={{ backgroundColor: sw.hex }}
                  />
                  <span className="design-swatch-meta">
                    <strong>{sw.name}</strong>
                    <small>
                      {copiedHex === sw.hex ? (
                        <>
                          <Check size={11} /> Copié !
                        </>
                      ) : (
                        <>
                          {sw.hex} <Copy size={10} />
                        </>
                      )}
                    </small>
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Verified External Links & Sources */}
          <section className="modal-panel">
            <h3 className="design-panel-title">
              <BookOpen size={14} /> Sources, sites de référence & outils ({styleItem.references.length})
            </h3>
            <div className="design-refs-grid">
              {styleItem.references.map((ref) => (
                <a
                  key={ref.url}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="design-ref-card"
                >
                  <div className="design-ref-card__top">
                    <span className={`ref-kind-pill ref-kind-pill--${ref.kind}`}>
                      {KIND_LABELS[ref.kind]}
                    </span>
                    <ExternalLink size={13} className="design-ref-ext" />
                  </div>
                  <strong>{ref.label}</strong>
                  <p>{ref.note}</p>
                  <span className="design-ref-url">
                    {ref.url.replace(/^https?:\/\/(www\.)?/, '')}
                  </span>
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Full-Screen Gallery Lightbox with Prev/Next navigation */}
      {zoomedImg && zoomIndex !== null && (
        <div
          className="design-lightbox"
          onClick={(e) => {
            e.stopPropagation();
            setZoomIndex(null);
          }}
        >
          <button
            type="button"
            className="design-lightbox__close"
            onClick={() => setZoomIndex(null)}
            aria-label="Fermer l'aperçu"
          >
            <X size={20} />
          </button>

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox-nav lightbox-nav--prev"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomIndex((zoomIndex - 1 + gallery.length) % gallery.length);
                }}
                aria-label="Image précédente"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                className="lightbox-nav lightbox-nav--next"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomIndex((zoomIndex + 1) % gallery.length);
                }}
                aria-label="Image suivante"
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          <img
            src={zoomedImg.src}
            alt={zoomedImg.caption}
            onClick={(e) => e.stopPropagation()}
          />
          <p className="design-lightbox__caption">
            {zoomIndex + 1} / {gallery.length} — {zoomedImg.caption}
          </p>
        </div>
      )}
    </div>
  );
};
