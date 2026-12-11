import React from 'react';

export type MascotMood = 'idle' | 'happy' | 'thinking' | 'celebrating' | 'encouraging';

interface WaterDropletMascotProps {
  mood: MascotMood;
  message: string;
}

export const WaterDropletMascot: React.FC<WaterDropletMascotProps> = ({ mood, message }) => {
  return (
    <div className="flex items-end gap-2 select-none pointer-events-none">
      {/* Mascot SVG: Giọt Nước đeo kính, mặc áo blouse trắng */}
      <div
        className={`relative shrink-0 w-16 h-20 sm:w-20 sm:h-24 transition-transform duration-300 ${
          mood === 'celebrating' ? '-translate-y-1 scale-105' : 'animate-float-slow'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 120 142" className="w-full h-full drop-shadow-md overflow-visible">
          <defs>
            <linearGradient id="dropBodyGrad" x1="30%" y1="10%" x2="75%" y2="90%">
              <stop offset="0%" stopColor="#8be2ff" />
              <stop offset="55%" stopColor="#35b4f2" />
              <stop offset="100%" stopColor="#147ac6" />
            </linearGradient>
            <linearGradient id="coatGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e6f1fa" />
            </linearGradient>
          </defs>

          <ellipse cx="60" cy="136" rx="26" ry="4.5" fill="rgba(12, 74, 110, 0.22)" />

          {/* Legs & shoes */}
          <rect x="44" y="116" width="10" height="14" rx="5" fill="#1e88d8" />
          <rect x="66" y="116" width="10" height="14" rx="5" fill="#1e88d8" />
          <ellipse cx="48" cy="131" rx="9" ry="5" fill="#0f5b99" />
          <ellipse cx="72" cy="131" rx="9" ry="5" fill="#0f5b99" />

          {/* Teardrop head/body */}
          <path
            d="M60 6 C60 6 24 46 24 72 C24 94 40 108 60 108 C80 108 96 94 96 72 C96 46 60 6 60 6 Z"
            fill="url(#dropBodyGrad)"
            stroke="#1368aa"
            strokeWidth="2.5"
          />
          <path
            d="M48 26 C40 38 34 52 34 62"
            fill="none"
            stroke="rgba(255,255,255,0.68)"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx="35" cy="71" r="2.6" fill="rgba(255,255,255,0.72)" />

          {/* Left Arm */}
          <path
            d="M32 88 Q17 94 18 106"
            fill="none"
            stroke="#ffffff"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <circle cx="18" cy="107" r="6" fill="#46bef5" stroke="#1368aa" strokeWidth="2" />

          {/* Right Arm pointing toward diagram */}
          <path
            d={mood === 'celebrating' ? 'M88 86 Q104 68 106 54' : 'M88 88 Q103 82 108 72'}
            fill="none"
            stroke="#ffffff"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <circle
            cx={mood === 'celebrating' ? 106 : 109}
            cy={mood === 'celebrating' ? 52 : 71}
            r="6"
            fill="#46bef5"
            stroke="#1368aa"
            strokeWidth="2"
          />

          {/* White Lab Coat */}
          <path
            d="M32 84 C32 84 44 90 60 90 C76 90 88 84 88 84 L94 119 C94 122 91 124 88 124 L32 124 C29 124 26 122 26 119 Z"
            fill="url(#coatGrad)"
            stroke="#8cb6db"
            strokeWidth="2.2"
          />
          <path d="M44 86 L56 101 L60 92 L64 101 L76 86" fill="#dcecfb" stroke="#8cb6db" strokeWidth="1.6" />
          <line x1="60" y1="93" x2="60" y2="124" stroke="#b6d2eb" strokeWidth="1.8" />
          <rect x="70" y="102" width="13" height="13" rx="2.5" fill="#f1f8ff" stroke="#9cc5e8" strokeWidth="1.4" />

          {/* Rosy cheeks */}
          <ellipse cx="38" cy="70" rx="5.5" ry="3.2" fill="#ff9fb2" opacity="0.7" />
          <ellipse cx="82" cy="70" rx="5.5" ry="3.2" fill="#ff9fb2" opacity="0.7" />

          {/* Eyes */}
          {mood === 'celebrating' ? (
            <>
              <path d="M41 61 Q46 54 51 61" fill="none" stroke="#103657" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M69 61 Q74 54 79 61" fill="none" stroke="#103657" strokeWidth="2.8" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="46" cy="59" r="5.2" fill="#103657" />
              <circle cx="44.4" cy="57.2" r="1.9" fill="#ffffff" />
              <circle cx="74" cy="59" r="5.2" fill="#103657" />
              <circle cx="72.4" cy="57.2" r="1.9" fill="#ffffff" />
            </>
          )}

          {/* Round Glasses */}
          <circle cx="46" cy="59" r="11" fill="rgba(255,255,255,0.18)" stroke="#164e7d" strokeWidth="2.6" />
          <circle cx="74" cy="59" r="11" fill="rgba(255,255,255,0.18)" stroke="#164e7d" strokeWidth="2.6" />
          <path d="M57 59 Q60 56 63 59" fill="none" stroke="#164e7d" strokeWidth="2.6" />
          <line x1="31" y1="57" x2="35" y2="59" stroke="#164e7d" strokeWidth="2.3" strokeLinecap="round" />
          <line x1="85" y1="59" x2="89" y2="57" stroke="#164e7d" strokeWidth="2.3" strokeLinecap="round" />

          {/* Mouth */}
          {mood === 'thinking' ? (
            <path d="M55 75 Q60 73 65 76" fill="none" stroke="#103657" strokeWidth="2.6" strokeLinecap="round" />
          ) : mood === 'encouraging' ? (
            <path d="M53 74 Q60 79 67 74" fill="none" stroke="#103657" strokeWidth="2.6" strokeLinecap="round" />
          ) : (
            <path
              d="M51 72 Q60 82 69 72 Z"
              fill="#e45f75"
              stroke="#103657"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          )}
        </svg>
      </div>

      {/* Compact Speech Bubble */}
      <div className="relative mb-2 bg-white/95 backdrop-blur-xs border-2 border-sky-200 rounded-xl px-2.5 py-1.5 shadow-sm max-w-[170px] sm:max-w-[205px]">
        <div
          className="absolute -left-1.5 bottom-3 w-2.5 h-2.5 bg-white border-l-2 border-b-2 border-sky-200 rotate-45"
          aria-hidden="true"
        />
        <p className="text-[11px] sm:text-[12px] font-bold leading-snug text-slate-800 relative z-10">
          {message}
        </p>
      </div>
    </div>
  );
};
