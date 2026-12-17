import React from 'react';
import type { AnimalId } from '../data/curriculumData';

interface AnimalSvgProps {
  animalId: AnimalId;
  silhouette?: boolean;
  className?: string;
  animateMode?: 'none' | 'idle' | 'hop' | 'wiggle';
}

export const AnimalSvg: React.FC<AnimalSvgProps> = ({
  animalId,
  silhouette = false,
  className = 'w-32 h-32',
  animateMode = 'none',
}) => {
  const animClass =
    animateMode === 'hop'
      ? 'animate-hop'
      : animateMode === 'wiggle'
        ? 'animate-wiggle'
        : animateMode === 'idle'
          ? 'animate-float-idle'
          : '';

  const silhouetteFilter = silhouette ? 'brightness-0 opacity-85' : '';

  return (
    <div className={`inline-flex items-center justify-center select-none ${animClass} ${className}`}>
      <svg
        viewBox="0 0 160 160"
        className={`w-full h-full drop-shadow-sm transition-all duration-200 ${silhouetteFilter}`}
        role="img"
        aria-label={silhouette ? 'Siluet hewan misterius' : `Ilustrasi ${animalId}`}
      >
        {animalId === 'ayam' && (
          <g>
            {/* Legs (2) */}
            <path d="M68 124 L68 144 M68 144 L60 148 M68 144 L75 148" stroke="#EA580C" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <path d="M94 124 L94 144 M94 144 L87 148 M94 144 L102 148" stroke="#EA580C" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            {/* Tail feathers */}
            <path d="M35 84 Q18 68 28 54 Q40 62 48 74 Z" fill="#F97316" />
            <path d="M34 92 Q15 84 22 70 Q36 74 46 84 Z" fill="#DC2626" />
            {/* Body */}
            <ellipse cx="80" cy="95" rx="42" ry="34" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
            {/* Wing */}
            <path d="M56 88 Q82 78 92 102 Q72 114 54 102 Z" fill="#FDE68A" stroke="#F59E0B" strokeWidth="2.5" />
            {/* Head */}
            <circle cx="104" cy="56" r="24" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
            {/* Comb (Jengger) */}
            <path d="M92 34 Q96 18 104 28 Q112 16 118 30 Q124 24 122 38 Z" fill="#EF4444" />
            {/* Wattle */}
            <ellipse cx="116" cy="70" rx="5" ry="7" fill="#EF4444" />
            {/* Beak */}
            <polygon points="124,52 142,58 124,65" fill="#F97316" stroke="#EA580C" strokeWidth="2" strokeLinejoin="round" />
            {/* Eye & Cheek */}
            <circle cx="110" cy="50" r="4" fill="#1E293B" />
            <circle cx="111.5" cy="48.5" r="1.4" fill="#FFFFFF" />
            <circle cx="102" cy="59" r="4.5" fill="#FCA5A5" opacity="0.7" />
          </g>
        )}

        {animalId === 'bebek' && (
          <g>
            {/* Webbed Feet (2) */}
            <path d="M68 126 L68 143" stroke="#EA580C" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M58 145 Q68 140 78 145 L68 149 Z" fill="#F97316" />
            <path d="M96 126 L96 143" stroke="#EA580C" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M86 145 Q96 140 106 145 L96 149 Z" fill="#F97316" />
            {/* Body */}
            <ellipse cx="78" cy="100" rx="44" ry="31" fill="#FDE047" stroke="#EAB308" strokeWidth="3" />
            {/* Tail */}
            <path d="M36 92 L20 76 L42 84 Z" fill="#FACC15" stroke="#EAB308" strokeWidth="2.5" strokeLinejoin="round" />
            {/* Wing */}
            <path d="M56 92 Q86 84 96 105 Q74 116 54 106 Z" fill="#FEF08A" stroke="#EAB308" strokeWidth="2.5" />
            {/* Neck & Head */}
            <circle cx="106" cy="58" r="23" fill="#FDE047" stroke="#EAB308" strokeWidth="3" />
            {/* Tuft */}
            <path d="M100 35 Q104 24 111 35" stroke="#EAB308" strokeWidth="3" strokeLinecap="round" fill="none" />
            {/* Flat Duck Bill */}
            <path d="M124 56 Q148 54 146 64 Q144 72 122 68 Z" fill="#F97316" stroke="#EA580C" strokeWidth="2.5" />
            {/* Eye & Cheek */}
            <circle cx="112" cy="52" r="4" fill="#1E293B" />
            <circle cx="113.5" cy="50.5" r="1.4" fill="#FFFFFF" />
            <circle cx="104" cy="61" r="4.5" fill="#FCA5A5" opacity="0.7" />
          </g>
        )}

        {animalId === 'kucing' && (
          <g>
            {/* Tail */}
            <path d="M40 112 Q14 96 24 68 Q30 58 38 66" stroke="#FB923C" strokeWidth="10" strokeLinecap="round" fill="none" />
            {/* 4 Legs */}
            <rect x="46" y="114" width="11" height="28" rx="5.5" fill="#FDBA74" stroke="#EA580C" strokeWidth="2.5" />
            <rect x="64" y="116" width="11" height="26" rx="5.5" fill="#FB923C" stroke="#EA580C" strokeWidth="2.5" />
            <rect x="86" y="116" width="11" height="26" rx="5.5" fill="#FB923C" stroke="#EA580C" strokeWidth="2.5" />
            <rect x="103" y="114" width="11" height="28" rx="5.5" fill="#FDBA74" stroke="#EA580C" strokeWidth="2.5" />
            {/* Body */}
            <ellipse cx="80" cy="102" rx="38" ry="26" fill="#FDBA74" stroke="#EA580C" strokeWidth="3" />
            {/* Belly patch */}
            <ellipse cx="80" cy="108" rx="22" ry="15" fill="#FFF7ED" />
            {/* Ears */}
            <polygon points="50,48 56,22 72,38" fill="#FB923C" stroke="#EA580C" strokeWidth="3" strokeLinejoin="round" />
            <polygon points="54,43 58,28 67,38" fill="#FDA4AF" />
            <polygon points="110,48 104,22 88,38" fill="#FB923C" stroke="#EA580C" strokeWidth="3" strokeLinejoin="round" />
            <polygon points="106,43 102,28 93,38" fill="#FDA4AF" />
            {/* Head */}
            <ellipse cx="80" cy="58" rx="32" ry="27" fill="#FDBA74" stroke="#EA580C" strokeWidth="3" />
            {/* Stripes */}
            <path d="M76 32 L76 40 M84 32 L84 40" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
            {/* Eyes */}
            <circle cx="67" cy="56" r="4.2" fill="#1E293B" />
            <circle cx="68.5" cy="54.5" r="1.5" fill="#FFFFFF" />
            <circle cx="93" cy="56" r="4.2" fill="#1E293B" />
            <circle cx="94.5" cy="54.5" r="1.5" fill="#FFFFFF" />
            {/* Nose & Smile */}
            <polygon points="77,63 83,63 80,67" fill="#F43F5E" />
            <path d="M74 70 Q80 75 80 68 Q80 75 86 70" stroke="#1E293B" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            {/* Whiskers */}
            <path d="M44 58 L58 60 M44 65 L58 65 M116 58 L102 60 M116 65 L102 65" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
            <circle cx="59" cy="64" r="4.5" fill="#FDA4AF" opacity="0.7" />
            <circle cx="101" cy="64" r="4.5" fill="#FDA4AF" opacity="0.7" />
          </g>
        )}

        {animalId === 'kelinci' && (
          <g>
            {/* Fluffy tail */}
            <circle cx="38" cy="112" r="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
            {/* 4 Paws/Legs */}
            <ellipse cx="55" cy="136" rx="11" ry="7" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="2.5" />
            <ellipse cx="73" cy="138" rx="9" ry="6" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" />
            <ellipse cx="91" cy="138" rx="9" ry="6" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" />
            <ellipse cx="107" cy="136" rx="11" ry="7" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="2.5" />
            {/* Body */}
            <ellipse cx="80" cy="108" rx="36" ry="28" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
            <ellipse cx="80" cy="112" rx="22" ry="17" fill="#FFF1F2" />
            {/* Long Ears */}
            <ellipse cx="64" cy="34" rx="10" ry="25" transform="rotate(-10 64 34)" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
            <ellipse cx="64" cy="35" rx="5" ry="17" transform="rotate(-10 64 35)" fill="#FECDD3" />
            <ellipse cx="96" cy="34" rx="10" ry="25" transform="rotate(10 96 34)" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
            <ellipse cx="96" cy="35" rx="5" ry="17" transform="rotate(10 96 35)" fill="#FECDD3" />
            {/* Head */}
            <ellipse cx="80" cy="68" rx="30" ry="25" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
            {/* Eyes */}
            <circle cx="68" cy="65" r="4.2" fill="#1E293B" />
            <circle cx="69.5" cy="63.5" r="1.5" fill="#FFFFFF" />
            <circle cx="92" cy="65" r="4.2" fill="#1E293B" />
            <circle cx="93.5" cy="63.5" r="1.5" fill="#FFFFFF" />
            {/* Pink nose & cheeks */}
            <ellipse cx="80" cy="72" rx="4" ry="3" fill="#FB7185" />
            <path d="M74 77 Q80 82 86 77" stroke="#1E293B" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <circle cx="60" cy="73" r="4.5" fill="#FECDD3" />
            <circle cx="100" cy="73" r="4.5" fill="#FECDD3" />
          </g>
        )}

        {animalId === 'sapi' && (
          <g>
            {/* Tail */}
            <path d="M34 94 Q20 106 24 122" stroke="#475569" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <ellipse cx="24" cy="124" rx="5" ry="7" fill="#1E293B" />
            {/* 4 Legs */}
            <rect x="46" y="114" width="11" height="28" rx="4" fill="#FFFFFF" stroke="#475569" strokeWidth="2.5" />
            <rect x="64" y="116" width="11" height="26" rx="4" fill="#FFFFFF" stroke="#475569" strokeWidth="2.5" />
            <rect x="86" y="116" width="11" height="26" rx="4" fill="#FFFFFF" stroke="#475569" strokeWidth="2.5" />
            <rect x="103" y="114" width="11" height="28" rx="4" fill="#FFFFFF" stroke="#475569" strokeWidth="2.5" />
            {/* Hooves */}
            <rect x="46" y="135" width="11" height="7" rx="2" fill="#1E293B" />
            <rect x="64" y="135" width="11" height="7" rx="2" fill="#1E293B" />
            <rect x="86" y="135" width="11" height="7" rx="2" fill="#1E293B" />
            <rect x="103" y="135" width="11" height="7" rx="2" fill="#1E293B" />
            {/* Body */}
            <ellipse cx="80" cy="98" rx="44" ry="29" fill="#FFFFFF" stroke="#475569" strokeWidth="3" />
            {/* Cow spots */}
            <circle cx="56" cy="92" r="10" fill="#1E293B" />
            <circle cx="98" cy="104" r="9" fill="#1E293B" />
            <circle cx="78" cy="84" r="7" fill="#1E293B" />
            {/* Horns & Ears */}
            <path d="M56 38 Q48 24 60 28" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
            <path d="M104 38 Q112 24 100 28" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
            <ellipse cx="46" cy="50" rx="10" ry="5" transform="rotate(-20 46 50)" fill="#FFFFFF" stroke="#475569" strokeWidth="2.5" />
            <ellipse cx="114" cy="50" rx="10" ry="5" transform="rotate(20 114 50)" fill="#FFFFFF" stroke="#475569" strokeWidth="2.5" />
            {/* Head */}
            <ellipse cx="80" cy="56" rx="28" ry="25" fill="#FFFFFF" stroke="#475569" strokeWidth="3" />
            <circle cx="66" cy="44" r="8" fill="#1E293B" />
            {/* Eyes */}
            <circle cx="69" cy="52" r="4" fill="#1E293B" />
            <circle cx="70.2" cy="50.5" r="1.3" fill="#FFFFFF" />
            <circle cx="91" cy="52" r="4" fill="#1E293B" />
            <circle cx="92.2" cy="50.5" r="1.3" fill="#FFFFFF" />
            {/* Pink Muzzle */}
            <ellipse cx="80" cy="69" rx="20" ry="12" fill="#FECDD3" stroke="#FB7185" strokeWidth="2" />
            <circle cx="73" cy="67" r="2.5" fill="#BE123C" />
            <circle cx="87" cy="67" r="2.5" fill="#BE123C" />
            <path d="M74 74 Q80 78 86 74" stroke="#881337" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        )}

        {animalId === 'kambing' && (
          <g>
            {/* 4 Legs */}
            <rect x="48" y="114" width="10" height="28" rx="4" fill="#F5F5F4" stroke="#78716C" strokeWidth="2.5" />
            <rect x="65" y="116" width="10" height="26" rx="4" fill="#E7E5E4" stroke="#78716C" strokeWidth="2.5" />
            <rect x="86" y="116" width="10" height="26" rx="4" fill="#E7E5E4" stroke="#78716C" strokeWidth="2.5" />
            <rect x="103" y="114" width="10" height="28" rx="4" fill="#F5F5F4" stroke="#78716C" strokeWidth="2.5" />
            {/* Body */}
            <ellipse cx="80" cy="100" rx="40" ry="26" fill="#F5F5F4" stroke="#78716C" strokeWidth="3" />
            <ellipse cx="92" cy="96" rx="14" ry="12" fill="#D6D3D1" />
            {/* Tail */}
            <path d="M40 90 L28 80" stroke="#78716C" strokeWidth="6" strokeLinecap="round" />
            {/* Horns */}
            <path d="M66 35 Q58 18 70 22" stroke="#A16207" strokeWidth="5" strokeLinecap="round" fill="none" />
            <path d="M94 35 Q102 18 90 22" stroke="#A16207" strokeWidth="5" strokeLinecap="round" fill="none" />
            {/* Ears */}
            <ellipse cx="48" cy="52" rx="10" ry="5" transform="rotate(-25 48 52)" fill="#E7E5E4" stroke="#78716C" strokeWidth="2.5" />
            <ellipse cx="112" cy="52" rx="10" ry="5" transform="rotate(25 112 52)" fill="#E7E5E4" stroke="#78716C" strokeWidth="2.5" />
            {/* Head */}
            <ellipse cx="80" cy="57" rx="26" ry="24" fill="#F5F5F4" stroke="#78716C" strokeWidth="3" />
            {/* Beard */}
            <path d="M75 79 L80 90 L85 79 Z" fill="#D6D3D1" stroke="#78716C" strokeWidth="2" />
            {/* Eyes */}
            <circle cx="69" cy="54" r="3.8" fill="#1E293B" />
            <circle cx="70" cy="52.5" r="1.3" fill="#FFFFFF" />
            <circle cx="91" cy="54" r="3.8" fill="#1E293B" />
            <circle cx="92" cy="52.5" r="1.3" fill="#FFFFFF" />
            <path d="M74 68 Q80 72 86 68" stroke="#44403C" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <circle cx="60" cy="62" r="4" fill="#FECDD3" opacity="0.7" />
            <circle cx="100" cy="62" r="4" fill="#FECDD3" opacity="0.7" />
          </g>
        )}

        {animalId === 'domba' && (
          <g>
            {/* 4 Legs */}
            <rect x="49" y="116" width="10" height="26" rx="4" fill="#475569" />
            <rect x="65" y="118" width="10" height="24" rx="4" fill="#334155" />
            <rect x="86" y="118" width="10" height="24" rx="4" fill="#334155" />
            <rect x="102" y="116" width="10" height="26" rx="4" fill="#475569" />
            {/* Fluffy Cloud Wool Body */}
            <circle cx="56" cy="94" r="20" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
            <circle cx="104" cy="94" r="20" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
            <circle cx="68" cy="80" r="22" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
            <circle cx="92" cy="80" r="22" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
            <circle cx="68" cy="106" r="20" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
            <circle cx="92" cy="106" r="20" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
            <circle cx="80" cy="94" r="24" fill="#FFFFFF" />
            {/* Ears */}
            <ellipse cx="48" cy="58" rx="11" ry="6" transform="rotate(-15 48 58)" fill="#FFE4E6" stroke="#64748B" strokeWidth="2.5" />
            <ellipse cx="112" cy="58" rx="11" ry="6" transform="rotate(15 112 58)" fill="#FFE4E6" stroke="#64748B" strokeWidth="2.5" />
            {/* Face */}
            <ellipse cx="80" cy="64" rx="24" ry="22" fill="#FEF3C7" stroke="#94A3B8" strokeWidth="2.5" />
            {/* Top Wool Puff */}
            <circle cx="72" cy="42" r="9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <circle cx="84" cy="40" r="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <circle cx="93" cy="44" r="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            {/* Eyes */}
            <circle cx="70" cy="62" r="4" fill="#1E293B" />
            <circle cx="71.3" cy="60.5" r="1.4" fill="#FFFFFF" />
            <circle cx="90" cy="62" r="4" fill="#1E293B" />
            <circle cx="91.3" cy="60.5" r="1.4" fill="#FFFFFF" />
            <path d="M75 73 Q80 77 85 73" stroke="#475569" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <circle cx="63" cy="69" r="4" fill="#FDA4AF" opacity="0.7" />
            <circle cx="97" cy="69" r="4" fill="#FDA4AF" opacity="0.7" />
          </g>
        )}

        {animalId === 'gajah' && (
          <g>
            {/* 4 Sturdy Legs */}
            <rect x="44" y="112" width="15" height="30" rx="6" fill="#94A3B8" stroke="#475569" strokeWidth="2.5" />
            <rect x="63" y="114" width="14" height="28" rx="6" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" />
            <rect x="83" y="114" width="14" height="28" rx="6" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" />
            <rect x="101" y="112" width="15" height="30" rx="6" fill="#94A3B8" stroke="#475569" strokeWidth="2.5" />
            {/* Big Body */}
            <ellipse cx="80" cy="96" rx="44" ry="32" fill="#94A3B8" stroke="#475569" strokeWidth="3" />
            {/* Big Floppy Ears */}
            <ellipse cx="42" cy="58" rx="18" ry="24" fill="#94A3B8" stroke="#475569" strokeWidth="3" />
            <ellipse cx="42" cy="60" rx="11" ry="16" fill="#FECDD3" />
            <ellipse cx="118" cy="58" rx="18" ry="24" fill="#94A3B8" stroke="#475569" strokeWidth="3" />
            <ellipse cx="118" cy="60" rx="11" ry="16" fill="#FECDD3" />
            {/* Head */}
            <circle cx="80" cy="58" r="29" fill="#CBD5E1" stroke="#475569" strokeWidth="3" />
            {/* Eyes */}
            <circle cx="67" cy="52" r="4" fill="#1E293B" />
            <circle cx="68.3" cy="50.5" r="1.3" fill="#FFFFFF" />
            <circle cx="93" cy="52" r="4" fill="#1E293B" />
            <circle cx="94.3" cy="50.5" r="1.3" fill="#FFFFFF" />
            {/* Cute Tusks */}
            <path d="M65 68 Q60 76 67 78" stroke="#FEF9C3" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <path d="M95 68 Q100 76 93 78" stroke="#FEF9C3" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            {/* Trunk (Belalai) */}
            <path d="M74 62 Q74 92 94 88 Q102 86 98 78" stroke="#94A3B8" strokeWidth="12" strokeLinecap="round" fill="none" />
            <path d="M74 62 Q74 92 94 88 Q102 86 98 78" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.35" />
            {/* Cheeks */}
            <circle cx="60" cy="62" r="4.5" fill="#FDA4AF" opacity="0.7" />
            <circle cx="100" cy="62" r="4.5" fill="#FDA4AF" opacity="0.7" />
          </g>
        )}
      </svg>
    </div>
  );
};
