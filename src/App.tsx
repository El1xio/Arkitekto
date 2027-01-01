import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Armchair, Building2, MoveHorizontal, Palette, Search, Sparkles, X } from 'lucide-react';
import { ARCHITECTURAL_ERAS, type ArchitecturalEra } from './data/eras';
import { DESIGN_STYLES, type DesignStyle } from './data/designStyles';
import { INTERIOR_STYLES, type InteriorStyle } from './data/interiorStyles';
import { CylinderStage } from './components/CylinderStage';
import { TimelineScrubber } from './components/TimelineScrubber';
import { MoodboardModal } from './components/MoodboardModal';
import { DesignFrescoView } from './components/DesignFrescoView';
import { DesignStyleModal } from './components/DesignStyleModal';
import { InteriorFrescoView } from './components/InteriorFrescoView';
import { InteriorStyleModal } from './components/InteriorStyleModal';

type AppTab = 'architecture' | 'design' | 'interior';

export function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('architecture');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [continuousPos, setContinuousPos] = useState<number>(0);
  const [selectedEra, setSelectedEra] = useState<ArchitecturalEra | null>(null);
  const [selectedDesign, setSelectedDesign] = useState<DesignStyle | null>(null);
  const [selectedInterior, setSelectedInterior] = useState<InteriorStyle | null>(null);
  const [designAccent, setDesignAccent] = useState<string>(DESIGN_STYLES[0].accentColor);
  const [interiorAccent, setInteriorAccent] = useState<string>(INTERIOR_STYLES[0].accentColor);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchOpen, setSearchOpen] = useState<boolean>(false);

  const externalPosRef = useRef<number | null>(null);
  const isExternalDraggingRef = useRef<boolean>(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  const activeEra = ARCHITECTURAL_ERAS[activeIndex];
  const currentAccent =
    activeTab === 'architecture'
      ? activeEra.accentColor
      : activeTab === 'design'
        ? designAccent
        : interiorAccent;

  // Search across era names, sub-genres, regions, materials, and iconic buildings
  const searchResults = useMemo(() => {
    if (activeTab !== 'architecture') return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ARCHITECTURAL_ERAS.map((era, idx) => {
      const matchedSub = era.subgenres.find(
        (sg) => sg.name.toLowerCase().includes(q) || sg.note.toLowerCase().includes(q)
      );
      const matchedName = era.name.toLowerCase().includes(q) || era.subtitle.toLowerCase().includes(q);
      const matchedRegion = era.region.toLowerCase().includes(q);
      const matchedBuilding = era.iconicBuildings.find((b) => b.name.toLowerCase().includes(q));
      const matchedMaterial = era.materials.find((m) => m.toLowerCase().includes(q));

      if (!matchedSub && !matchedName && !matchedRegion && !matchedBuilding && !matchedMaterial) {
        return null;
      }

      let reason = era.period;
      if (matchedSub) reason = `Sous-genre : ${matchedSub.name}`;
      else if (matchedBuilding) reason = `Œuvre : ${matchedBuilding.name}`;
      else if (matchedMaterial) reason = `Matériau : ${matchedMaterial}`;
      else if (matchedRegion && !matchedName) reason = era.region;

      return { era, idx, reason };
    }).filter((x): x is { era: ArchitecturalEra; idx: number; reason: string } => x !== null);
  }, [activeTab, searchQuery]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (activeTab !== 'architecture' || selectedEra) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => Math.min(ARCHITECTURAL_ERAS.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'Enter') {
        setSelectedEra(ARCHITECTURAL_ERAS[activeIndex]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeTab, activeIndex, selectedEra]);

  const handlePosChange = useCallback((pos: number) => {
    setContinuousPos((prev) => (Math.abs(prev - pos) > 0.002 ? pos : prev));
  }, []);

  const handleTimelineDragStart = useCallback(() => {
    isExternalDraggingRef.current = true;
  }, []);

  const handleTimelineDragMove = useCallback((pos: number) => {
    externalPosRef.current = pos;
    setContinuousPos(pos);
    const nearest = Math.round(Math.max(0, Math.min(ARCHITECTURAL_ERAS.length - 1, pos)));
    setActiveIndex(nearest);
  }, []);

  const handleTimelineDragEnd = useCallback((snappedIndex: number) => {
    isExternalDraggingRef.current = false;
    externalPosRef.current = null;
    setActiveIndex(snappedIndex);
  }, []);

  const handleModalNavigate = useCallback(
    (direction: -1 | 1) => {
      if (!selectedEra) return;
      const nextIdx = Math.max(
        0,
        Math.min(ARCHITECTURAL_ERAS.length - 1, selectedEra.index - 1 + direction)
      );
      setActiveIndex(nextIdx);
      setSelectedEra(ARCHITECTURAL_ERAS[nextIdx]);
    },
    [selectedEra]
  );

  const handleDesignModalNavigate = useCallback(
    (direction: -1 | 1) => {
      if (!selectedDesign) return;
      const nextIdx = Math.max(
        0,
        Math.min(DESIGN_STYLES.length - 1, selectedDesign.index - 1 + direction)
      );
      const next = DESIGN_STYLES[nextIdx];
      setSelectedDesign(next);
      setDesignAccent(next.accentColor);
    },
    [selectedDesign]
  );

  const handleInteriorModalNavigate = useCallback(
    (direction: -1 | 1) => {
      if (!selectedInterior) return;
      const nextIdx = Math.max(
        0,
        Math.min(INTERIOR_STYLES.length - 1, selectedInterior.index - 1 + direction)
      );
      const next = INTERIOR_STYLES[nextIdx];
      setSelectedInterior(next);
      setInteriorAccent(next.accentColor);
    },
    [selectedInterior]
  );

  const handleJumpTo = (idx: number) => {
    setActiveIndex(idx);
    setSearchOpen(false);
    setSearchQuery('');
  };

  const handleSwitchTab = (tab: AppTab) => {
    if (tab === activeTab) return;
    setActiveTab(tab);
    setSearchQuery('');
    setSearchOpen(false);
    setSelectedEra(null);
    setSelectedDesign(null);
    setSelectedInterior(null);
  };

  return (
    <div
      className={`app-shell ${activeTab !== 'architecture' ? 'app-shell--fresco' : ''}`}
      style={{ '--active-accent': currentAccent } as React.CSSProperties}
    >
      <div className="ambient-glow" aria-hidden="true" />
      <div className="drafting-grid-overlay" aria-hidden="true" />

      <header className="top-bar">
        <div className="brand">
          <span className="brand__mark" aria-hidden="true" />
          <div>
            <h1 className="brand__name">ARKITEKTO</h1>
            <p className="brand__subtitle">
              {activeTab === 'architecture'
                ? `${ARCHITECTURAL_ERAS.length} styles architecturaux · ${ARCHITECTURAL_ERAS.length * 8} photos réelles`
                : activeTab === 'design'
                  ? `${DESIGN_STYLES.length} styles web & graphiques · Fresque éditoriale`
                  : `${INTERIOR_STYLES.length} styles d’intérieur · Fresque encyclopédique`}
            </p>
          </div>
        </div>

        {/* Mode Switcher Tabs */}
        <nav className="mode-tabs" aria-label="Navigation principale">
          <button
            type="button"
            className={`mode-tab ${activeTab === 'architecture' ? 'is-active' : ''}`}
            onClick={() => handleSwitchTab('architecture')}
          >
            <Building2 size={14} />
            <span>Architecture</span>
          </button>
          <button
            type="button"
            className={`mode-tab ${activeTab === 'design' ? 'is-active' : ''}`}
            onClick={() => handleSwitchTab('design')}
          >
            <Palette size={14} />
            <span>Fresque Design</span>
            <span className="mode-tab__badge">{DESIGN_STYLES.length}</span>
          </button>
          <button
            type="button"
            className={`mode-tab ${activeTab === 'interior' ? 'is-active' : ''}`}
            onClick={() => handleSwitchTab('interior')}
          >
            <Armchair size={14} />
            <span>Design Intérieur</span>
            <span className="mode-tab__badge">{INTERIOR_STYLES.length}</span>
          </button>
        </nav>

        {/* Search / Filter bar */}
        <div ref={searchWrapRef} className="search-wrap">
          <div className="search-box">
            <Search size={14} className="search-box__icon" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchOpen(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchOpen(true);
              }}
              placeholder={
                activeTab === 'architecture'
                  ? 'Rechercher : colonial, méditerranéen, rococo...'
                  : activeTab === 'design'
                    ? 'Filtrer : dither, suisse, bento, glass, brutal...'
                    : 'Filtrer : rococo, japandi, art déco, haussmann, wabi-sabi...'
              }
              aria-label={
                activeTab === 'architecture'
                  ? 'Rechercher un style ou un sous-genre architectural'
                  : activeTab === 'design'
                    ? 'Filtrer les styles graphiques et web'
                    : 'Filtrer les styles de design d’intérieur'
              }
            />
            {searchQuery && (
              <button
                type="button"
                className="search-box__clear"
                onClick={() => setSearchQuery('')}
                aria-label="Effacer la recherche"
              >
                <X size={13} />
              </button>
            )}
          </div>

          {activeTab === 'architecture' && searchOpen && searchQuery.trim().length > 0 && (
            <div className="search-dropdown">
              {searchResults.length === 0 ? (
                <p className="search-empty">Aucun style ou sous-genre trouvé.</p>
              ) : (
                searchResults.map(({ era, idx, reason }) => (
                  <button
                    key={era.id}
                    type="button"
                    className="search-result"
                    onClick={() => handleJumpTo(idx)}
                  >
                    <span
                      className="search-result__dot"
                      style={{ backgroundColor: era.accentColor }}
                    />
                    <span className="search-result__text">
                      <strong>{era.name}</strong>
                      <small>{reason}</small>
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        <div className="top-hint">
          {activeTab === 'architecture' ? (
            <>
              <MoveHorizontal size={14} />
              <span>Glissez · Molette · Flèches</span>
            </>
          ) : (
            <>
              <Sparkles size={14} />
              <span>Cliquer une carte · Liens directs</span>
            </>
          )}
        </div>
      </header>

      {activeTab === 'architecture' ? (
        <>
          <main className="main-stage">
            <CylinderStage
              eras={ARCHITECTURAL_ERAS}
              targetIndex={activeIndex}
              externalPosRef={externalPosRef}
              isExternalDraggingRef={isExternalDraggingRef}
              onPosChange={handlePosChange}
              onActiveIndexChange={setActiveIndex}
              onOpenMoodboard={setSelectedEra}
            />
          </main>

          <TimelineScrubber
            eras={ARCHITECTURAL_ERAS}
            activeIndex={activeIndex}
            continuousPos={continuousPos}
            onSelectEra={setActiveIndex}
            onDragStart={handleTimelineDragStart}
            onDragMove={handleTimelineDragMove}
            onDragEnd={handleTimelineDragEnd}
          />
        </>
      ) : activeTab === 'design' ? (
        <main className="main-stage main-stage--fresco">
          <DesignFrescoView
            styles={DESIGN_STYLES}
            searchQuery={searchQuery}
            onSelectStyle={(style) => {
              setSelectedDesign(style);
              setDesignAccent(style.accentColor);
            }}
            onHoverAccent={setDesignAccent}
          />
        </main>
      ) : (
        <main className="main-stage main-stage--fresco">
          <InteriorFrescoView
            styles={INTERIOR_STYLES}
            searchQuery={searchQuery}
            onSelectStyle={(style) => {
              setSelectedInterior(style);
              setInteriorAccent(style.accentColor);
            }}
            onHoverAccent={setInteriorAccent}
          />
        </main>
      )}

      <MoodboardModal
        era={selectedEra}
        total={ARCHITECTURAL_ERAS.length}
        onClose={() => setSelectedEra(null)}
        onNavigate={handleModalNavigate}
      />

      <DesignStyleModal
        styleItem={selectedDesign}
        total={DESIGN_STYLES.length}
        onClose={() => setSelectedDesign(null)}
        onNavigate={handleDesignModalNavigate}
      />

      <InteriorStyleModal
        styleItem={selectedInterior}
        total={INTERIOR_STYLES.length}
        onClose={() => setSelectedInterior(null)}
        onNavigate={handleInteriorModalNavigate}
      />
    </div>
  );
}

export default App;
