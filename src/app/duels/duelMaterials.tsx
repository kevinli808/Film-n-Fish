import type { ReactNode } from "react";
import "./duel-materials.css";

export const primary = "sp-confirm-btn duel-primary inline-flex min-h-11 items-center justify-center text-center";
export const paperButton = "duel-paper-button min-h-11 min-w-11 touch-manipulation px-2 py-2 text-lg leading-tight";

export function Speech({ species, children }: { species: string; children: ReactNode }) {
  return <blockquote className="duel-scrap relative min-w-0 text-left">
    <div className="relative">
      <cite className="mb-0.5 block font-pond text-base leading-none tracking-wider text-[#315a4f] not-italic uppercase">{species}</cite>
      <span className="text-[1.375rem] leading-[1.12]">“{children}”</span>
    </div>
  </blockquote>;
}

export function FilmTrack({ children }: { children: ReactNode }) {
  return <div className="duel-film-frame" aria-hidden="true">
    <div className="duel-film-track relative h-10 overflow-hidden">{children}</div>
  </div>;
}
