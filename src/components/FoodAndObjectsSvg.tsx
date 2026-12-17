import React from 'react';
import type { FoodId } from '../data/curriculumData';

export const FoodSvg: React.FC<{ foodId: FoodId; className?: string }> = ({
  foodId,
  className = 'w-16 h-16',
}) => {
  return (
    <svg viewBox="0 0 80 80" className={className} role="img" aria-label={foodId}>
      {foodId === 'rumput' && (
        <g>
          <path d="M18 64 Q16 32 28 18 Q28 40 34 64 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M32 64 Q38 22 46 14 Q46 38 48 64 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M46 64 Q58 30 66 24 Q60 46 58 64 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="14" y="60" width="52" height="8" rx="4" fill="#16A34A" />
        </g>
      )}
      {foodId === 'wortel' && (
        <g>
          <path d="M48 22 Q54 8 64 12 Q56 22 50 26 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
          <path d="M44 20 Q44 6 54 6 Q52 18 48 24 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
          <path d="M22 62 Q18 66 24 66 Q44 52 54 32 Q58 24 48 20 Q40 16 34 24 Q24 42 22 62 Z" fill="#F97316" stroke="#C2410C" strokeWidth="2.5" />
          <path d="M36 34 L43 38 M31 44 L37 47" stroke="#FED7AA" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}
      {foodId === 'jagung' && (
        <g>
          <ellipse cx="40" cy="38" rx="14" ry="22" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
          <path d="M33 24 L33 50 M40 20 L40 54 M47 24 L47 50" stroke="#EAB308" strokeWidth="2" />
          <path d="M28 32 L52 32 M27 40 L53 40 M29 48 L51 48" stroke="#EAB308" strokeWidth="2" />
          <path d="M24 38 Q22 60 40 66 Q30 52 28 38 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
          <path d="M56 38 Q58 60 40 66 Q50 52 52 38 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
        </g>
      )}
      {foodId === 'ikan' && (
        <g>
          <polygon points="14,40 26,28 26,52" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="45" cy="40" rx="22" ry="14" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M40 26 L46 18 L52 26" fill="#0EA5E9" stroke="#0284C7" strokeWidth="2" />
          <circle cx="57" cy="37" r="2.8" fill="#0F172A" />
          <circle cx="58" cy="36" r="1" fill="#FFFFFF" />
          <path d="M48 34 Q44 40 48 46" stroke="#E0F2FE" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};

interface KandangSvgProps {
  roofColor: string;
  wallColor: string;
  doorColor: string;
  fenceColor: string;
  onPartClick?: (part: 'roof' | 'wall' | 'door' | 'fence') => void;
  activePart?: 'roof' | 'wall' | 'door' | 'fence' | null;
}

export const KandangSvg: React.FC<KandangSvgProps> = ({
  roofColor,
  wallColor,
  doorColor,
  fenceColor,
  onPartClick,
  activePart,
}) => {
  return (
    <svg viewBox="0 0 320 240" className="w-full max-w-sm h-auto drop-shadow-sm select-none">
      {/* Ground grass */}
      <ellipse cx="160" cy="212" rx="140" ry="18" fill="#DCFCE7" />

      {/* Fence (Pagar) */}
      <g
        onClick={() => onPartClick?.('fence')}
        className={onPartClick ? 'cursor-pointer transition-opacity hover:opacity-90' : ''}
      >
        <rect x="24" y="156" width="272" height="10" rx="4" fill={fenceColor} stroke="#334155" strokeWidth="2" />
        <rect x="24" y="180" width="272" height="10" rx="4" fill={fenceColor} stroke="#334155" strokeWidth="2" />
        {[34, 62, 248, 276].map((x) => (
          <path
            key={x}
            d={`M${x} 142 L${x + 6} 134 L${x + 12} 142 L${x + 12} 204 L${x} 204 Z`}
            fill={fenceColor}
            stroke={activePart === 'fence' ? '#0F172A' : '#334155'}
            strokeWidth={activePart === 'fence' ? '3.5' : '2'}
          />
        ))}
      </g>

      {/* Wall (Dinding Kandang) */}
      <g
        onClick={() => onPartClick?.('wall')}
        className={onPartClick ? 'cursor-pointer transition-opacity hover:opacity-90' : ''}
      >
        <rect
          x="84"
          y="100"
          width="152"
          height="104"
          rx="6"
          fill={wallColor}
          stroke={activePart === 'wall' ? '#0F172A' : '#334155'}
          strokeWidth={activePart === 'wall' ? '4' : '2.5'}
        />
        {/* Wooden plank lines */}
        <line x1="86" y1="134" x2="234" y2="134" stroke="#0F172A" strokeOpacity="0.12" strokeWidth="2" />
        <line x1="86" y1="168" x2="234" y2="168" stroke="#0F172A" strokeOpacity="0.12" strokeWidth="2" />
      </g>

      {/* Door (Pintu) */}
      <g
        onClick={() => onPartClick?.('door')}
        className={onPartClick ? 'cursor-pointer transition-opacity hover:opacity-90' : ''}
      >
        <path
          d="M134 204 L134 142 Q160 124 186 142 L186 204 Z"
          fill={doorColor}
          stroke={activePart === 'door' ? '#0F172A' : '#334155'}
          strokeWidth={activePart === 'door' ? '4' : '2.5'}
        />
        <circle cx="174" cy="174" r="4" fill="#FDE047" stroke="#334155" strokeWidth="1.5" />
      </g>

      {/* Roof (Atap) */}
      <g
        onClick={() => onPartClick?.('roof')}
        className={onPartClick ? 'cursor-pointer transition-opacity hover:opacity-90' : ''}
      >
        <polygon
          points="160,30 62,106 258,106"
          fill={roofColor}
          stroke={activePart === 'roof' ? '#0F172A' : '#334155'}
          strokeWidth={activePart === 'roof' ? '4' : '2.5'}
          strokeLinejoin="round"
        />
        {/* Little attic window */}
        <circle cx="160" cy="78" r="12" fill="#FEF9C3" stroke="#334155" strokeWidth="2" />
      </g>
    </svg>
  );
};
