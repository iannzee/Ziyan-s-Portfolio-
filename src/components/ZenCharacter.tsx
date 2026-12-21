"use client";

/**
 * Original 3D-style welcoming character, drawn entirely in SVG/CSS.
 * Curly hair, warm skin shading, cream shirt, ink jacket, red seal pin.
 * Animations: gentle float, waving arm, blinking eyes, soft shadow.
 */
export default function ZenCharacter({
  size = 180,
  waving = true,
  label = "Animated guide character waving hello",
}: {
  size?: number;
  waving?: boolean;
  label?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className="zen-character"
      style={{ width: size, height: size * 1.12 }}
    >
      <svg viewBox="0 0 220 246" width="100%" height="100%" aria-hidden="true">
        <defs>
          <radialGradient id="zc-skin" cx="38%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#f2c9a4" />
            <stop offset="55%" stopColor="#dfa878" />
            <stop offset="100%" stopColor="#c98a5a" />
          </radialGradient>
          <linearGradient id="zc-jacket" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a3733" />
            <stop offset="55%" stopColor="#211f1c" />
            <stop offset="100%" stopColor="#100f0e" />
          </linearGradient>
          <linearGradient id="zc-shirt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffaf0" />
            <stop offset="100%" stopColor="#e9dfc9" />
          </linearGradient>
          <radialGradient id="zc-hair" cx="40%" cy="25%" r="85%">
            <stop offset="0%" stopColor="#4a4038" />
            <stop offset="60%" stopColor="#241d18" />
            <stop offset="100%" stopColor="#120e0b" />
          </radialGradient>
        </defs>

        {/* soft ground shadow */}
        <ellipse className="zc-shadow" cx="110" cy="234" rx="58" ry="9" fill="#1c1a17" opacity="0.16" />

        <g className="zc-float">
          {/* left arm resting */}
          <path d="M62 150 Q38 168 42 202 Q44 214 56 212 Q66 210 66 196 L68 164 Z" fill="url(#zc-jacket)" />
          <circle cx="52" cy="210" r="10" fill="url(#zc-skin)" />

          {/* torso: ink jacket over cream shirt */}
          <path d="M58 142 Q110 122 162 142 L172 226 Q110 238 48 226 Z" fill="url(#zc-jacket)" />
          <path d="M86 134 L110 176 L134 134 L128 228 Q110 232 92 228 Z" fill="url(#zc-shirt)" />
          <path d="M86 134 L110 176 L96 140 Z" fill="#d9cbae" />
          <path d="M134 134 L110 176 L124 140 Z" fill="#d9cbae" />
          {/* red seal pin */}
          <rect x="140" y="168" width="17" height="17" rx="3" fill="#b7372a" transform="rotate(4 148 176)" />
          <text x="148.5" y="181" textAnchor="middle" fontSize="11" fill="#fff7ea" fontFamily="serif">心</text>

          {/* waving right arm */}
          <g className={waving ? "zc-wave" : undefined} style={{ transformOrigin: "158px 150px" }}>
            <path d="M156 138 Q188 118 192 84 Q194 70 182 68 Q170 66 166 82 L150 122 Z" fill="url(#zc-jacket)" />
            <circle cx="186" cy="62" r="13" fill="url(#zc-skin)" />
            <path d="M178 52 q-3 -12 3 -13 M187 50 q0 -13 6 -12 M195 54 q4 -11 9 -8" stroke="#c98a5a" strokeWidth="5" strokeLinecap="round" fill="none" />
          </g>

          {/* neck + head */}
          <rect x="98" y="112" width="24" height="26" rx="9" fill="#d69a68" />
          <ellipse cx="110" cy="78" rx="46" ry="50" fill="url(#zc-skin)" />
          <ellipse cx="64" cy="82" rx="8" ry="12" fill="#dfa878" />
          <ellipse cx="156" cy="82" rx="8" ry="12" fill="#dfa878" />

          {/* curly hair */}
          <g fill="url(#zc-hair)">
            <circle cx="72" cy="48" r="19" /><circle cx="90" cy="34" r="21" />
            <circle cx="112" cy="30" r="22" /><circle cx="134" cy="36" r="20" />
            <circle cx="150" cy="52" r="17" /><circle cx="64" cy="66" r="14" />
            <circle cx="156" cy="68" r="13" /><circle cx="82" cy="42" r="17" />
            <circle cx="124" cy="42" r="17" />
          </g>
          <path d="M66 58 Q110 30 154 58 Q148 40 110 38 Q72 40 66 58Z" fill="#17120f" />

          {/* face */}
          <g className="zc-eyes">
            <ellipse cx="92" cy="82" rx="6.6" ry="8.4" fill="#241a12" />
            <ellipse cx="128" cy="82" rx="6.6" ry="8.4" fill="#241a12" />
            <circle cx="94.5" cy="78.5" r="2.3" fill="#fff" />
            <circle cx="130.5" cy="78.5" r="2.3" fill="#fff" />
          </g>
          <path d="M84 70 Q92 65 100 70 M120 70 Q128 65 136 70" stroke="#3a2a1c" strokeWidth="3.4" strokeLinecap="round" fill="none" />
          <path d="M110 84 Q106 96 111 99" stroke="#b97f52" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M93 107 Q110 123 127 107 Q110 115 93 107Z" fill="#8a4b32" />
          <path d="M100 114 Q110 119 120 114 Q110 117 100 114Z" fill="#e58e6d" opacity="0.8" />
          <ellipse cx="80" cy="99" rx="10" ry="6" fill="#e58e6d" opacity="0.62" />
          <ellipse cx="140" cy="99" rx="10" ry="6" fill="#e58e6d" opacity="0.62" />
          {/* light stubble */}
          <path d="M84 112 Q110 132 136 112 Q132 128 110 130 Q88 128 84 112Z" fill="#2b211a" opacity="0.18" />
          <path d="M78 40 Q96 26 118 30" stroke="#6b5a4a" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.55" />
          <g className="zc-sparkles" fill="#b7372a">
            <path d="M34 58 l2.4 6 6 2.4 -6 2.4 -2.4 6 -2.4 -6 -6 -2.4 6 -2.4Z" opacity="0.75" />
            <path d="M196 118 l1.8 4.6 4.6 1.8 -4.6 1.8 -1.8 4.6 -1.8 -4.6 -4.6 -1.8 4.6 -1.8Z" opacity="0.6" />
            <circle cx="28" cy="112" r="3" opacity="0.5" /><circle cx="202" cy="36" r="2.6" opacity="0.55" />
          </g>
        </g>
      </svg>
    </div>
  );
}
