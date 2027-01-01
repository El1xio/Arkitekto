import React from 'react';

interface BlueprintSvgProps {
  eraId: string;
  className?: string;
}

const ALIAS_MAP: Record<string, string> = {
  egyptian: 'ancient-east',
  mesopotamian: 'ancient-east',
  greek: 'classical',
  'roman-antique': 'classical',
  cycladic: 'mediterranean',
  provencal: 'mediterranean',
  adobe: 'precolumbian',
  moorish: 'islamic',
  ottoman: 'islamic',
  mughal: 'islamic',
  chinese: 'asian',
  japanese: 'asian',
  khmer: 'asian',
  romanesque: 'roman',
  'renaissance-it': 'renaissance',
  'renaissance-fr': 'renaissance',
  rococo: 'baroque',
  'colonial-es': 'colonial',
  'colonial-fr': 'colonial',
  georgian: 'colonial',
  'indo-saracenic': 'islamic',
  haussmann: 'eclectic',
  victorian: 'gothic',
  'iron-glass': 'hightech',
  secession: 'art-nouveau',
  streamline: 'art-deco',
  bauhaus: 'modernism',
  midcentury: 'modernism',
  metabolism: 'brutalism',
  minimalism: 'modernism',
  parametric: 'biophilic',
};

export const BlueprintSvg: React.FC<BlueprintSvgProps> = ({ eraId, className = '' }) => {
  const key = ALIAS_MAP[eraId] || eraId;

  const renderDrawing = () => {
    switch (key) {
      case 'megalithic':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="90" x2="148" y2="90" opacity="0.55" />
            <rect x="26" y="44" width="12" height="46" />
            <rect x="54" y="44" width="12" height="46" />
            <rect x="22" y="33" width="48" height="11" />
            <path d="M84 90 L88 46 L102 46 L106 90" />
            <rect x="116" y="54" width="10" height="36" />
            <rect x="130" y="36" width="10" height="54" />
            <circle cx="80" cy="19" r="5" opacity="0.65" />
          </g>
        );
      case 'ancient-east':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="10" y1="90" x2="150" y2="90" opacity="0.55" />
            <polygon points="16,90 56,28 96,90" />
            <line x1="56" y1="28" x2="68" y2="90" opacity="0.45" />
            <path d="M98 90 L98 74 L108 74 L108 58 L118 58 L118 42 L134 42 L134 58 L142 58 L142 74 L148 74 L148 90" />
          </g>
        );
      case 'classical':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="16" y1="90" x2="144" y2="90" />
            <line x1="20" y1="84" x2="140" y2="84" />
            <polygon points="18,40 80,15 142,40" />
            <polygon points="28,37 80,19 132,37" opacity="0.5" />
            <line x1="20" y1="45" x2="140" y2="45" />
            {[30, 50, 70, 90, 110, 130].map((x) => (
              <g key={x}>
                <line x1={x - 3} y1="45" x2={x - 4} y2="84" />
                <line x1={x + 3} y1="45" x2={x + 4} y2="84" />
              </g>
            ))}
          </g>
        );
      case 'mediterranean':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="90" x2="148" y2="90" opacity="0.55" />
            <rect x="20" y="58" width="38" height="32" />
            <path d="M26 58 A13 12 0 0 1 52 58" />
            <rect x="58" y="46" width="44" height="44" />
            <path d="M64 46 A16 14 0 0 1 96 46" />
            <rect x="108" y="64" width="30" height="26" />
            <path d="M104 64 L123 30 L142 64 Z" />
          </g>
        );
      case 'byzantine':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="14" y1="90" x2="146" y2="90" />
            <path d="M46 46 A34 30 0 0 1 114 46" />
            <line x1="46" y1="46" x2="46" y2="56" />
            <line x1="114" y1="46" x2="114" y2="56" />
            <line x1="80" y1="16" x2="80" y2="8" />
            <path d="M22 62 A18 16 0 0 1 46 50" />
            <path d="M138 62 A18 16 0 0 0 114 50" />
            <path d="M36 90 L36 74 A10 10 0 1 1 56 74 L56 90" />
            <path d="M68 90 L68 72 A12 12 0 1 1 92 72 L92 90" />
            <path d="M104 90 L104 74 A10 10 0 1 1 124 74 L124 90" />
          </g>
        );
      case 'islamic':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="90" x2="148" y2="90" />
            <path d="M54 52 C50 38, 66 24, 80 12 C94 24, 110 38, 106 52 Z" />
            <rect x="44" y="52" width="72" height="38" />
            <path d="M66 90 L66 72 Q80 56 94 72 L94 90" />
            <rect x="20" y="24" width="10" height="66" />
            <path d="M20 24 L25 12 L30 24" />
            <rect x="130" y="24" width="10" height="66" />
            <path d="M130 24 L135 12 L140 24" />
          </g>
        );
      case 'asian':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="14" y1="90" x2="146" y2="90" />
            <path d="M26 70 Q80 62 134 70 L118 58 L42 58 Z" />
            <path d="M36 52 Q80 45 124 52 L110 40 L50 40 Z" />
            <path d="M46 34 Q80 28 114 34 L98 22 L62 22 Z" />
            <line x1="80" y1="22" x2="80" y2="8" />
            <line x1="46" y1="70" x2="46" y2="90" />
            <line x1="114" y1="70" x2="114" y2="90" />
          </g>
        );
      case 'precolumbian':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="10" y1="90" x2="150" y2="90" />
            <path d="M18 90 L28 76 L32 76 L40 62 L44 62 L52 48 L56 48 L64 34 L96 34 L104 48 L108 48 L116 62 L120 62 L128 76 L132 76 L142 90" />
            <rect x="66" y="20" width="28" height="14" />
            <line x1="70" y1="34" x2="62" y2="90" opacity="0.7" />
            <line x1="90" y1="34" x2="98" y2="90" opacity="0.7" />
          </g>
        );
      case 'roman':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="14" y1="90" x2="146" y2="90" />
            <rect x="22" y="26" width="22" height="64" />
            <rect x="116" y="26" width="22" height="64" />
            <path d="M20 26 L33 14 L46 26" />
            <path d="M114 26 L127 14 L140 26" />
            <rect x="44" y="42" width="72" height="48" />
            <path d="M64 90 L64 68 A16 16 0 0 1 96 68 L96 90" />
            <circle cx="80" cy="52" r="5" />
          </g>
        );
      case 'gothic':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="16" y1="90" x2="144" y2="90" />
            <line x1="56" y1="90" x2="56" y2="38" />
            <line x1="104" y1="90" x2="104" y2="38" />
            <path d="M56 42 Q66 18 80 12 Q94 18 104 42" />
            <circle cx="80" cy="48" r="10" />
            <line x1="28" y1="90" x2="28" y2="44" />
            <line x1="132" y1="90" x2="132" y2="44" />
            <path d="M28 52 Q42 42 56 40" />
            <path d="M132 52 Q118 42 104 40" />
          </g>
        );
      case 'renaissance':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="14" y1="90" x2="146" y2="90" />
            <path d="M50 50 Q52 24 80 18 Q108 24 110 50" />
            <rect x="75" y="10" width="10" height="8" />
            <rect x="48" y="50" width="64" height="10" />
            {[26, 44, 62, 80, 98, 116].map((x) => (
              <path key={x} d={`M${x} 90 L${x} 74 A9 9 0 0 1 ${x + 18} 74 L${x + 18} 90`} />
            ))}
          </g>
        );
      case 'baroque':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="90" x2="148" y2="90" />
            <path d="M16 74 Q42 84 62 72" />
            <path d="M144 74 Q118 84 98 72" />
            <path d="M60 54 L60 90 M100 54 L100 90" />
            <polygon points="56,56 80,44 104,56" />
            <path d="M62 44 A18 22 0 0 1 98 44" />
            <line x1="80" y1="22" x2="80" y2="10" />
          </g>
        );
      case 'colonial':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="90" x2="148" y2="90" />
            <polygon points="18,46 80,22 142,46" />
            <rect x="26" y="46" width="108" height="44" />
            <line x1="20" y1="68" x2="140" y2="68" />
            {[32, 54, 76, 98, 120].map((x) => (
              <line key={x} x1={x} y1="46" x2={x} y2="90" opacity="0.7" />
            ))}
          </g>
        );
      case 'neoclassical':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="90" x2="148" y2="90" />
            <path d="M58 46 A22 24 0 0 1 102 46" />
            <polygon points="48,56 80,44 112,56" />
            <rect x="22" y="56" width="116" height="34" />
            {[32, 46, 62, 74, 86, 98, 114, 128].map((x) => (
              <line key={x} x1={x} y1="56" x2={x} y2="90" opacity="0.65" />
            ))}
          </g>
        );
      case 'eclectic':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="90" x2="148" y2="90" />
            <path d="M22 44 L34 28 L126 28 L138 44 Z" />
            <path d="M56 28 Q80 6 104 28" />
            <rect x="22" y="44" width="116" height="46" />
            <line x1="22" y1="66" x2="138" y2="66" opacity="0.6" />
          </g>
        );
      case 'arts-crafts':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="10" y1="90" x2="150" y2="90" />
            <polygon points="14,54 80,38 146,54" />
            <rect x="34" y="54" width="92" height="16" />
            <rect x="46" y="70" width="68" height="20" />
            <rect x="74" y="24" width="12" height="24" />
          </g>
        );
      case 'art-nouveau':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="16" y1="90" x2="144" y2="90" />
            <path d="M26 90 C26 52, 48 18, 80 18 C112 18, 134 52, 134 90" />
            <path d="M80 18 C72 34, 58 40, 50 56 C44 68, 56 76, 62 66" opacity="0.85" />
            <path d="M80 18 C88 34, 102 40, 110 56 C116 68, 104 76, 98 66" opacity="0.85" />
            <circle cx="80" cy="54" r="6" />
          </g>
        );
      case 'expressionism':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="90" x2="148" y2="90" />
            <path d="M30 90 C32 62, 54 64, 58 34 C60 16, 96 14, 98 34 C100 58, 126 62, 130 90" />
            <ellipse cx="76" cy="52" rx="12" ry="7" opacity="0.7" />
          </g>
        );
      case 'art-deco':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="16" y1="90" x2="144" y2="90" />
            <path d="M36 90 L36 66 L50 66 L50 48 L64 48 L64 32 L74 32 L74 22 L80 8 L86 22 L86 32 L96 32 L96 48 L110 48 L110 66 L124 66 L124 90" />
          </g>
        );
      case 'modernism':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="14" y1="90" x2="146" y2="90" />
            <rect x="24" y="34" width="112" height="28" />
            <line x1="24" y1="45" x2="136" y2="45" />
            <line x1="24" y1="53" x2="136" y2="53" />
            {[34, 58, 82, 106, 126].map((x) => (
              <line key={x} x1={x} y1="62" x2={x} y2="90" />
            ))}
          </g>
        );
      case 'brutalism':
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="square" strokeLinejoin="miter">
            <line x1="14" y1="90" x2="146" y2="90" />
            <rect x="20" y="22" width="120" height="22" />
            <rect x="34" y="44" width="92" height="20" />
            <rect x="52" y="64" width="56" height="26" />
          </g>
        );
      case 'postmodern':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="14" y1="90" x2="146" y2="90" />
            <path d="M52 90 L52 20 L72 20 L80 32 L88 20 L108 20 L108 90" />
            <circle cx="80" cy="20" r="4" opacity="0.7" />
            <path d="M68 90 L68 72 A12 12 0 0 1 92 72 L92 90" />
          </g>
        );
      case 'hightech':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="14" y1="90" x2="146" y2="90" />
            <path d="M58 90 C54 54, 62 18, 80 12 C98 18, 106 54, 102 90" />
            <line x1="60" y1="74" x2="96" y2="44" opacity="0.55" />
            <line x1="100" y1="74" x2="64" y2="44" opacity="0.55" />
          </g>
        );
      case 'deconstructivism':
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="90" x2="148" y2="90" />
            <path d="M20 90 L44 36 L94 20 L138 56 L124 90" />
            <path d="M18 68 C52 24, 96 70, 142 26" opacity="0.9" />
          </g>
        );
      case 'biophilic':
      default:
        return (
          <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="90" x2="148" y2="90" />
            <path d="M16 90 C36 20, 74 22, 86 90" />
            <path d="M44 90 C60 28, 108 16, 144 90" opacity="0.85" />
            <circle cx="62" cy="40" r="2.2" fill="currentColor" opacity="0.7" />
            <circle cx="96" cy="36" r="2.2" fill="currentColor" opacity="0.7" />
          </g>
        );
    }
  };

  return (
    <svg viewBox="0 0 160 105" className={`blueprint-svg ${className}`} aria-hidden="true">
      <defs>
        <pattern id={`grid-${eraId}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="currentColor" strokeWidth="0.35" opacity="0.16" />
        </pattern>
      </defs>
      <rect width="160" height="105" fill={`url(#grid-${eraId})`} />
      {renderDrawing()}
    </svg>
  );
};
