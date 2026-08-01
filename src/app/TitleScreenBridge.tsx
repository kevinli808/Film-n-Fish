import { useEffect, useRef } from "react";
import TitleScreenApp from "./TitleScreenApp";

// This bridge is the glue between the fancy title screen UI and the main game.
// It listens for clicks on the title-screen buttons and forwards those actions
// to the host app so the player can start, open options, or reset progress.
export default function TitleScreenBridge({ onStart, onOptions, onResetProgress }: { onStart: () => void; onOptions: () => void; onResetProgress: () => void }) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = hostRef.current;
    if (!root) return;

    // The title screen is rendered by a separate component tree, so this bridge
    // needs to discover the relevant buttons from the live DOM after render.
    const findButtonByText = (label: string) => Array.from(root.querySelectorAll("button")).find((el) => {
      const text = (el.textContent || "").replace(/\s+/g, " ").trim();
      return text.toUpperCase().includes(label);
    }) as HTMLButtonElement | null;

    const playButton = (root.querySelector('[data-title-action="play"]') as HTMLButtonElement | null) ?? findButtonByText("PLAY");
    const resetButton = (root.querySelector('[data-title-action="quit"]') as HTMLButtonElement | null) ?? findButtonByText("QUIT");
    const optionsButton = (root.querySelector('[data-title-action="options"]') as HTMLButtonElement | null) ?? findButtonByText("OPTIONS");

    // Hide the version stamp that is displayed by the title-screen UI so it
    // does not clash with the in-game overlay styling.
    const versionNode = Array.from(root.querySelectorAll("div")).find((el) => {
      const text = (el.textContent || "").replace(/\s+/g, " ").trim();
      return el.children.length === 0 && (text.includes("EARLY ACCESS") || text.includes("v0.1.0"));
    }) as HTMLDivElement | null;

    if (versionNode) {
      versionNode.style.display = "none";
    }

    if (!playButton && !optionsButton && !resetButton) return;

    // Intercept the play button so the game can start without the title screen
    // trying to handle the click itself.
    const handler = (event: MouseEvent) => {
      event.preventDefault();
      event.stopPropagation();
      onStart();
    };
    playButton?.addEventListener("click", handler, true);

    let resetHandler: ((event: MouseEvent) => void) | null = null;
    if (resetButton) {
      // Mark the reset button so the bridge can style it as a special action.
      resetButton.classList.add("sp-title-reset-button");
      resetHandler = (event: MouseEvent) => {
        event.preventDefault();
        event.stopPropagation();
        onResetProgress();
      };
      resetButton.addEventListener("click", resetHandler, true);
    }

    // Route the options button to the settings UI instead of letting the title
    // screen stay active in the background.
    const optionsHandler = (event: MouseEvent) => {
      event.preventDefault();
      event.stopPropagation();
      onOptions();
    };
    optionsButton?.addEventListener("click", optionsHandler, true);

    return () => {
      playButton?.removeEventListener("click", handler, true);
      if (resetButton && resetHandler) resetButton.removeEventListener("click", resetHandler, true);
      optionsButton?.removeEventListener("click", optionsHandler, true);
    };
  }, [onStart, onOptions, onResetProgress]);

  return (
    // The bridge hosts the title screen content while also enforcing the custom
    // styling that makes the menu feel like part of the game rather than a plain web page.
    <div ref={hostRef} className="sp-title-screen-bridge" style={{ position: "fixed", inset: 0, zIndex: 60 }}>
      <style>{`
        .sp-title-screen-bridge {
          overflow: hidden;
          background: #06111e;
        }
        .sp-title-screen-bridge > div:not(.sp-title-version-tag) {
          width: 100vw !important;
          height: 100vh !important;
        }
        .sp-title-screen-bridge .absolute { position: absolute !important; }
        .sp-title-screen-bridge .relative { position: relative !important; }
        .sp-title-screen-bridge .fixed { position: fixed !important; }
        .sp-title-screen-bridge .inset-0 { inset: 0 !important; }
        .sp-title-screen-bridge .bottom-0 { bottom: 0 !important; }
        .sp-title-screen-bridge .bottom-5 { bottom: 1.25rem !important; }
        .sp-title-screen-bridge .top-4 { top: 1rem !important; }
        .sp-title-screen-bridge .left-4 { left: 1rem !important; }
        .sp-title-screen-bridge .right-4 { right: 1rem !important; }
        .sp-title-screen-bridge .left-1\/2 { left: 50% !important; }
        .sp-title-screen-bridge .-translate-x-1\/2 { transform: translateX(-50%) !important; }
        .sp-title-screen-bridge .w-full { width: 100% !important; }
        .sp-title-screen-bridge .h-full { height: 100% !important; }
        .sp-title-screen-bridge .size-full { width: 100% !important; height: 100% !important; }
        .sp-title-screen-bridge .overflow-hidden { overflow: hidden !important; }
        .sp-title-screen-bridge .pointer-events-none { pointer-events: none !important; }
        .sp-title-screen-bridge .flex { display: flex !important; }
        .sp-title-screen-bridge .flex-col { flex-direction: column !important; }
        .sp-title-screen-bridge .items-center { align-items: center !important; }
        .sp-title-screen-bridge .justify-center { justify-content: center !important; }
        .sp-title-screen-bridge .justify-between { justify-content: space-between !important; }
        .sp-title-screen-bridge .text-center { text-align: center !important; }
        .sp-title-screen-bridge .mx-4 { margin-left: 1rem !important; margin-right: 1rem !important; }
        .sp-title-screen-bridge .mt-4 { margin-top: 1rem !important; }
        .sp-title-screen-bridge .mb-4 { margin-bottom: 1rem !important; }
        .sp-title-screen-bridge .mb-5 { margin-bottom: 1.25rem !important; }
        .sp-title-screen-bridge .mb-12 { margin-bottom: 3rem !important; }
        .sp-title-screen-bridge .gap-3 { gap: 0.75rem !important; }
        .sp-title-screen-bridge .px-4 { padding-left: 1rem !important; padding-right: 1rem !important; }
        .sp-title-screen-bridge .py-3 { padding-top: 0.75rem !important; padding-bottom: 0.75rem !important; }
        .sp-title-screen-bridge .py-4 { padding-top: 1rem !important; padding-bottom: 1rem !important; }
        .sp-title-screen-bridge .max-w-xs { max-width: 20rem !important; }
        .sp-title-screen-bridge button { font: inherit; }
        .sp-title-screen-bridge svg { display: block; }
        .sp-title-screen-bridge .size-full.relative.overflow-hidden.select-none {
          min-height: 100vh !important;
        }
        .sp-title-screen-bridge .relative.flex.flex-col.items-center.justify-center.size-full {
          justify-content: center !important;
          align-items: center !important;
          padding-top: 0 !important;
          padding-left: 0 !important;
          padding-right: 0 !important;
        }
        .sp-title-screen-bridge .text-center.mb-12 {
          margin-bottom: 1.3rem !important;
        }
        .sp-title-screen-bridge .flex.flex-col.gap-3.w-full.max-w-xs {
          width: min(72vw, 300px) !important;
          max-width: 300px !important;
          gap: 0.5rem !important;
          margin-top: 0.1rem !important;
        }
        .sp-title-screen-bridge .flex.flex-col.gap-3.w-full.max-w-xs > button {
          min-height: 38px !important;
          padding-top: 0.4rem !important;
          padding-bottom: 0.4rem !important;
          font-size: 0.54rem !important;
          letter-spacing: 0.12em !important;
          border-width: 2px !important;
        }
        .sp-title-screen-bridge [data-title-action] {
          position: relative !important;
          color: transparent !important;
          font-size: 0 !important;
          line-height: 0 !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }
        .sp-title-screen-bridge [data-title-action]::before {
          display: block;
          position: absolute;
          inset: 0;
          padding-top: 0.68rem;
          margin: 0;
          font-family: 'Press Start 2P', monospace;
          font-size: 0.54rem;
          line-height: 1;
          text-align: center;
        }
        .sp-title-screen-bridge [data-title-action="play"]::before { content: '▶  PLAY'; color:#f0a030; }
        .sp-title-screen-bridge [data-title-action="options"]::before { content: '⚙  OPTIONS'; color:#70c050; }
        .sp-title-screen-bridge [data-title-action="quit"]::before { content: '↻  RESET PROGRESS'; color:#c06050; }
        .sp-title-screen-bridge .sp-title-reset-button {
          color: transparent !important;
          position: relative !important;
          font-size: 0 !important;
          line-height: 0 !important;
        }
        .sp-title-screen-bridge .sp-title-reset-button::after {
          display: none;
        }
        .sp-title-screen-bridge h1 {
          font-size: clamp(2.65rem, 6vw, 4.8rem) !important;
          letter-spacing: 0.08em !important;
          text-shadow: 0 0 28px rgba(240,160,48,0.7), 0 0 56px rgba(201,124,0,0.48), 4px 4px 0 #5a2800 !important;
        }
        .sp-title-screen-bridge p {
          margin-top: 0.8rem !important;
          font-size: 1.12rem !important;
          letter-spacing: 0.18em !important;
        }
        .sp-title-version-tag {
          position: fixed !important;
          left: 50% !important;
          bottom: 1.15rem !important;
          transform: translateX(-50%) !important;
          z-index: 100 !important;
          font-family: 'VT323', monospace !important;
          font-size: 0.82rem !important;
          letter-spacing: 0.12em !important;
          color: #a08060 !important;
          text-shadow: 0 0 6px rgba(201, 124, 0, 0.25) !important;
          white-space: nowrap !important;
          pointer-events: none !important;
        }
      `}</style>
      <TitleScreenApp onResetProgress={onResetProgress} />
      <div className="sp-title-version-tag">v0.1.0 · EARLY ACCESS</div>
    </div>
  );
}
