import { useState, useEffect, useRef } from "react";

// ── Types ──────────────────────────────────────────────────────────────────

type Screen = "title" | "options";

interface SliderProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
}

interface ToggleProps {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}

// ── Helpers ────────────────────────────────────────────────────────────────

function Slider({ label, value, onChange }: SliderProps) {
  return (
    <div className="mb-5">
      <div className="flex justify-between items-center mb-2">
        <span className="text-[#e8d5a0]" style={{ fontFamily: "'VT323', monospace", fontSize: "1.4rem" }}>
          {label}
        </span>
        <span className="text-[#f0a030]" style={{ fontFamily: "'VT323', monospace", fontSize: "1.4rem" }}>
          {value}%
        </span>
      </div>
      <div className="relative w-full h-3 flex items-center">
        <div className="absolute w-full h-[3px] rounded bg-[#5a3a10]" />
        <div
          className="absolute h-[3px] rounded bg-[#c97c00]"
          style={{ width: `${value}%` }}
        />
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute w-full h-3 opacity-0 cursor-pointer"
          style={{ zIndex: 2 }}
        />
        <div
          className="absolute w-4 h-4 rounded-full bg-[#f0a030] border-2 border-[#1e1000] shadow-lg pointer-events-none"
          style={{ left: `calc(${value}% - 8px)` }}
        />
      </div>
    </div>
  );
}

function Toggle({ label, value, onChange }: ToggleProps) {
  return (
    <div
      className="flex justify-between items-center px-4 py-3 rounded mb-5 cursor-pointer"
      style={{ background: "#2a1800", border: "1px solid #5a3a10" }}
      onClick={() => onChange(!value)}
    >
      <span style={{ fontFamily: "'VT323', monospace", fontSize: "1.4rem", color: "#e8d5a0" }}>
        {label}
      </span>
      <div
        className="relative w-12 h-6 rounded-full transition-colors duration-200"
        style={{ background: value ? "#c97c00" : "#3a2800" }}
      >
        <div
          className="absolute top-[3px] w-[18px] h-[18px] rounded-full bg-[#f0a030] shadow transition-all duration-200"
          style={{ left: value ? "calc(100% - 21px)" : "3px" }}
        />
      </div>
    </div>
  );
}

// ── Background Scene (SVG low-poly night landscape) ──────────────────────

function NightScene() {
  const stars = Array.from({ length: 70 }, (_, i) => {
    const x = ((i * 29.4 + Math.sin(i * 0.73) * 22 + (i % 7) * 3) % 100 + 100) % 100;
    const y = ((i * 17.3 + Math.cos(i * 1.17) * 15 + (i % 5) * 4) % 100 + 100) % 100;
    return {
      x: `${x}%`,
      y: `${y}%`,
      r: i % 5 === 0 ? 1.5 : 0.8,
      opacity: 0.4 + (i % 7) * 0.08,
      delay: (i % 13) * 0.3,
    };
  });

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Sky gradient */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, #06111e 0%, #0a1f35 45%, #0d2a20 80%, #0e2218 100%)" }}
      />

      {/* Stars */}
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
        {stars.map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill="#d4e8f0"
            opacity={s.opacity}
            style={{
              animation: `twinkle ${2 + s.delay}s ease-in-out infinite alternate`,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </svg>

      {/* Mountain silhouettes */}
      <svg
        className="absolute bottom-0 w-full"
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMax slice"
        style={{ height: "90%" }}
      >
        {/* Far mountains */}
        <polygon points="0,500 180,250 360,500" fill="#081520" opacity="0.9" />
        <polygon points="200,500 450,180 700,500" fill="#091822" opacity="0.95" />
        <polygon points="500,500 750,200 1000,500" fill="#081520" opacity="0.9" />
        <polygon points="750,500 1000,230 1200,500" fill="#091822" opacity="0.95" />
        <polygon points="900,500 1100,260 1200,400" fill="#0a1a24" />

        {/* Ground base */}
        <rect x="0" y="480" width="1200" height="220" fill="#0d2018" />

        {/* Pond / lake */}
        <ellipse cx="590" cy="560" rx="230" ry="70" fill="#1a3a5c" />
        <ellipse cx="590" cy="560" rx="220" ry="62" fill="#1e4468" opacity="0.7" />
        {/* Pond shimmer */}
        <ellipse cx="560" cy="548" rx="60" ry="14" fill="#4a90c4" opacity="0.15" />
        <ellipse cx="620" cy="570" rx="40" ry="8" fill="#4a90c4" opacity="0.1" />
        {/* Dock */}
        <rect x="572" y="508" width="36" height="55" fill="#4a2e10" opacity="0.9" />
        <rect x="564" y="504" width="52" height="6" fill="#5a3a14" />
        <rect x="564" y="518" width="52" height="4" fill="#5a3a14" />
        <rect x="564" y="532" width="52" height="4" fill="#5a3a14" />

        {/* Lily pads */}
        <ellipse cx="500" cy="550" rx="18" ry="6" fill="#1a5a20" opacity="0.7" />
        <ellipse cx="540" cy="572" rx="14" ry="5" fill="#1a5a20" opacity="0.7" />
        <ellipse cx="650" cy="558" rx="16" ry="5" fill="#1a5a20" opacity="0.7" />
        <ellipse cx="680" cy="540" rx="12" ry="4" fill="#1a5a20" opacity="0.6" />

        {/* Pine trees - left cluster */}
        {[60, 110, 155, 200, 240].map((x, i) => (
          <g key={`tl-${i}`}>
            <polygon
              points={`${x},${480 - i * 10} ${x - 35 - i * 5},${540} ${x + 35 + i * 5},${540}`}
              fill="#071812"
            />
            <polygon
              points={`${x},${450 - i * 10} ${x - 28 - i * 4},${510} ${x + 28 + i * 4},${510}`}
              fill="#091e14"
            />
            <polygon
              points={`${x},${420 - i * 10} ${x - 20 - i * 3},${480} ${x + 20 + i * 3},${480}`}
              fill="#0b2418"
            />
          </g>
        ))}

        {/* Pine trees - right cluster */}
        {[960, 1010, 1055, 1100, 1140].map((x, i) => (
          <g key={`tr-${i}`}>
            <polygon
              points={`${x},${475 - i * 8} ${x - 35 - i * 4},${540} ${x + 35 + i * 4},${540}`}
              fill="#071812"
            />
            <polygon
              points={`${x},${445 - i * 8} ${x - 28 - i * 3},${510} ${x + 28 + i * 3},${510}`}
              fill="#091e14"
            />
            <polygon
              points={`${x},${415 - i * 8} ${x - 20 - i * 2},${478} ${x + 20 + i * 2},${478}`}
              fill="#0b2418"
            />
          </g>
        ))}

        {/* Mid trees flanking pond */}
        {[340, 375].map((x, i) => (
          <g key={`tm-${i}`}>
            <polygon points={`${x},430 ${x - 30},500 ${x + 30},500`} fill="#091c12" />
            <polygon points={`${x},400 ${x - 24},470 ${x + 24},470`} fill="#0b2218" />
            <polygon points={`${x},372 ${x - 18},440 ${x + 18},440`} fill="#0d2a1e" />
          </g>
        ))}
        {[810, 845].map((x, i) => (
          <g key={`tmr-${i}`}>
            <polygon points={`${x},432 ${x - 30},500 ${x + 30},500`} fill="#091c12" />
            <polygon points={`${x},402 ${x - 24},470 ${x + 24},470`} fill="#0b2218" />
            <polygon points={`${x},374 ${x - 18},440 ${x + 18},440`} fill="#0d2a1e" />
          </g>
        ))}

        {/* Campfire glow */}
        <ellipse cx="450" cy="528" rx="28" ry="8" fill="#e06010" opacity="0.2"
          style={{ animation: "pulse 1.8s ease-in-out infinite alternate" }} />
        <ellipse cx="450" cy="528" rx="16" ry="5" fill="#f08030" opacity="0.3"
          style={{ animation: "pulse 1.4s ease-in-out infinite alternate" }} />
        {/* Campfire flames */}
        <polygon points="450,506 444,526 456,526" fill="#e06010" opacity="0.85"
          style={{ animation: "flicker 0.4s ease-in-out infinite alternate" }} />
        <polygon points="450,510 446,524 454,524" fill="#f8a020" opacity="0.9"
          style={{ animation: "flicker 0.6s ease-in-out infinite alternate" }} />
        <polygon points="448,512 445,524 451,524" fill="#ffe060" opacity="0.7"
          style={{ animation: "flicker 0.3s ease-in-out infinite alternate" }} />

        {/* Fisherman character */}
        {/* body */}
        <rect x="580" y="465" width="20" height="26" fill="#1e3a8a" rx="2" />
        {/* head */}
        <rect x="582" y="455" width="16" height="14" fill="#c8956a" rx="2" />
        {/* hat */}
        <polygon points="575,456 590,438 605,456" fill="#2d1a06" />
        <rect x="573" y="454" width="34" height="4" fill="#2d1a06" />
        {/* fishing rod */}
        <line x1="592" y1="460" x2="640" y2="410" stroke="#4a2e10" strokeWidth="2" />
        <line x1="640" y1="410" x2="638" y2="460" stroke="#9cc" strokeWidth="0.8" opacity="0.6" />

        {/* Pond reflection glow */}
        <ellipse cx="590" cy="560" rx="100" ry="20" fill="#2060a0" opacity="0.12"
          style={{ animation: "pulse 3s ease-in-out infinite alternate" }} />
      </svg>

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 30%, rgba(4,10,18,0.7) 100%)",
        }}
      />

      {/* Campfire light overlay on ground */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: "14%",
          left: "31%",
          width: "220px",
          height: "120px",
          background: "radial-gradient(ellipse, rgba(200,80,10,0.18) 0%, transparent 70%)",
          animation: "pulse 1.6s ease-in-out infinite alternate",
        }}
      />
    </div>
  );
}

// ── Options overlay for the title screen ───────────────────────────────────
// This small panel gives players a lightweight way to tweak a few basic
// settings before entering the game. It is intentionally compact so the title
// screen still feels quick and focused.

interface OptionsSettings {
  master: number;
  sfx: number;
  ambience: number;
  firstPerson: boolean;
  fullscreen: boolean;
}

function OptionsPanel({ onClose }: { onClose: () => void }) {
  const [settings, setSettings] = useState<OptionsSettings>({
    master: 70,
    sfx: 50,
    ambience: 40,
    firstPerson: false,
    fullscreen: false,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center"
      style={{ zIndex: 50, background: "rgba(4,10,18,0.6)", backdropFilter: "blur(2px)" }}
    >
      <div
        className="relative w-full max-w-md mx-4 rounded-lg p-6"
        style={{
          background: "#1a0e00",
          border: "2px solid #c97c00",
          boxShadow: "0 0 40px rgba(201,124,0,0.25), inset 0 0 60px rgba(0,0,0,0.5)",
        }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="3" stroke="#c97c00" strokeWidth="2" />
            <path
              d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
              stroke="#c97c00"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <h2
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "0.95rem",
              color: "#f0a030",
              letterSpacing: "0.08em",
            }}
          >
            OPTIONS
          </h2>
        </div>

        {/* Divider */}
        <div className="w-full h-px mb-6" style={{ background: "linear-gradient(90deg, transparent, #c97c00, transparent)" }} />

        {/* Controls */}
        <Toggle label="First Person" value={settings.firstPerson} onChange={(v) => setSettings((s) => ({ ...s, firstPerson: v }))} />
        <Toggle label="Fullscreen" value={settings.fullscreen} onChange={(v) => setSettings((s) => ({ ...s, fullscreen: v }))} />

        <div className="mt-4">
          <Slider label="Master" value={settings.master} onChange={(v) => setSettings((s) => ({ ...s, master: v }))} />
          <Slider label="SFX" value={settings.sfx} onChange={(v) => setSettings((s) => ({ ...s, sfx: v }))} />
          <Slider label="Ambience" value={settings.ambience} onChange={(v) => setSettings((s) => ({ ...s, ambience: v }))} />
        </div>

        {/* Divider */}
        <div className="w-full h-px my-5" style={{ background: "linear-gradient(90deg, transparent, #c97c00, transparent)" }} />

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={handleSave}
            className="flex-1 py-3 rounded transition-all duration-150 active:scale-95"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "0.6rem",
              letterSpacing: "0.08em",
              background: saved ? "#1a4a10" : "#1e1000",
              border: `2px solid ${saved ? "#4aaa20" : "#c97c00"}`,
              color: saved ? "#80ee40" : "#f0a030",
              boxShadow: saved ? "0 0 12px rgba(74,170,32,0.3)" : "0 0 8px rgba(201,124,0,0.2)",
            }}
          >
            {saved ? "SAVED!" : "SAVE"}
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded transition-all duration-150 active:scale-95"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "0.6rem",
              letterSpacing: "0.08em",
              background: "#1e1000",
              border: "2px solid #5a3a10",
              color: "#a08060",
            }}
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Shared button component for the title-screen menu ────────────────────
// The menu uses the same visual treatment for every button, but each one gets
// a different color and action tag so the bridge layer can route it correctly.

function MenuButton({
  children,
  onClick,
  variant = "primary",
  titleAction,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "danger";
  titleAction?: "play" | "options" | "quit";
}) {
  const colors = {
    primary: {
      bg: "#1e1000",
      border: "#c97c00",
      text: "#f0a030",
      glow: "rgba(201,124,0,0.35)",
      hoverBg: "#2a1800",
    },
    secondary: {
      bg: "#111a0e",
      border: "#3a6a28",
      text: "#70c050",
      glow: "rgba(58,106,40,0.3)",
      hoverBg: "#182414",
    },
    danger: {
      bg: "#1a0e0e",
      border: "#6a2828",
      text: "#c06050",
      glow: "rgba(106,40,40,0.25)",
      hoverBg: "#241010",
    },
  }[variant];

  const [hovered, setHovered] = useState(false);
  const content = titleAction ? null : children;

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-title-action={titleAction}
      className="w-full py-4 rounded transition-all duration-150 active:scale-95 relative overflow-hidden"
      style={{
        fontFamily: "'Press Start 2P', monospace",
        fontSize: "0.75rem",
        letterSpacing: "0.1em",
        background: hovered ? colors.hoverBg : colors.bg,
        border: `2px solid ${colors.border}`,
        color: colors.text,
        boxShadow: hovered
          ? `0 0 20px ${colors.glow}, inset 0 0 30px rgba(255,255,255,0.03)`
          : `0 0 8px ${colors.glow}`,
        transform: hovered ? "translateY(-1px)" : "none",
      }}
    >
      {/* Scanline shine */}
      {hovered && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(180deg, rgba(255,255,255,0.04) 0%, transparent 50%)",
          }}
        />
      )}
      {content}
    </button>
  );
}

// ── Main title artwork and subtitle ─────────────────────────────────────
// This block creates the stylized heading and decorative flourishes that make
// the title screen feel like a handcrafted retro game menu.

function TitleLogo() {
  return (
    <div className="text-center mb-12">
      {/* Camera + Fish tagline icon */}
      <div className="flex justify-center items-center gap-3 mb-4">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <rect x="2" y="8" width="20" height="16" rx="2" fill="#c97c00" opacity="0.9" />
          <polygon points="22,12 30,8 30,24 22,20" fill="#f0a030" opacity="0.85" />
          <circle cx="12" cy="16" r="5" fill="#0a1520" />
          <circle cx="12" cy="16" r="3" fill="#1e3a60" />
          <circle cx="13.5" cy="14.5" r="1" fill="#7ab8e8" opacity="0.8" />
        </svg>
        <span style={{ color: "#c97c00", fontFamily: "'VT323', monospace", fontSize: "1.2rem" }}>×</span>
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path d="M6 16 C6 10 12 6 20 10 C26 13 28 18 24 22 C20 26 8 24 6 16Z" fill="#4a90c4" opacity="0.8" />
          <path d="M24 22 C26 20 28 18 28 16 L24 18Z" fill="#70b8e0" opacity="0.7" />
          <circle cx="20" cy="12" r="1.5" fill="#0a1520" />
          <path d="M6 16 C4 15 2 14 4 12" stroke="#4a90c4" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M5 19 C3 19 2 17 3 15" stroke="#70b8e0" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
        </svg>
      </div>

      {/* Main title */}
      <div
        className="relative inline-block"
        style={{ animation: "floatTitle 4s ease-in-out infinite" }}
      >
        <h1
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: "clamp(2rem, 6vw, 3.8rem)",
            color: "#f0a030",
            letterSpacing: "0.06em",
            textShadow: "0 0 30px rgba(240,160,48,0.6), 0 0 60px rgba(201,124,0,0.3), 4px 4px 0 #5a2800",
            lineHeight: 1.2,
          }}
        >
          FILM 'N FIN
        </h1>
      </div>

      {/* Subtitle */}
      <p
        className="mt-4"
        style={{
          fontFamily: "'VT323', monospace",
          fontSize: "1.3rem",
          color: "#a08060",
          letterSpacing: "0.2em",
        }}
      >
        CAST · CAPTURE · EXPLORE
      </p>

      {/* Decorative line */}
      <div className="flex items-center justify-center gap-3 mt-4">
        <div className="h-px w-16" style={{ background: "linear-gradient(90deg, transparent, #c97c00)" }} />
        <svg width="12" height="12" viewBox="0 0 12 12">
          <polygon points="6,0 12,6 6,12 0,6" fill="#c97c00" opacity="0.7" />
        </svg>
        <div className="h-px w-16" style={{ background: "linear-gradient(90deg, #c97c00, transparent)" }} />
      </div>
    </div>
  );
}

// ── Title-screen entry point ─────────────────────────────────────────────
// This component owns the opening menu flow. It switches between the main title
// screen and the compact options panel, then hands off to the bridge component
// when the player wants to start or reset progress.

export default function App({ onResetProgress }: { onResetProgress?: () => void }) {
  const [screen, setScreen] = useState<Screen>("title");
  const [introVisible, setIntroVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIntroVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="size-full relative overflow-hidden select-none" style={{ minHeight: "100vh" }}>
      {/* Keyframe styles */}
      <style>{`
        @keyframes twinkle {
          from { opacity: 0.2; }
          to   { opacity: 1; }
        }
        @keyframes pulse {
          from { opacity: 0.6; transform: scale(0.97); }
          to   { opacity: 1;   transform: scale(1.03); }
        }
        @keyframes flicker {
          from { opacity: 0.7; transform: scaleY(0.9) translateY(1px); }
          to   { opacity: 1;   transform: scaleY(1.1) translateY(-1px); }
        }
        @keyframes floatTitle {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-6px); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Background */}
      <NightScene />

      {/* Main content */}
      <div
        className="relative flex flex-col items-center justify-center size-full px-4"
        style={{
          opacity: introVisible ? 1 : 0,
          transition: "opacity 1.2s ease",
        }}
      >
        <TitleLogo />

        {/* Menu */}
        <div
          className="flex flex-col gap-3 w-full max-w-xs"
          style={{ animation: "fadeInUp 0.8s ease 0.4s both" }}
        >
          <MenuButton variant="primary" titleAction="play">
            ▶ &nbsp; PLAY
          </MenuButton>
          <MenuButton variant="secondary" titleAction="options" onClick={() => setScreen("options")}>
            ⚙ &nbsp; OPTIONS
          </MenuButton>
          <MenuButton variant="danger" titleAction="quit" onClick={onResetProgress}>
            ✕ &nbsp; QUIT
          </MenuButton>
        </div>

        {/* Version tag */}
        <div
          className="absolute bottom-5 left-1/2 -translate-x-1/2"
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: "0.85rem",
            color: "#5a4a30",
            letterSpacing: "0.15em",
          }}
        >
          v0.1.0 &nbsp;·&nbsp; EARLY ACCESS
        </div>

        {/* Corner ornaments */}
        <div className="absolute top-4 left-4 opacity-30">
          <svg width="40" height="40" viewBox="0 0 40 40">
            <path d="M0 40 L0 0 L40 0" stroke="#c97c00" strokeWidth="2" fill="none" />
          </svg>
        </div>
        <div className="absolute top-4 right-4 opacity-30">
          <svg width="40" height="40" viewBox="0 0 40 40">
            <path d="M40 40 L40 0 L0 0" stroke="#c97c00" strokeWidth="2" fill="none" />
          </svg>
        </div>
        <div className="absolute bottom-4 left-4 opacity-30">
          <svg width="40" height="40" viewBox="0 0 40 40">
            <path d="M0 0 L0 40 L40 40" stroke="#c97c00" strokeWidth="2" fill="none" />
          </svg>
        </div>
        <div className="absolute bottom-4 right-4 opacity-30">
          <svg width="40" height="40" viewBox="0 0 40 40">
            <path d="M40 0 L40 40 L0 40" stroke="#c97c00" strokeWidth="2" fill="none" />
          </svg>
        </div>
      </div>

      {/* Options overlay */}
      {screen === "options" && <OptionsPanel onClose={() => setScreen("title")} />}
    </div>
  );
}
