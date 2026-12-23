/**
 * The CAFE logo: a coffee cup under a circular arch with rising steam,
 * followed by the serif wordmark. Inline SVG plus real text, so every part
 * can be animated on its own and stays sharp at any size.
 * `data-part` and `data-draw` attributes are the hooks used by LogoIntro.
 */
export function CafeLogo({ className }: { className?: string }) {
  return (
    <div className={className} data-part="lockup">
      <svg
        className="intro-emblem"
        viewBox="0 0 320 300"
        role="img"
        aria-label="Cafe emblem: a coffee cup inside a circular arch with rising steam"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient
            id="cafe-ring"
            x1="60"
            y1="40"
            x2="260"
            y2="270"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#E9D2A6" />
            <stop offset="0.5" stopColor="#C5A46D" />
            <stop offset="1" stopColor="#8E6C3D" />
          </linearGradient>
          <linearGradient
            id="cafe-cup"
            x1="112"
            y1="164"
            x2="208"
            y2="240"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#E9D2A6" />
            <stop offset="0.48" stopColor="#C5A46D" />
            <stop offset="1" stopColor="#8E6C3D" />
          </linearGradient>
          <linearGradient
            id="cafe-rim"
            x1="110"
            y1="158"
            x2="210"
            y2="176"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#F1DFBB" />
            <stop offset="1" stopColor="#B8935A" />
          </linearGradient>
          <linearGradient
            id="cafe-saucer"
            x1="92"
            y1="238"
            x2="228"
            y2="256"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#6B5132" />
            <stop offset="0.5" stopColor="#C5A46D" />
            <stop offset="1" stopColor="#6B5132" />
          </linearGradient>
        </defs>

        <circle
          data-part="arch-outer"
          data-draw
          pathLength={1}
          cx="160"
          cy="155"
          r="132"
          stroke="url(#cafe-ring)"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          data-part="arch-inner"
          data-draw
          pathLength={1}
          d="M103.7 261 A120 120 0 1 1 216.3 261"
          stroke="#C5A46D"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          data-part="star"
          d="M160 13 L162.6 20.4 L170 23 L162.6 25.6 L160 33 L157.4 25.6 L150 23 L157.4 20.4 Z"
          fill="#E2C894"
        />

        <g
          data-part="steam"
          stroke="#E2C894"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeOpacity="0.85"
        >
          <path data-draw pathLength={1} d="M140 150 C129 134 149 121 138 101" />
          <path data-draw pathLength={1} d="M160 144 C149 124 171 110 160 86" />
          <path data-draw pathLength={1} d="M180 150 C169 134 189 121 178 101" />
        </g>

        <g data-part="saucer">
          <ellipse cx="160" cy="246" rx="68" ry="8.5" fill="url(#cafe-saucer)" />
          <ellipse cx="160" cy="244.5" rx="52" ry="5.5" fill="#211613" opacity="0.5" />
        </g>

        <g data-part="cup">
          <path
            data-part="handle"
            data-draw
            pathLength={1}
            d="M209 176 C236 175 242 205 213 211"
            stroke="url(#cafe-cup)"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path
            d="M110 166 C110 166 112 203 121 217 C130 231 144 238 160 238 C176 238 190 231 199 217 C208 203 210 166 210 166 Z"
            fill="url(#cafe-cup)"
          />
          <path
            d="M121 180 C122 198 127 210 136 221"
            stroke="#F7E7C6"
            strokeOpacity="0.45"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <ellipse cx="160" cy="166" rx="50" ry="9" fill="url(#cafe-rim)" />
          <ellipse cx="160" cy="167.5" rx="41" ry="5.5" fill="#3A2418" opacity="0.55" />
          <path
            d="M126 170 C136 177 184 177 194 170"
            stroke="#F7E7C6"
            strokeOpacity="0.35"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>
      </svg>

      <div className="intro-wordmark" data-part="wordmark" role="img" aria-label="CAFE">
        {"CAFE".split("").map((letter, index) => (
          <span key={`${letter}-${index}`} className="intro-letter" aria-hidden="true">
            <span className="intro-letter-inner">{letter}</span>
          </span>
        ))}
      </div>
      <div className="intro-rule" data-part="rule" aria-hidden="true" />
      <p className="intro-caption" data-part="caption">
        Cafe &amp; Kitchen · Green Park
      </p>
      <span className="intro-sheen" data-part="sheen" aria-hidden="true" />
    </div>
  );
}
