import React from 'react';

/* Karakter Perempuan Chibi 2D */
function CacaAvatar({ x = 160, y = 170, isHappy = false, isSitting = false }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g className="chibi-bob">
        {/* Bayangan lantai */}
        <ellipse cx="0" cy="0" rx="18" ry="4.5" fill="rgba(0,0,0,0.45)" />

        {/* Rambut belakang panjang tergerai */}
        <path
          d="M-16,-48 C-21,-32 -22,-16 -17,-6 L17,-6 C22,-16 21,-32 16,-48 Z"
          fill="#2c1d1b"
        />
        <rect x="-15" y="-44" width="30" height="32" rx="9" fill="#3b2624" />

        {/* Kaki / Sepatu kecil */}
        {!isSitting && (
          <>
            <rect x="-8" y="-8" width="5.5" height="7" rx="2" fill="#ffd8be" />
            <rect x="2.5" y="-8" width="5.5" height="7" rx="2" fill="#ffd8be" />
            <rect x="-9" y="-3" width="7" height="3.5" rx="1.5" fill="#f4f1de" />
            <rect x="2" y="-3" width="7" height="3.5" rx="1.5" fill="#f4f1de" />
          </>
        )}

        {/* Dress A-line & Kerah */}
        <path d="M-10,-30 L10,-30 L14,-7 L-14,-7 Z" fill="#e8998d" />
        <path d="M-10,-30 L10,-30 L11,-22 L-11,-22 Z" fill="#f2b5ab" />
        <polygon points="-5,-30 0,-25 5,-30" fill="#fff8f0" />

        {/* Kepala */}
        <rect x="-13.5" y="-54" width="27" height="24" rx="8" fill="#ffd8be" />

        {/* Poni & Rambut Samping */}
        <path d="M-14.5,-46 C-14.5,-56 14.5,-56 14.5,-46 L14.5,-42 L7,-46 L0,-42 L-7,-46 L-14.5,-42 Z" fill="#3b2624" />
        <rect x="-15" y="-45" width="4" height="19" rx="2" fill="#3b2624" />
        <rect x="11" y="-45" width="4" height="19" rx="2" fill="#3b2624" />

        {/* Jepit Rambut Pita Pastel di Kanan Atas */}
        <g transform="translate(9.5, -50)">
          <polygon points="-4,-2.5 0,0 -4,2.5" fill="#ffd166" />
          <polygon points="4,-2.5 0,0 4,2.5" fill="#ffd166" />
          <circle cx="0" cy="0" r="1.4" fill="#fff3b0" />
        </g>

        {/* Mata & Bulu Mata Lentik */}
        {!isHappy ? (
          <>
            <rect x="-7.5" y="-43" width="3.2" height="4.2" rx="1" fill="#1e1b1a" />
            <rect x="4.3" y="-43" width="3.2" height="4.2" rx="1" fill="#1e1b1a" />
            <rect x="-7" y="-42.5" width="1.2" height="1.2" fill="#ffffff" />
            <rect x="4.8" y="-42.5" width="1.2" height="1.2" fill="#ffffff" />
            <line x1="-8.8" y1="-43" x2="-7" y2="-42" stroke="#1e1b1a" strokeWidth="1.2" />
            <line x1="8.8" y1="-43" x2="7" y2="-42" stroke="#1e1b1a" strokeWidth="1.2" />
          </>
        ) : (
          <>
            <path d="M-8.5,-41 Q-6,-44.5 -3.5,-41" stroke="#1e1b1a" strokeWidth="1.7" fill="none" strokeLinecap="round" />
            <path d="M3.5,-41 Q6,-44.5 8.5,-41" stroke="#1e1b1a" strokeWidth="1.7" fill="none" strokeLinecap="round" />
          </>
        )}

        {/* Pipi merona & senyum */}
        <rect x="-10.5" y="-37.5" width="4.5" height="2.6" rx="1.2" fill={isHappy ? '#ff758f' : '#f4a29e'} />
        <rect x="6" y="-37.5" width="4.5" height="2.6" rx="1.2" fill={isHappy ? '#ff758f' : '#f4a29e'} />
        <path d="M-2.2,-35.5 Q0,-33.5 2.2,-35.5" stroke="#9e5a54" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
}

export function OpeningArt({ isRevealed }) {
  return (
    <div className="opening-viewport">
      <div className="pixel-stars" />
      <svg viewBox="0 0 320 220" className="scene-svg" aria-hidden="true">
        <circle
          cx="160"
          cy="76"
          r={isRevealed ? '78' : '44'}
          fill={isRevealed ? 'rgba(243, 198, 119, 0.22)' : 'rgba(243, 198, 119, 0.08)'}
          className="pulse-glow"
          style={{ transition: 'all 0.65s ease' }}
        />
        <circle
          cx="160"
          cy="76"
          r={isRevealed ? '44' : '22'}
          fill={isRevealed ? 'rgba(243, 198, 119, 0.34)' : 'rgba(243, 198, 119, 0.14)'}
          style={{ transition: 'all 0.65s ease' }}
        />

        {/* Lentera Gantung */}
        <line x1="160" y1="0" x2="160" y2="52" stroke="#64739e" strokeWidth="2.5" />
        <rect x="148" y="52" width="24" height="6" rx="2" fill="#465275" />
        <rect
          x="146"
          y="58"
          width="28"
          height="34"
          rx="5"
          fill={isRevealed ? '#ffe082' : '#d4a359'}
          stroke="#f3c677"
          strokeWidth="2"
          style={{ transition: 'fill 0.6s ease' }}
        />
        <rect x="148" y="92" width="24" height="6" rx="2" fill="#465275" />

        {/* Bukit Malam */}
        <path d="M0,164 Q100,144 200,164 T320,156 L320,220 L0,220 Z" fill="#171d2e" />
        <rect x="0" y="172" width="320" height="48" fill="#121624" />

        <CacaAvatar x={160} y={182} isHappy={isRevealed} />

        {/* Kunang-kunang */}
        <circle cx="96" cy="112" r="2.5" fill="#ffe28a" className="float-slow" />
        <circle cx="224" cy="106" r="2.5" fill="#ffe28a" className="float-slow" />
        <circle cx="114" cy="72" r="2" fill="#fde68a" className="float-slow" />
        <circle cx="206" cy="76" r="2" fill="#fde68a" className="float-slow" />
      </svg>
    </div>
  );
}

export default function SceneArt({ sceneId, isActivated }) {
  return (
    <div className={`scene-viewport scene-${sceneId} ${isActivated ? 'activated' : ''}`}>
      <div className="pixel-stars" />

      {/* STAGE 01: IN-PROGRESS ROOM */}
      {sceneId === 1 && (
        <svg viewBox="0 0 320 215" className="scene-svg" aria-hidden="true">
          <rect x="0" y="156" width="320" height="59" fill="#181c2b" />
          <rect x="0" y="156" width="320" height="5" fill="#2d354f" />

          {/* Jendela Malam */}
          <rect x="34" y="42" width="76" height="72" rx="4" fill="#101526" stroke="#3b4566" strokeWidth="3" />
          <line x1="72" y1="42" x2="72" y2="114" stroke="#3b4566" strokeWidth="2.5" />
          <line x1="34" y1="78" x2="110" y2="78" stroke="#3b4566" strokeWidth="2.5" />
          <circle cx="54" cy="60" r="6" fill="#fde68a" />

          {/* Rak & Kotak */}
          <rect x="210" y="96" width="78" height="60" rx="3" fill="#23293d" stroke="#3b4566" strokeWidth="2.5" />
          <rect x="220" y="106" width="24" height="18" rx="2" fill="#5e81ac" />
          <rect x="250" y="110" width="26" height="14" rx="2" fill="#e07a5f" />
          <rect x="222" y="132" width="32" height="16" rx="2" fill="#81b29a" />

          {/* Lampu Gantung Tengah */}
          <line x1="160" y1="0" x2="160" y2="48" stroke="#525f85" strokeWidth="3" />
          <path d="M142,48 L178,48 L186,64 L134,64 Z" fill="#3a4361" stroke="#64739e" strokeWidth="2" />

          {isActivated && (
            <>
              <polygon points="136,64 184,64 256,188 64,188" fill="rgba(255, 214, 125, 0.2)" className="pulse-glow" />
              <circle cx="160" cy="68" r="11" fill="#ffd166" />
            </>
          )}

          <CacaAvatar x={160} y={172} isHappy={isActivated} />

          <g transform="translate(198, 20)">
            <rect x="0" y="0" width="104" height="22" rx="4" fill="#141724" stroke="#f3c677" strokeWidth="1.5" />
            <text x="52" y="14" textAnchor="middle" fill="#f3c677" fontSize="6.5" fontFamily="'Press Start 2P', monospace">
              {isActivated ? 'YOU ARE ENOUGH' : 'WORK IN PROGRESS'}
            </text>
          </g>
        </svg>
      )}

      {/* STAGE 02: QUIET BENCH · PAUSE ZONE */}
      {sceneId === 2 && (
        <svg viewBox="0 0 320 215" className="scene-svg" aria-hidden="true">
          <circle cx="52" cy="40" r="14" fill="#fde68a" />
          <circle cx="58" cy="36" r="12" fill="#111629" />

          <path d="M0,148 Q110,130 210,148 T320,142 L320,215 L0,215 Z" fill="#15222b" />
          <rect x="0" y="160" width="320" height="55" fill="#111921" />

          {/* Bangku Taman */}
          <rect x="102" y="132" width="116" height="8" rx="2" fill="#8c583a" />
          <rect x="102" y="144" width="116" height="8" rx="2" fill="#73452b" />
          <rect x="112" y="152" width="6" height="18" fill="#4a2c1b" />
          <rect x="202" y="152" width="6" height="18" fill="#4a2c1b" />

          <CacaAvatar x={145} y={160} isHappy={isActivated} isSitting={true} />

          {/* Cangkir Hangat */}
          <rect x="176" y="135" width="12" height="10" rx="2" fill="#f4f1de" />
          <path d="M180,130 Q182,124 180,120" stroke="#ffd27d" strokeWidth="1.8" fill="none" className="float-slow" />

          {isActivated && (
            <g className="float-slow">
              <path d="M36,92 Q90,80 144,92 T252,86" stroke="rgba(168, 218, 220, 0.45)" strokeWidth="2.2" fill="none" />
              <circle cx="92" cy="84" r="3" fill="#ffe28a" />
              <circle cx="226" cy="96" r="3" fill="#ffe28a" />
              <circle cx="254" cy="74" r="2.5" fill="#ffe28a" />
            </g>
          )}

          <g transform="translate(194, 20)">
            <rect x="0" y="0" width="108" height="22" rx="4" fill="#141724" stroke="#81b29a" strokeWidth="1.5" />
            <text x="54" y="14" textAnchor="middle" fill="#81b29a" fontSize="6.5" fontFamily="'Press Start 2P', monospace">
              {isActivated ? 'BREATHE · SAFE' : 'PAUSE ALLOWED'}
            </text>
          </g>
        </svg>
      )}

      {/* STAGE 03: DAWN HORIZON */}
      {sceneId === 3 && (
        <svg viewBox="0 0 320 215" className="scene-svg" aria-hidden="true">
          <defs>
            <linearGradient id="dawnSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isActivated ? '#283655' : '#0f1322'} />
              <stop offset="65%" stopColor={isActivated ? '#b56576' : '#181f36'} />
              <stop offset="100%" stopColor={isActivated ? '#f4a261' : '#1e2742'} />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="320" height="215" fill="url(#dawnSky)" />

          <circle
            cx="160"
            cy={isActivated ? '130' : '178'}
            r="36"
            fill="#ffd166"
            opacity={isActivated ? '0.95' : '0.15'}
            style={{ transition: 'all 0.85s cubic-bezier(0.22, 1, 0.36, 1)' }}
          />

          <path d="M0,156 L78,118 L154,154 L236,112 L320,156 L320,215 L0,215 Z" fill="#171b29" />
          <rect x="0" y="158" width="320" height="57" fill="#121520" />

          <CacaAvatar x={160} y={170} isHappy={isActivated} />

          {isActivated && (
            <g className="float-slow">
              <rect x="96" y="72" width="12" height="16" rx="3" fill="#ffd166" opacity="0.92" />
              <rect x="214" y="60" width="10" height="14" rx="3" fill="#ffd166" opacity="0.85" />
              <rect x="186" y="84" width="9" height="12" rx="2" fill="#ffe28a" opacity="0.8" />
            </g>
          )}
        </svg>
      )}

      {/* STAGE 04: NEXT DEPARTURE · GATE */}
      {sceneId === 4 && (
        <svg viewBox="0 0 320 215" className="scene-svg" aria-hidden="true">
          <rect x="0" y="0" width="320" height="160" fill="#182036" />
          <rect x="0" y="160" width="320" height="55" fill="#141826" />

          <g transform="translate(215, 36)">
            <g className="float-slow">
              <path d="M0,10 L26,6 L34,0 L38,2 L32,8 L44,10 L32,12 L38,18 L34,20 L26,14 L0,10 Z" fill="#f3c677" />
              <line x1="-26" y1="10" x2="-4" y2="10" stroke="rgba(243, 198, 119, 0.45)" strokeWidth="2" strokeDasharray="4 4" />
            </g>
          </g>

          {/* Kedai Mini */}
          <rect x="24" y="84" width="124" height="76" rx="4" fill="#23293d" stroke="#455073" strokeWidth="2.5" />
          <rect x="18" y="72" width="136" height="16" rx="3" fill="#e07a5f" />
          <rect x="40" y="72" width="18" height="16" fill="#f4f1de" />
          <rect x="76" y="72" width="18" height="16" fill="#f4f1de" />
          <rect x="112" y="72" width="18" height="16" fill="#f4f1de" />

          <rect x="48" y="114" width="14" height="13" rx="2" fill="#f4f1de" />
          <path d="M92,117 L116,117 L112,127 L96,127 Z" fill="#f3c677" />
          <path d="M94,117 Q104,109 114,117 Z" fill="#ffe082" />

          <CacaAvatar x={212} y={170} isHappy={isActivated} />

          {/* Koper Perjalanan */}
          <rect x="236" y="142" width="20" height="23" rx="3" fill="#5e81ac" stroke="#88c0d0" strokeWidth="2" />
          <rect x="242" y="135" width="8" height="7" fill="none" stroke="#88c0d0" strokeWidth="2" />

          <g transform="translate(158, 46)">
            <rect x="0" y="0" width="112" height="22" rx="4" fill="#141724" stroke="#f3c677" strokeWidth="1.5" />
            <text x="56" y="14" textAnchor="middle" fill="#f3c677" fontSize="6.8" fontFamily="'Press Start 2P', monospace">
              {isActivated ? 'READY TO GO!' : 'YOU GOT THIS!'}
            </text>
          </g>
        </svg>
      )}
    </div>
  );
}
