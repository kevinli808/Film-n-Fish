import { memo, useEffect, useState, type CSSProperties } from "react";
import { FISH_FRAME, FISH_PHOTO_MARK, fishCloseup, hasFishModel, projectFish } from "./fishModels";

const VIEW = `0 0 ${FISH_FRAME.width} ${FISH_FRAME.height}`;
const water = [
  { d: "M0 111 44 102 88 108 141 99 202 111 240 104V176H0Z", color: "#214e50" },
  { d: "M0 141 44 132 108 147 171 130 240 142V176H0Z", color: "#183941" },
];
const ripples = [[19,125,39], [170,119,214], [39,151,61], [140,157,185], [191,140,223]];

function useSwim(animate: boolean) {
  const [t, setTime] = useState(0);
  useEffect(() => {
    if (!animate) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0, last = 0;
    const tick = (now: number) => {
      if (now - last > 41) { setTime(now / 1000); last = now; }
      raf = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      if (reduce.matches) setTime(0);
      else raf = requestAnimationFrame(tick);
    };
    sync();
    reduce.addEventListener("change", sync);
    return () => { cancelAnimationFrame(raf); reduce.removeEventListener("change", sync); };
  }, [animate]);
  return animate ? t : 0;
}

export const FishMesh = memo(function FishMesh({ id, animate = true, gear, silhouette }: { id: string; animate?: boolean; gear?: string; silhouette?: boolean }) {
  const t = useSwim(animate);
  return <g data-fish-model={id} data-fish-gear={gear}>
    {projectFish(id, t, gear).map(({ index, color, points }) =>
      <polygon key={index} points={points.map(([x,y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ")} fill={silhouette ? "#101d24" : color} stroke={silhouette ? "#101d24" : color} strokeWidth=".45" strokeLinejoin="round" />)}
  </g>;
});

export default function FishPortrait({ id, gear, animate = true, label, className, style, closeup, silhouette }: {
  id: string; gear?: string; animate?: boolean; label?: string; className?: string; style?: CSSProperties; closeup?: boolean; silhouette?: boolean;
}) {
  return <svg viewBox={closeup ? fishCloseup(id) : VIEW} role={label ? "img" : undefined} aria-label={label} aria-hidden={!label || undefined}
    className={className} style={{ display:"block", ...(closeup ? {background:silhouette ? "#786b57" : "#315f60"} : {}), ...style }}>
    <rect width="240" height="176" fill={silhouette ? "#786b57" : "#315f60"} />
    {water.map(({ d, color }) => <path key={d} d={d} fill={color} />)}
    <path d={ripples.map(([x,y,end]) => `M${x} ${y}H${end}`).join("")} stroke="#90b6a6" strokeOpacity=".55" strokeWidth="2" />
    <FishMesh id={id} gear={gear} animate={animate} silhouette={silhouette} />
  </svg>;
}

export function captureFishPhoto(id: string, pose: number) {
  const size = 220, canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#254a51";
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = "#193941";
  ctx.beginPath();
  ctx.moveTo(0, 154); ctx.lineTo(62, 143); ctx.lineTo(132, 153); ctx.lineTo(220, 140); ctx.lineTo(220, 220); ctx.lineTo(0, 220); ctx.fill();
  ctx.translate(0, 30);
  ctx.scale(size / FISH_FRAME.width, size / FISH_FRAME.width);
  for (const { points, color } of projectFish(id, pose)) {
    ctx.beginPath();
    points.forEach(([x,y], i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    ctx.closePath();
    ctx.fillStyle = ctx.strokeStyle = color;
    ctx.lineWidth = .45;
    ctx.stroke(); ctx.fill();
  }
  return canvas.toDataURL() + FISH_PHOTO_MARK;
}

export function FishPrint({ id, url, className, style, label }: { id: string; url: string; className?: string; style?: CSSProperties; label?: string }) {
  const [failed, setFailed] = useState(false);
  // Legacy pictures were generated sprites. Update only their presentation,
  // leaving the original photo bytes, date, stickers and album slot untouched.
  return hasFishModel(id) && (!url.endsWith(FISH_PHOTO_MARK) || failed)
    ? <FishPortrait id={id} animate={false} className={className} style={style} label={label} />
    : <img src={url.endsWith(FISH_PHOTO_MARK) ? url.slice(0, -FISH_PHOTO_MARK.length) : url} alt={label ?? ""} className={className} style={style} onError={() => setFailed(true)} />;
}
