type Vec = readonly [number, number, number];
// Longitudinal stations: x, half height, half width, vertical offset.
type Ring = readonly [number, number, number, number?];
type Fin = { edge: readonly Vec[]; ridge: Vec; colors?: readonly string[]; pair?: boolean };
type FishSpec = {
  rings: readonly Ring[]; size: number; back: string; flank: string; belly: string;
  bands?: readonly (readonly [number, number, string])[];
  tail: Fin; fins: readonly Fin[]; finColors: readonly string[];
  eye: Vec;
};
type Face = { points: readonly Vec[]; color: string; part?: "tail" | "eye" | "gear" };

const fork = (root: number, length: number, spread: number, notch: number, colors?: readonly string[]): Fin => ({
  edge: [[root, .12, 0], [root - length, spread, .035], [root - notch, .025, .02], [root - length * .93, -spread * .88, -.03], [root, -.12, 0]],
  ridge: [root - notch * .68, 0, .105], colors,
});
const fan = (root: number, length: number, spread: number): Fin => ({
  edge: [[root, .1, 0], [root - length * .82, spread, -.06], [root - length, spread * .53, .04], [root - length, -spread * .54, .04], [root - length * .77, -spread, -.04], [root, -.1, 0]],
  ridge: [root - length * .47, .015, .12],
});
const dorsal = (start: number, end: number, base: number, peak: number, colors?: readonly string[]): Fin => ({
  edge: [[start, base, 0], [start + (end - start) * .4, peak, 0], [end, base * .77, 0]],
  ridge: [(start + end) / 2, (base * 2 + peak) / 3, .075], colors,
});
const pectoral = (x: number, z: number, length: number, drop: number): Fin => ({
  edge: [[x, .01, z], [x - length * .72, -drop, z + .25], [x - length, -drop * .78, z + .14], [x - .11, -.17, z]],
  ridge: [x - length * .38, -drop * .48, z + .16], pair: true,
});

const species = {
  soggy_frog: {
    size: .86, back: "#90bc54", flank: "#527c39", belly: "#d9dc8c",
    rings: [[-.8,.09,.10],[-.47,.37,.21],[-.02,.47,.3],[.46,.34,.28],[.72,.13,.16,-.04],[.77,.045,.075,-.05]],
    tail: fan(-.8,.42,.29), fins: [dorsal(.34,-.58,.30,.60), pectoral(.34,.25,.49,.34)],
    finColors: ["#75934b","#abc36b","#466f45"], eye: [.54,.125,.248],
  },
  sunset_guppy: {
    size: .90, back: "#ff8735", flank: "#eb601e", belly: "#ffc064",
    rings: [[-.81,.095,.08],[-.53,.25,.15],[-.06,.43,.23],[.42,.36,.23],[.69,.21,.175],[.81,.085,.09]],
    bands: [[-.605,-.56,"#773622"],[-.56,-.38,"#fff6dd"],[-.38,-.335,"#773622"],[.25,.295,"#883825"],[.295,.52,"#fff7e5"],[.52,.565,"#883825"]],
    tail: fan(-.81,.54,.4), fins: [dorsal(.21,-.62,.33,.65), pectoral(.19,.205,.39,.36)],
    finColors: ["#ffac4e","#e86527","#b84926"], eye: [.625,.125,.166],
  },
  pebble_dace: {
    size: .90, back: "#809aaa", flank: "#50687f", belly: "#ddd1b1",
    rings: [[-.93,.078,.08],[-.65,.17,.16],[-.18,.26,.25],[.32,.28,.27],[.72,.19,.22],[.93,.075,.11]],
    tail: fork(-.93,.42,.27,.17), fins: [dorsal(.03,-.48,.22,.38), pectoral(.46,.23,.46,.25)],
    finColors: ["#da8960","#a65643","#edab72"], eye: [.71,.09,.21],
  },
  button_perch: {
    size: .92, back: "#f1c848", flank: "#d69732", belly: "#ffe3a6",
    rings: [[-.73,.11,.085],[-.45,.33,.17],[-.02,.48,.29],[.43,.38,.25],[.72,.19,.16],[.79,.075,.10]],
    bands: [[-.43,-.33,"#674934"],[-.11,.02,"#725137"],[.24,.35,"#674934"]],
    tail: fan(-.73,.36,.30), fins: [dorsal(.35,-.18,.36,.68), dorsal(-.19,-.52,.29,.51), pectoral(.47,.205,.38,.39)],
    finColors: ["#da7930","#f0b944","#824430"], eye: [.62,.118,.178],
  },
  reed_minnow: {
    size: .86, back: "#c6d787", flank: "#629b6d", belly: "#e1efb4",
    rings: [[-.93,.048,.055],[-.64,.13,.105],[-.14,.19,.14],[.40,.186,.16],[.78,.128,.13],[.98,.055,.07,-.018]],
    tail: fork(-.93,.58,.32,.18), fins: [dorsal(.26,-.31,.15,.34), pectoral(.51,.135,.42,.22)],
    finColors: ["#ababdf","#746caa","#cfc0ff"], eye: [.78,.062,.128],
  },
  ember_koi: {
    size: .96, back: "#d74b38", flank: "#963c43", belly: "#f5804e",
    rings: [[-.88,.09,.08],[-.57,.22,.18],[-.07,.36,.25],[.43,.36,.28],[.73,.22,.21],[.90,.08,.105]],
    tail: fan(-.88,.55,.36), fins: [dorsal(.53,-.47,.30,.60), pectoral(.53,.23,.62,.47)],
    finColors: ["#ff9351","#e34b29","#6e2b46"], eye: [.69,.112,.199],
  },
  derpy_axolotl: {
    size: 1.02, back: "#f398b5", flank: "#dc5d91", belly: "#ffc8ba",
    rings: [[-.96,.075,.08],[-.55,.21,.17],[0,.29,.27],[.4,.37,.32],[.69,.27,.25],[.85,.115,.13]],
    tail: fork(-.96,.38,.22,.23), fins: [
      dorsal(.30,-.82,.21,.46), pectoral(.54,.25,.43,.36),
      {edge:[[.27,.145,.245],[.13,.58,.39],[-.01,.52,.41],[.12,.16,.29]],ridge:[.13,.34,.37],pair:true},
      {edge:[[.14,.10,.26],[-.20,.43,.42],[-.27,.28,.43],[-.06,.09,.28]],ridge:[-.09,.25,.38],pair:true},
    ], finColors: ["#d84978","#ff9cb8","#a83367"], eye: [.65,.115,.248],
  },
  mossy_turtle: {
    size: 1.04, back: "#70bca7", flank: "#287873", belly: "#d8dfaa",
    rings: [[-.8,.105,.11],[-.53,.32,.22],[-.15,.59,.36],[.27,.51,.32],[.59,.27,.24,-.06],[.76,.088,.115,-.10]],
    bands: [[-.31,-.19,"#b2ce75"],[.17,.29,"#a2c875"]],
    tail: fork(-.8,.43,.35,.22), fins: [dorsal(.29,-.66,.43,.80,["#398f79","#88cba6"]), pectoral(.41,.26,.68,.43), pectoral(-.15,.27,.48,.37)],
    finColors: ["#359385","#8aca99","#26585c"], eye: [.57,.105,.217],
  },
  crystal_trout: {
    size: 1.07, back: "#74d9e9", flank: "#4278b3", belly: "#c9f2f3",
    rings: [[-.91,.078,.07],[-.58,.22,.14],[-.15,.30,.22],[.35,.32,.25],[.74,.23,.22],[.97,.074,.10]],
    bands: [[-.47,-.37,"#9ab4f0"],[-.04,.11,"#b5ebf2"]],
    tail: fork(-.91,.56,.37,.20), fins: [dorsal(.30,-.27,.28,.64), dorsal(-.38,-.72,.18,.38), pectoral(.54,.23,.54,.36)],
    finColors: ["#abf4fa","#599ee1","#977ed2"], eye: [.731,.121,.205],
  },
  moonlit_catfish: {
    size: 1.08, back: "#767cbb", flank: "#484e8e", belly: "#b8a8d0",
    rings: [[-.93,.09,.085],[-.63,.18,.15],[-.16,.22,.245],[.39,.32,.35],[.73,.23,.31],[.94,.11,.20,-.035],[1.02,.066,.14,-.06]],
    tail: fan(-.93,.37,.31), fins: [dorsal(.42,-.24,.265,.53), pectoral(.59,.27,.65,.39),
      {edge:[[.89,-.035,.21],[1.33,-.17,.25],[1.48,-.33,.27],[1.21,-.17,.26],[.87,-.085,.25]],ridge:[1.21,-.14,.29],colors:["#e4cbe9"],pair:true},
      {edge:[[.78,-.11,.24],[1.10,-.31,.28],[1.26,-.37,.3],[1.03,-.33,.28],[.75,-.14,.26]],ridge:[1.06,-.28,.33],colors:["#c7a8dd"],pair:true},
    ],
    finColors: ["#9590c6","#6878bc","#484578"], eye: [.763,.09,.284],
  },
  cosmic_koi: {
    size: 1.19, back: "#ff932b", flank: "#ef6d1c", belly: "#fc8327",
    rings: [[-.87,.10,.105],[-.59,.21,.155],[-.12,.35,.235],[.38,.34,.28],[.75,.21,.215],[.96,.085,.11]],
    tail: fork(-.87,.83,.60,.17,["#ff9738","#ec6222","#ffc05b","#f27622"]),
    fins: [dorsal(.56,-.59,.30,.71), dorsal(-.45,-.83,.16,.42), pectoral(.52,.22,.88,.52), pectoral(.02,.19,.73,.46)],
    finColors: ["#ffae47","#ee6a1f","#dc501b"], eye: [.735,.11,.211],
  },
  glitchy_duck: {
    size: 1.22, back: "#f88bb5", flank: "#c14a83", belly: "#bbcbd7",
    rings: [[-1.02,.078,.08],[-.73,.155,.14],[-.28,.31,.215],[.22,.38,.285],[.66,.28,.245],[1.01,.08,.11,-.045]],
    tail: fork(-1.02,.47,.51,.15,["#dc77ac","#825b9c","#f7a5ca","#945693"]),
    fins: [dorsal(.44,-.17,.30,.54), dorsal(-.22,-.53,.23,.43), dorsal(-.55,-.78,.15,.32), dorsal(-.77,-.96,.09,.24), pectoral(.42,.22,.68,.45)],
    finColors: ["#e986ba","#a6539a","#8b4a84"], eye: [.69,.105,.229],
  },
} as const satisfies Record<string, FishSpec>;

export type FishId = keyof typeof species;
export function hasFishModel(id: string): id is FishId {
  return Object.hasOwn(species, id);
}

function buildFish(spec: FishSpec) {
  const faces: Face[] = [];
  const ringAt = (x: number): Vec[] => {
    const i = Math.max(0, spec.rings.findIndex(r => r[0] >= x) - 1);
    const a = spec.rings[i], b = spec.rings[i + 1], f = (x - a[0]) / (b[0] - a[0]);
    const lerp = (p: number, q: number) => p + (q - p) * f;
    return Array.from({ length: 8 }, (_, side) => {
      const t = side * Math.PI / 4;
      return [x, lerp(a[3] ?? 0, b[3] ?? 0) + Math.cos(t) * lerp(a[1], b[1]), Math.sin(t) * lerp(a[2], b[2])];
    });
  };
  const stations = [...new Set([...spec.rings.map(r => r[0]), ...(spec.bands ?? []).flatMap(([a, b]) => [a, b])])].sort((a,b) => a-b);
  const rings = stations.map(ringAt);
  rings.slice(0, -1).forEach((ring, i) => {
    const next = rings[i + 1], mid = (stations[i] + stations[i + 1]) / 2;
    const band = spec.bands?.find(([a,b]) => mid > a && mid < b)?.[2];
    ring.forEach((pt, side) => {
      const j = (side + 1) % ring.length;
      const color = band ?? [spec.back, spec.flank, spec.belly, spec.belly, spec.belly, spec.belly, spec.flank, spec.back][side];
      faces.push({ points: [pt, ring[j], next[j], next[side]], color });
    });
  });
  faces.push({ points: [...rings[0]].reverse(), color: spec.flank }, { points: rings.at(-1)!, color: spec.flank });
  const addFin = (fin: Fin, part?: "tail") => {
    const colors = fin.colors ?? spec.finColors;
    for (const side of fin.pair ? [1, -1] : [1]) {
      const flip = ([x, y, z]: Vec): Vec => [x, y, z * side];
      fin.edge.forEach((pt, i) => faces.push({
        points: [flip(pt), flip(fin.edge[(i + 1) % fin.edge.length]), flip(fin.ridge)],
        color: colors[i % colors.length], part,
      }));
    }
  };
  addFin(spec.tail, "tail");
  spec.fins.forEach(fin => addFin(fin));
  const [x, y, z] = spec.eye, r = .038;
  faces.push({points: [[x-r,y-r,z],[x+r,y-r,z-.022],[x+r,y+r,z-.022],[x-r,y+r,z]], color: "#111113", part: "eye"});
  return { faces, size: spec.size, tailRoot: spec.rings[0][0] };
}

const models = Object.fromEntries(Object.entries(species).map(([id, spec]) => [id, buildFish(spec)]));

const gearArt: Record<string, readonly [readonly Vec[], string][]> = {
  cozy_blanket: [[[[.1,.43,.32],[-.44,.40,.33],[-.52,-.12,.34],[.04,-.21,.35]],"#c96849"], [[[.04,.05,.36],[-.5,.11,.35],[-.52,-.04,.35],[.03,-.1,.36]],"#ffce83"]],
  night_lamp: [[[[.36,-.03,.32],[.39,-.39,.43],[.38,-.03,.33]],"#553321"], [[[.25,-.39,.45],[.48,-.39,.45],[.50,-.66,.46],[.24,-.66,.46]],"#d87837"], [[[.31,-.44,.47],[.43,-.44,.47],[.44,-.60,.47],[.30,-.60,.47]],"#ffe181"]],
  lucky_lure: [[[[.54,-.17,.31],[.76,-.25,.34],[.56,-.42,.38],[.41,-.31,.36]],"#f8c883"], [[[.56,-.34,.4],[.71,-.38,.4],[.57,-.46,.4]],"#d37160"]],
  ancient_rod: [[[[-.63,-.57,.41],[.76,.35,.47],[.79,.31,.47],[-.59,-.64,.42]],"#bc8050"], [[[.08,-.12,.49],[.26,.02,.49],[.30,-.15,.49],[.15,-.21,.49]],"#ebc173"]],
  bigger_net: [[[[.15,-.28,.41],[.52,-.08,.45],[.57,-.15,.45],[.19,-.35,.41]],"#d7a970"], [[[.12,-.23,.47],[-.16,-.26,.46],[-.25,-.57,.41],[.02,-.66,.41],[.22,-.40,.47]],"#b7c9a8"]],
  comfy_chair: [[[[.33,-.16,.39],[.05,-.07,.37],[-.14,-.44,.44],[.17,-.48,.47]],"#cc7761"], [[[.17,-.44,.47],[-.14,-.40,.45],[-.31,-.52,.42],[.08,-.57,.48]],"#efc081"], [[[.1,-.52,.48],[-.2,-.48,.44],[-.14,-.70,.47],[-.09,-.70,.47],[-.13,-.55,.47],[.03,-.57,.48],[.01,-.73,.49],[.07,-.73,.49]],"#d99d68"]],
};

export const FISH_PHOTO_MARK = "#fish-mesh-v1";
export const FISH_FRAME = { width: 240, height: 176 };
export function fishCloseup(id: string) {
  if (id === "moonlit_catfish") return "25 25 207 125";
  const size = hasFishModel(id) ? models[id].size : 1;
  return size > 1.1 ? "6 18 224 140" : size > 1 ? "32 24 181 124" : "42 30 159 112";
}
const light: Vec = [.34, .74, .57];

// Software orthographic camera. The same depth-sorted, flat-lit faces are used
// by SVG portraits, the arena and the shutter, without allocating WebGL contexts.
export function projectFish(id: string, time = 0, gear?: string) {
  if (!hasFishModel(id)) return [];
  const model = models[id];
  const yaw = -.28 + .16 * Math.sin(time * 2.3);
  const pitch = .19 + .05 * Math.sin(time * 1.7);
  const transform = ([x,y,z]: Vec, tail: boolean): Vec => {
    if (tail) {
      const d = x - model.tailRoot, wag = .24 * Math.sin(time * 3.8);
      x = model.tailRoot + d * Math.cos(wag);
      z += d * Math.sin(wag);
    }
    const depth = z * Math.cos(yaw) - x * Math.sin(yaw);
    return [x * Math.cos(yaw) + z * Math.sin(yaw), y * Math.cos(pitch) - depth * Math.sin(pitch), y * Math.sin(pitch) + depth * Math.cos(pitch)];
  };
  const extra = (gear && gearArt[gear] || []).map(([points, color]): Face => ({points, color, part: "gear"}));
  return [...model.faces, ...extra].map((face, index) => {
    const pts = face.points.map(v => transform(v, face.part === "tail"));
    const [a,b,c] = pts;
    const u = b.map((v,i) => v - a[i]), v = c.map((p,i) => p - a[i]);
    const n = [u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]];
    const length = Math.hypot(...n) || 1;
    const illumination = Math.abs(n[2]/length) < .01 ? .1 : n.reduce((sum, k, i) => sum + k * light[i], 0) * Math.sign(n[2]) / length;
    const shade = .79 + .26 * Math.max(-.35, illumination);
    const base = Number.parseInt(face.color.slice(1), 16);
    const color = face.part === "eye" ? face.color : `rgb(${[16,8,0].map(shift => Math.min(255, Math.round(((base >> shift)&255)*shade))).join(",")})`;
    const scale = 60 * model.size;
    return {
      index, color, depth: face.part === "eye" || face.part === "gear" ? 1 + (face.part === "gear" ? index / 1000 : 0) : pts.reduce((sum, p) => sum + p[2], 0) / pts.length,
      points: pts.map(([x,y]) => [129 + x * scale, 87 - y * scale + Math.sin(time*1.55)*2.8] as const),
    };
  }).sort((a,b) => a.depth - b.depth);
}
