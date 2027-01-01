import type { ReactNode } from "react";
import { FIELD, PLATFORMS } from "./simulation";

export type ArenaLight = {
  sky: string; horizon: string; water: string; glow: string; night: number;
  sun: number; moon: number;
};
export const DEFAULT_LIGHT: ArenaLight = {
  sky: "#101c3a", horizon: "#3b526e", water: "#244e68", glow: "#dfd9ff", night: .86, sun: 0, moon: 1,
};

function Pad({ x, y, w, depth, bright = false }: {
  x: number; y: number; w: number; depth: number; bright?: boolean;
}) {
  return <g transform={`translate(${x} ${y}) scale(${w / 200} ${depth / 64})`}>
    <path d="M0 4 23-8l126-3 51 18-6 24-22 19-31 11H54L19 49 2 27Z" fill="#153a35" stroke="#142d32" strokeWidth="2" />
    <path d="M0 4 16-10 48-23l48-5 49 6 35 13 20 16-25 15-34 14-36 4 14-19-34 22-42-7L14 22Z" fill={bright ? "#629266" : "#487c61"} stroke="#213c34" strokeWidth="2" />
    <path d="m16-10 80-18-8 33L0 4Zm80-18 49 6 35 13-92 14Zm-8 33 87 17-34 14-36 4 14-19-34 22Z" fill={bright ? "#92a96b" : "#6a9270"} />
    <path d="m88 5 112 2-25 15-56-1-34 22-42-7Z" fill="#416d51" />
    <path d="m15-1 73 6 9-28m-9 28 67-24M88 5l64 23M88 5 38 26" fill="none" stroke="#c0ce88" strokeOpacity=".57" strokeWidth="1.4" />
    <path d="m2 4 28-1 28 .7 22 .1 40 .5 35 .4 42 1.3" stroke="#e3d99c" strokeOpacity=".54" fill="none" strokeWidth="1.8" />
  </g>;
}

function Bloom({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx="20" ry="5" fill="#2d5950" />
    <path d="m-18-2 3-8 7 3 2-13 8 6 6-9 3 15 8-2-2 8-16 5Z" fill="#d3a2b6" stroke="#673d65" strokeWidth="1.5" />
    <path d="m-8-7 7-3 7-6 5 13-10 5Z" fill="#f9d6c0" />
    <path d="m-4-5 7 2 4-3-5-3Z" fill="#f5ba68" />
  </g>;
}

const WATER_FACETS = [
  "0,235 142,211 242,248 64,260", "245,220 389,202 456,245 278,259", "505,248 676,212 798,233 645,271",
  "799,214 960,198 960,244 866,254", "0,327 110,289 277,310 115,350", "688,315 822,274 960,301 960,330",
  "0,398 181,359 221,417 38,445", "716,392 823,343 960,361 960,400", "174,461 414,413 536,453 352,490",
  "638,455 827,420 960,445 960,490 758,490", "0,461 89,445 178,481 117,490 0,490",
];
const SKY_STARS = [[78,24],[124,58],[168,30],[252,48],[327,19],[368,68],[510,43],[599,23],[657,59],[713,31],[868,40],[923,22]];

export function ArenaScenery({ light, mode, children }: { light: ArenaLight; mode: "fighter" | "boss"; children: ReactNode }) {
  const night = light.night > .56;
  return <svg viewBox={`0 0 ${FIELD.width} ${FIELD.height}`} className="block w-full select-none" aria-hidden="true" data-arena-scene={mode}>
    <rect width="960" height="174" fill={light.sky} />
    <path d="M0 112 123 102 243 115 385 108 495 119 717 102 837 108 960 101v74H0Z" fill={light.horizon} />
    <g opacity={light.night} fill="#efe7ff">
      {SKY_STARS.map(([x,y], i) => <path key={x} transform={`translate(${x} ${y}) scale(${i % 3 ? .65 : 1})`} d="M0-4 1-1 4 0 1 1 0 4-1 1-4 0-1-1Z" />)}
    </g>
    <path d={night ? "M779 32a24 24 0 1 0 15 37 25 25 0 0 1-15-37Z" : "M748 73 756 57l22-5 17 12 4 21-12 17-24 2-15-13Z"} fill={night ? "#f2e7fb" : light.glow} opacity={Math.max(light.moon, light.sun)} />
    <path d="M0 129 89 75l68 45 67-54 107 67 87-28 54 23 127-65 99 68 83-39 65 32 64-56 50 40v65H0Z" fill={light.sky} opacity=".69" />
    <path d="M0 154 69 125l51 27 71-26 67 28 95-24 71 26 78-2 108-24 88 25 96-16 68 11 51-23 47 19v30H0Z" fill="#223c42" opacity=".73" />
    <rect y="164" width="960" height="326" fill={light.water} />
    {WATER_FACETS.map((points, i) => <polygon key={points} points={points} fill={i % 2 ? "#a4d9c9" : "#98a9df"} opacity={i % 3 ? .10 : .19} />)}
    <g stroke={light.glow} opacity={.24 * Math.max(light.sun, light.moon)} strokeWidth="2">
      {[22,43,63,86,118,160,205,265].map((offset,i) =>
        <path key={offset} d={`M${770 - 11 - i * 5} ${164 + offset}h${22 + i * 11}`} />)}
    </g>
    <g fill="none" stroke="#bed9cd" strokeOpacity=".33" strokeWidth="1.6">
      <path d="M33 298h48m-31 7h61m-100 86h78m39 5h45m655-92h73m-28 7h61m-171 145h81m36-9h56M280 450h66m231 14h38M155 186h81m-104 6h45m396 7h51" />
      <ellipse cx="112" cy="425" rx="58" ry="13" /><ellipse cx="857" cy="393" rx="54" ry="12" />
    </g>
    {mode === "fighter" ? <>
      <ellipse cx="480" cy="387" rx="360" ry="34" fill="#0f333a" opacity=".65" />
      {PLATFORMS.map((pad, i) => <Pad key={pad.x} x={pad.x} y={pad.y} w={pad.right-pad.x} depth={i === 0 ? 54 : 29} bright={i === 0} />)}
      <Bloom x={113} y={239} s={.67} /><Bloom x={798} y={239} s={.68} /><Bloom x={535} y={202} s={.64} />
    </> : <>
      <ellipse cx="480" cy="314" rx="402" ry="168" fill="#132f38" opacity=".52" />
      <path d="m480 143 147 16 121 50 72 67 26 63-72 69-163 37-132 9-140-5-134-39-82-66 13-67 75-76 120-46Z" fill="#25493f" stroke="#14363d" strokeWidth="3" />
      <path d="m480 139 142 13 125 43 76 75 27 57-77 65-162 42-133 9-140-9-135-37-81-68 14-65 79-75 114-37Z" fill="#67956e" stroke="#b1c892" strokeWidth="3" />
      <path d="m480 139 142 13-139 133-154-133Zm142 13 125 43 76 75-340 15Zm-139 133 367 42-77 65-162 42Zm0 0-5 158-140-9-135-37Zm0 0-361 44 14-65 79-75Z" fill="#8fab75" />
      <path d="m483 285 128 149-133 9Zm-361 44 361-44-280 112Zm93-140 114-37 154 133Zm635 138-367-42 340-15Z" fill="#517d62" />
      <path d="M485 287 331 154m154 133L618 153m-133 134 337-15m-337 15 128 145m-128-145-7 154m7-154L203 396m282-109-360 42m360-42L215 190" fill="none" stroke="#dbe3a7" strokeOpacity=".34" strokeWidth="3" />
      <Bloom x={184} y={219} s={.75} /><Bloom x={788} y={234} s={.8} /><Bloom x={739} y={413} s={.85} />
    </>}
    <Pad x={20} y={422} w={105} depth={18} /><Bloom x={57} y={418} s={.7} />
    <Pad x={840} y={413} w={100} depth={19} /><Bloom x={896} y={414} s={.72} />
    {children}
  </svg>;
}

export function Angler({ facing }: { facing: -1 | 1 }) {
  return <g transform={`scale(${facing} 1)`} stroke="#1b302f" strokeWidth="2.4" strokeLinejoin="round">
    <path d="m-18-27 16-1-4 25-15 2Zm20 0 15-3 4 25-16 4Z" fill="#2b4154" />
    <path d="m-20-7 14 1v5h-22Zm23 0 16-1 10 7H4Z" fill="#362b2b" />
    <path d="m-23-48 14-12 24 2 12 18-13 14-33-1Z" fill="#477e70" />
    <path d="m-9-60 13 3 1 30-24-1Z" fill="#306157" /><path d="m4-51 13-6 12 18-8 8-12-9Z" fill="#6b9b7d" />
    <path d="m20-40 13-3 2 7-12 5Z" fill="#e6ae85" />
    <path d="m-13-78 29-3 10 13-10 14-21-1-12-10Z" fill="#eab385" />
    <path d="m16-81 10 13-10 14H7l7-14Z" fill="#be805b" stroke="none" />
    <path d="m-19-79 8-19 25-3 10 19 12 5-10 7-49-3-7-5Z" fill="#d5a769" />
    <path d="m-11-98 25-3 10 19-23 2Z" fill="#f4d291" /><path d="m-20-81 21 1 23-2 6 4-27 4-24-3Z" fill="#896548" />
    <path d="m-11-55 17 3 9-3-1 7-17 4-9-4Z" fill="#c15d43" />
    <path d="M12-67h4m8 0h3" stroke="#382e28" strokeWidth="3" />
  </g>;
}
