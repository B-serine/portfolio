/* eslint-disable @next/next/no-img-element */
import type { Project } from "@/data/projects";

const W = "#fff", P = "#F2A6D5", L = "#B99AFF", B = "#F9D7EC";

// Small abstract illustrations, one motif per project. They are decorative, not screenshots.
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const stable = (value: number) => Math.round(value * 1000) / 1000;
const dot = (x: number, y: number, r = 4, fill = W, key?: string | number) => <circle key={key ?? `${x}-${y}`} cx={x} cy={y} r={r} fill={fill} stroke="none" />;
const box = (x: number, y: number, w: number, h: number, fill = "none", key?: string | number) => <rect key={key ?? `${x}-${y}`} x={x} y={y} width={w} height={h} rx="5" fill={fill} />;

const art: Record<Project["art"], () => React.ReactNode> = {
  wave: () => <>{[0, 1, 2].map((k) => <path key={k} stroke={[W, P, L][k]} d={range(61).map((i) => `${i ? "L" : "M"}${40 + i * 4},${stable(90 + Math.sin(i / (2 + k * 1.3)) * (34 - k * 8))}`).join("")} />)}</>,
  series: () => <><path d="M40 130L70 112L95 122L125 86L150 100L180 66L205 76" /><path d="M205 76L235 48L260 58L285 34" stroke={P} strokeDasharray="6 7" /><path d="M40 145H285" strokeOpacity=".4" />{dot(205, 76, 6, P)}</>,
  dashboard: () => <>{box(60, 40, 200, 110)}{range(5).map((i) => box(76 + i * 24, 134 - [30, 52, 40, 66, 58][i], 14, [30, 52, 40, 66, 58][i], i === 3 ? P : L, i))}<circle cx="225" cy="86" r="22" /><path d="M225 64a22 22 0 0 1 20 31" stroke={P} strokeWidth="7" /></>,
  clusters: () => <>{[[100, 70, P], [215, 75, W], [155, 130, L]].map(([x, y, c], k) => <g key={k}><circle cx={x as number} cy={y as number} r="34" strokeDasharray="4 6" strokeOpacity=".6" />{range(8).map((i) => dot(stable((x as number) + Math.cos(i * 2.4) * (6 + i * 3)), stable((y as number) + Math.sin(i * 2.4) * (6 + i * 3)), 4, c as string, i))}</g>)}</>,
  anomaly: () => <><path d="M40 112L65 100L85 115L105 98L125 110L148 40L170 108L195 96L215 114L240 100L280 108" /><circle cx="148" cy="40" r="15" stroke={P} />{dot(148, 40, 6, P)}<path d="M40 82H280M40 140H280" strokeDasharray="3 6" strokeOpacity=".4" /></>,
  warning: () => <>{range(12).map((i) => { const x = 85 + (i % 4) * 50, y = 50 + Math.floor(i / 4) * 40, hot = i === 6; return <g key={i} stroke={hot ? P : W} strokeOpacity={hot ? 1 : 0.6}><circle cx={x} cy={y} r="7" /><path d={`M${x - 11} ${y + 22}c0-16 22-16 22 0`} />{hot && <circle cx={x} cy={y + 6} r="24" />}</g>; })}</>,
  churn: () => <><path d="M70 45H250L195 105V150H125V105Z" />{range(7).map((i) => dot(100 + i * 20, 62 + (i % 2) * 12, 4, i % 3 ? W : P, i))}<path d="M222 110q30 10 40 40m0 0l-12-6m12 6l3-13" stroke={P} /></>,
  text: () => <>{box(65, 45, 120, 100)}<path d="M82 68H168M82 85H150M82 102H165M82 119H135" />{[[235, 65, P], [235, 125, L]].map(([x, y, c], k) => <g key={k} stroke={c as string}><circle cx={x as number} cy={y as number} r="22" /><path d={k ? "M226 132q9-10 18 0" : "M226 70q9 10 18 0"} />{dot((x as number) - 8, (y as number) - 6, 2.5)}{dot((x as number) + 8, (y as number) - 6, 2.5)}</g>)}</>,
  report: () => <>{box(50, 40, 90, 110)}<path d="M65 62H125M65 78H110M65 94H122M65 110H100M65 126H118" strokeOpacity=".7" /><path d="M150 95H180m-10-10l10 10-10 10" stroke={P} />{range(4).map((i) => <g key={i}>{box(195, 45 + i * 27, 24, 18, L)}{box(225, 45 + i * 27, 50, 18)}</g>)}</>,
  competition: () => <><path d="M125 45h70v30c0 46-70 46-70 0zM125 55H102c0 25 14 32 27 32M195 55h23c0 25-14 32-27 32M160 110v24M132 145h56" /><path d="M145 72l12 12 20-24" stroke={P} />{[[80, 50], [250, 45], [70, 125], [255, 120]].map(([x, y]) => dot(x, y, 3, B))}</>,
  face: () => <><path d="M105 55V35h25M190 35h25v20M215 135v20h-25M130 155h-25v-20" strokeWidth="4" /><ellipse cx="160" cy="95" rx="36" ry="48" /><path d="M128 86L148 80L160 98L172 80L192 86M160 98V112M144 120L160 115L176 120L160 127Z" strokeOpacity=".7" />{[[148, 80], [172, 80], [160, 98], [144, 120], [176, 120]].map(([x, y]) => dot(x, y, 3.5, P))}</>,
  city: () => <>{range(48).map((i) => { const x = i % 8, y = Math.floor(i / 8), d = Math.hypot(x - 3.5, y - 2.5); return box(68 + x * 24, 26 + y * 24, 19, 19, d < 1.3 ? P : d < 2.4 ? L : d < 3.2 ? "rgba(255,255,255,.3)" : "rgba(255,255,255,.08)", i); })}</>,
  route: () => <><path d="M50 145C95 145 80 70 135 80S175 140 215 115S230 45 275 45" strokeWidth="14" strokeOpacity=".25" /><path d="M50 145C95 145 80 70 135 80S175 140 215 115S230 45 275 45" strokeDasharray="8 8" />{dot(50, 145, 9, L)}{dot(135, 80, 7, P)}{dot(215, 115, 7, W)}{dot(275, 45, 9, P)}</>,
  fire: () => <><path d="M40 60l60-22 50 24 65-18 65 30M55 120l55-18 55 26 60-22 55 20M100 38l10 64M150 62l15 66M215 44l10 62" strokeOpacity=".35" /><circle cx="165" cy="100" r="52" strokeDasharray="4 7" /><path d="M165 62c4 20 28 28 28 52a28 28 0 0 1-56 0c0-14 8-22 14-28 0 10 5 15 10 15-6-14-3-26 4-39z" fill={P} stroke="none" />{dot(75, 85, 4, P)}{dot(258, 80, 4, P)}</>,
  typing: () => <>{range(18).map((i) => box(62 + (i % 6) * 34 + Math.floor(i / 6) * 8, 45 + Math.floor(i / 6) * 30, 27, 23, [2, 9, 13].includes(i) ? P : "none", i))}<path d="M70 155l18-14 14 18 20-26 16 30 20-20 18 12 22-22 16 16 34-8" stroke={L} /></>,
  mail: () => <>{box(80, 55, 140, 90)}<path d="M80 62l70 48 70-48" /><path d="M222 40l30 12v22c0 20-16 32-30 38-14-6-30-18-30-38V52z" fill="#6C43B8" stroke={P} /><path d="M222 62v18M222 92v2" stroke={P} strokeWidth="5" /></>,
  recognition: () => <>{[75, 160, 245].map((x, i) => <g key={x} stroke={i === 1 ? P : W} strokeOpacity={i === 1 ? 1 : 0.5}>{box(x - 34, 52, 68, 86)}<circle cx={x} cy="84" r="15" /><path d={`M${x - 22} 126c0-30 44-30 44 0`} /></g>)}<path d="M135 160l14 12 34-30" stroke={P} /></>,
  quiz: () => <>{box(80, 30, 160, 34)}{range(3).map((i) => <g key={i}>{box(80, 76 + i * 30, 160, 22, i === 1 ? "rgba(242,166,213,.55)" : "none")}{dot(94, 87 + i * 30, 4)}</g>)}<path d="M100 47h110M212 117l6 6 12-13" /></>,
  chain: () => <>{range(4).map((i) => <g key={i}>{box(45 + i * 65, 75, 44, 44, i === 3 ? "rgba(242,166,213,.5)" : "none")}{i < 3 && <path d={`M${89 + i * 65} 97h21`} stroke={L} />}</g>)}<path d="M252 97l8 8 14-16" /><circle cx="262" cy="45" r="14" stroke={P} /><path d="M255 56l-5 14 12-6 12 6-5-14" stroke={P} /></>,
  queue: () => <>{range(5).map((i) => <g key={i} stroke={i === 4 ? P : W} strokeOpacity={0.45 + i * 0.13}><circle cx={70 + i * 45} cy="85" r="11" /><path d={`M${52 + i * 45} 128c0-32 36-32 36 0`} /></g>)}{box(226, 30, 48, 24, P)}<path d="M50 145H270m-12-9l12 9-12 9" /></>,
  export: () => <><circle cx="90" cy="115" r="40" /><path d="M50 115h80M90 75c-22 20-22 60 0 80 22-20 22-60 0-80" strokeOpacity=".5" />{[[255, 45], [275, 105], [215, 150]].map(([x, y]) => <g key={x}><path d={`M112 92Q${(x + 112) / 2} ${y - 55} ${x} ${y}`} strokeDasharray="5 6" />{dot(x, y, 8, P)}</g>)}</>,
  warehouse: () => <><path d="M55 60L160 25L265 60V155H55Z" />{range(12).map((i) => box(78 + (i % 4) * 42, 72 + Math.floor(i / 4) * 27, 34, 22, [1, 6, 8].includes(i) ? P : [3, 4, 11].includes(i) ? L : "none", i))}</>,
  site: () => <><path d="M70 155V40H200M70 40L105 60H70M175 40V85M162 85h26v18h-26zM50 155H150" /><circle cx="230" cy="115" r="38" stroke={P} /><path d="M230 92v23l18 10" stroke={P} /></>,
  donate: () => <><path d="M160 110c-60-36-46-76-20-76 12 0 20 10 20 16 0-6 8-16 20-16 26 0 40 40-20 76z" fill={P} stroke="none" /><path d="M75 135c25-6 40 14 70 14h40M245 135c-25-6-40 6-60 6h-30" />{[[75, 60], [250, 70], [235, 35]].map(([x, y]) => dot(x, y, 4, B))}</>,
  shop: () => <><path d="M55 45h25l22 78h105l22-56H88" />{dot(115, 145, 9)}{dot(195, 145, 9)}{box(118, 40, 28, 28, P)}{box(155, 30, 28, 38, L)}{box(192, 46, 22, 22)}</>,
  gym: () => <><path d="M100 95H220" strokeWidth="8" />{box(72, 55, 18, 80, P)}{box(94, 67, 14, 56, L)}{box(230, 55, 18, 80, P)}{box(212, 67, 14, 56, L)}<path d="M120 150h20l10-14 14 24 10-10h30" /></>,
  game: () => <><path d="M110 55h100c40 0 55 90 28 95-18 3-30-30-42-30h-72c-12 0-24 33-42 30-27-5-12-95 28-95z" /><path d="M112 82v28M98 96h28" strokeWidth="6" />{dot(208, 84, 7, P)}{dot(225, 101, 7, L)}</>,
  food: () => <>{box(105, 20, 110, 150)}<circle cx="160" cy="75" r="30" stroke={P} /><circle cx="160" cy="75" r="16" />{box(122, 120, 76, 10, L)}{box(122, 140, 76, 18, P)}</>,
};

export default function ProjectArt({ project, className = "" }: { project: Project; className?: string }) {
  if (project.images[0]) return <img src={project.images[0]} alt="" className={`object-cover ${className}`} />;
  const tone = { ai: ["#6C43B8", "#3A1D66"], vision: ["#4B2A86", "#24113D"], security: ["#2E1750", "#6C43B8"], impact: ["#8A56C2", "#4B2A86"], apps: ["#A0519B", "#4B2A86"] }[project.categories[0]];
  return (
    <div className={className} style={{ background: `radial-gradient(circle at 80% 15%, ${tone[0]}, ${tone[1]} 75%)` }} aria-hidden="true">
      <svg viewBox="0 0 320 190" preserveAspectRatio="xMidYMid meet" className="h-full w-full transition-transform duration-500 group-hover:scale-105" fill="none" stroke={W} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {art[project.art]()}
      </svg>
    </div>
  );
}
