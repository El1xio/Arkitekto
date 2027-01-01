import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  ExternalLink,
  Grid2x2,
  LayoutGrid,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import {
  INTERIOR_CATEGORIES,
  INTERIOR_INSPIRATION_HUBS,
  type InteriorCategory,
  type InteriorStyle,
} from '../data/interiorStyles';

interface InteriorFrescoViewProps {
  styles: InteriorStyle[];
  searchQuery: string;
  onSelectStyle: (style: InteriorStyle) => void;
  onHoverAccent: (accent: string) => void;
}

export const InteriorFrescoView: React.FC<InteriorFrescoViewProps> = ({
  styles,
  searchQuery,
  onSelectStyle,
  onHoverAccent,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | InteriorCategory>('all');
  const [density, setDensity] = useState<'editorial' | 'dense'>('editorial');
  const [autoDrift, setAutoDrift] = useState<boolean>(false);
  const [showHubs, setShowHubs] = useState<boolean>(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const isUserHoveringRef = useRef<boolean>(false);

  const filteredStyles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return styles.filter((s) => {
      const catOk = activeCategory === 'all' || s.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.englishName.toLowerCase().includes(q) ||
        s.tagline.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.origin.toLowerCase().includes(q) ||
        s.era.toLowerCase().includes(q) ||
        s.lightingMood.toLowerCase().includes(q) ||
        s.materials.some((m) => m.toLowerCase().includes(q)) ||
        s.iconicFurniture.some((f) => f.toLowerCase().includes(q)) ||
        s.keywords.some((k) => k.toLowerCase().includes(q)) ||
        s.references.some((r) => r.label.toLowerCase().includes(q))
      );
    });
  }, [styles, activeCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { all: styles.length };
    for (const s of styles) {
      map[s.category] = (map[s.category] ?? 0) + 1;
    }
    return map;
  }, [styles]);

  const totalPhotos = useMemo(
    () => styles.reduce((acc, s) => acc + (s.images?.length ?? 1), 0),
    [styles]
  );

  const totalLinks = useMemo(
    () => styles.reduce((acc, s) => acc + s.references.length, 0) + INTERIOR_INSPIRATION_HUBS.length,
    [styles]
  );

  // Smooth museum-wall auto-drift mode
  useEffect(() => {
    if (!autoDrift) return;
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;
      const el = scrollRef.current;
      if (el && !isUserHoveringRef.current) {
        const maxScroll = el.scrollHeight - el.clientHeight;
        if (maxScroll > 0) {
          el.scrollTop += dt * 0.045;
          if (el.scrollTop >= maxScroll - 2) {
            el.scrollTop = 0;
          }
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [autoDrift]);

  return (
    <div
      ref={scrollRef}
      className="fresco-scroll"
      onMouseEnter={() => {
        isUserHoveringRef.current = true;
      }}
      onMouseLeave={() => {
        isUserHoveringRef.current = false;
      }}
      onWheel={() => {
        if (autoDrift) setAutoDrift(false);
      }}
    >
      <div className="fresco-container">
        {/* Editorial Intro Strip */}
        <section className="fresco-hero">
          <div className="fresco-hero__copy">
            <span className="fresco-eyebrow">
              <Sparkles size={12} />
              ATLAS ENCYCLOPÉDIQUE DU DESIGN D’INTÉRIEUR
            </span>
            <h2 className="fresco-title">
              La Fresque <em>Intérieur</em>
            </h2>
            <p className="fresco-lead">
              Du Rococo doré de Versailles au Wabi-Sabi organique et au Space Age, explorez{' '}
              {styles.length} styles d’architecture intérieure illustrés par {totalPhotos} photos de
              référence réelles — avec matériaux, mobilier iconique, palettes et {totalLinks} liens
              vérifiés.
            </p>
          </div>

          <div className="fresco-hero__controls">
            <button
              type="button"
              className={`fresco-ctrl-btn ${autoDrift ? 'is-active' : ''}`}
              onClick={() => setAutoDrift((v) => !v)}
              title="Défilement automatique lent façon mur d'exposition"
            >
              {autoDrift ? <Pause size={13} /> : <Play size={13} />}
              <span>{autoDrift ? 'Pause Fresque' : 'Défilement Auto'}</span>
            </button>

            <button
              type="button"
              className={`fresco-ctrl-btn ${showHubs ? 'is-active' : ''}`}
              onClick={() => setShowHubs((v) => !v)}
            >
              <BookOpen size={13} />
              <span>Répertoires ({INTERIOR_INSPIRATION_HUBS.length})</span>
            </button>

            <div className="fresco-density-toggle" role="group" aria-label="Densité de la fresque">
              <button
                type="button"
                className={density === 'editorial' ? 'is-active' : ''}
                onClick={() => setDensity('editorial')}
                title="Vue Éditoriale (3 colonnes)"
              >
                <Grid2x2 size={14} />
              </button>
              <button
                type="button"
                className={density === 'dense' ? 'is-active' : ''}
                onClick={() => setDensity('dense')}
                title="Vue Fresque Pinterest (4 colonnes)"
              >
                <LayoutGrid size={14} />
              </button>
            </div>
          </div>
        </section>

        {/* Collapsible Global Curated Hubs Drawer */}
        {showHubs && (
          <section className="fresco-hubs" aria-label="Revues et archives de référence">
            <div className="fresco-hubs__head">
              <span>
                <Compass size={13} /> REVUES, MUSÉES & ARCHIVES D’INTÉRIEURS
              </span>
              <small>Cliquez pour ouvrir les références originales dans un nouvel onglet</small>
            </div>
            <div className="fresco-hubs__grid">
              {INTERIOR_INSPIRATION_HUBS.map((hub) => (
                <a
                  key={hub.name}
                  href={hub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hub-card"
                >
                  <div className="hub-card__top">
                    <strong>{hub.name}</strong>
                    <span className="hub-card__cat">{hub.category}</span>
                    <ExternalLink size={12} className="hub-card__ext" />
                  </div>
                  <p>{hub.tagline}</p>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Sticky Filter Bar */}
        <nav className="fresco-filter-bar" aria-label="Filtrer par famille d’intérieur">
          <div className="fresco-pills">
            {INTERIOR_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`fresco-pill ${activeCategory === cat.id ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <span>{cat.label}</span>
                <span className="fresco-pill__count">{categoryCounts[cat.id] ?? 0}</span>
              </button>
            ))}
          </div>
          <span className="fresco-result-meta">
            {filteredStyles.length}{' '}
            {filteredStyles.length > 1 ? 'styles affichés' : 'style affiché'}
          </span>
        </nav>

        {/* Pinterest-Style Editorial Masonry Fresco */}
        {filteredStyles.length === 0 ? (
          <div className="fresco-empty">
            <p>Aucun style d’intérieur ne correspond à « {searchQuery} ».</p>
          </div>
        ) : (
          <div className={`fresco-masonry fresco-masonry--${density}`}>
            {filteredStyles.map((style) => (
              <article
                key={style.id}
                className={`pin-card pin-card--${style.aspect}`}
                style={{ '--pin-accent': style.accentColor } as React.CSSProperties}
                onMouseEnter={() => onHoverAccent(style.accentColor)}
                onClick={() => onSelectStyle(style)}
              >
                <div className="pin-card__media">
                  <img
                    src={style.image}
                    alt={`${style.name} — ${style.tagline}`}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="pin-card__scrim" aria-hidden="true" />

                  <div className="pin-card__badges">
                    <span className="pin-badge pin-badge--index">
                      {String(style.index).padStart(2, '0')}
                    </span>
                    <span className="pin-badge pin-badge--era">{style.era}</span>
                  </div>

                  <div className="pin-card__hover-bar">
                    <span className="pin-open-cta">
                      Ouvrir le dossier <ArrowUpRight size={13} />
                    </span>
                    <span className="pin-links-count">
                      {style.images?.length ?? 1} photos · {style.references.length} liens
                    </span>
                  </div>
                </div>

                <div className="pin-card__body">
                  <div className="pin-card__head">
                    <span className="pin-card__cat">{style.categoryLabel}</span>
                    <div className="pin-swatches" aria-label="Palette">
                      {style.palette.map((sw) => (
                        <span
                          key={sw.hex}
                          className="pin-swatch"
                          style={{ backgroundColor: sw.hex }}
                          title={`${sw.name} (${sw.hex})`}
                        />
                      ))}
                    </div>
                  </div>

                  <h3 className="pin-card__title">{style.name}</h3>
                  <p className="pin-card__tagline">{style.tagline}</p>

                  <div className="pin-card__keywords">
                    {style.keywords.slice(0, 3).map((kw) => (
                      <span key={kw} className="pin-keyword">
                        {kw}
                      </span>
                    ))}
                  </div>

                  {/* Direct Quick Links to Real Sources */}
                  <div className="pin-card__links" onClick={(e) => e.stopPropagation()}>
                    {style.references.slice(0, 2).map((ref) => (
                      <a
                        key={ref.url}
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pin-ref-link"
                        title={ref.note}
                      >
                        <span>{ref.label}</span>
                        <ArrowUpRight size={11} />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Footer Curated Strip */}
        <footer className="fresco-footer">
          <div className="fresco-footer__inner">
            <span>ARKITEKTO · ATLAS DU DESIGN D’INTÉRIEUR & ARTS DÉCORATIFS</span>
            <span>
              {styles.length} styles · Matériaux, mobilier iconique & palettes chromatiques
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
};
