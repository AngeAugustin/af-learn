import type { ReactNode } from "react";
import type { DoodleName } from "@/lib/handwritten-notes";

/**
 * Petits dessins au stylo pour les notes manuscrites. Les couleurs passent par les variables
 * --nb-* (clair, sombre et export PDF). Chaque dessin est décoratif : le texte voisin porte le sens.
 */

const INK = "var(--nb-ink)";
const MUTED = "var(--nb-muted)";
const FONT = "'Kalam', 'Caveat Variable', cursive";

function Svg({ w, h, children, className }: { w: number; h: number; children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      aria-hidden
      className={className}
      style={{ maxWidth: "100%", height: "auto", overflow: "visible" }}
    >
      <g fill="none" stroke={INK} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
    </svg>
  );
}

function Label({ x, y, children, color = INK, size = 12, anchor = "middle" }: {
  x: number;
  y: number;
  children: ReactNode;
  color?: string;
  size?: number;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontFamily={FONT} fontSize={size} fill={color} stroke="none">
      {children}
    </text>
  );
}

function Arrow({ x, y, len = 22 }: { x: number; y: number; len?: number }) {
  return (
    <>
      <path d={`M${x} ${y} H${x + len}`} />
      <path d={`M${x + len - 6} ${y - 5} L${x + len} ${y} L${x + len - 6} ${y + 5}`} />
    </>
  );
}

const DOODLES: Record<DoodleName, () => ReactNode> = {
  laptop: () => (
    <Svg w={120} h={110}>
      <rect x={10} y={14} width={96} height={62} rx={5} />
      <path d="M4 86 L116 86 L108 76 L12 76 Z" />
      <path d="M40 36 L30 45 L40 54 M80 36 L90 45 L80 54 M66 32 L54 58" stroke="var(--nb-blue)" />
      <Label x={60} y={104} color={MUTED}>moi, AI Engineer</Label>
    </Svg>
  ),
  "loss-curve": () => (
    <Svg w={120} h={92}>
      <path d="M10 6 V78 H114" />
      <path d="M14 14 Q26 64 52 70 T112 74" stroke="var(--nb-violet)" />
      <Label x={80} y={40} color="var(--nb-violet)">loss ↓</Label>
      <Label x={92} y={92} color={MUTED} size={11}>epochs</Label>
    </Svg>
  ),
  transformer: () => (
    <Svg w={330} h={32}>
      <rect x={2} y={5} width={64} height={22} rx={4} />
      <Arrow x={70} y={16} />
      <rect x={98} y={3} width={122} height={26} rx={4} stroke="var(--nb-amber)" />
      <Arrow x={224} y={16} />
      <rect x={252} y={5} width={76} height={22} rx={4} />
      <Label x={34} y={21} size={13}>tokens</Label>
      <Label x={159} y={21} size={13} color="var(--nb-amber)">Transformer</Label>
      <Label x={290} y={21} size={13}>token suivant</Label>
    </Svg>
  ),
  "json-postit": () => (
    <div
      aria-hidden
      className="nb-postit"
      style={{ transform: "rotate(-2deg)" }}
    >
      {"{ \"categorie\": \"facture\","}
      <br />
      {"  \"urgence\": \"haute\" }"}
    </div>
  ),
  "rag-pipeline": () => (
    <Svg w={320} h={62}>
      <path d="M6 8 H34 L42 16 V46 H6 Z M34 8 V16 H42" />
      <Arrow x={50} y={27} />
      <rect x={80} y={10} width={24} height={10} rx={2} />
      <rect x={80} y={24} width={24} height={10} rx={2} />
      <rect x={80} y={38} width={24} height={10} rx={2} />
      <Arrow x={112} y={27} />
      <ellipse cx={166} cy={14} rx={22} ry={6} stroke="var(--nb-violet)" />
      <path d="M144 14 V40 Q166 50 188 40 V14" stroke="var(--nb-violet)" />
      <Arrow x={196} y={27} />
      <path d="M230 10 H310 Q318 10 318 18 V34 Q318 42 310 42 H252 L240 52 L242 42 H230 Q224 42 224 34 V18 Q224 10 230 10Z" />
      <Label x={24} y={60} size={11} color={MUTED}>docs</Label>
      <Label x={92} y={60} size={11} color={MUTED}>chunks</Label>
      <Label x={166} y={60} size={11} color="var(--nb-violet)">vecteurs</Label>
      <Label x={271} y={30} size={12}>réponse + sources</Label>
    </Svg>
  ),
  "agent-loop": () => (
    <Svg w={140} h={122}>
      <circle cx={70} cy={60} r={18} stroke="var(--nb-pink)" />
      <path d="M63 22 Q105 18 111 50 M106 45 L111 51 L115 44" />
      <path d="M109 74 Q103 104 71 102 M76 97 L70 102 L76 107" />
      <path d="M31 76 Q23 30 61 22 M55 18 L61 22 L55 27" />
      <Label x={70} y={64} color="var(--nb-pink)">agent</Label>
      <Label x={70} y={13}>penser</Label>
      <Label x={126} y={66}>agir</Label>
      <Label x={32} y={100}>observer</Label>
    </Svg>
  ),
  checklist: () => (
    <Svg w={92} h={92}>
      <rect x={10} y={8} width={72} height={80} rx={4} />
      <path d="M20 26 L25 31 L33 21 M20 48 L25 53 L33 43" stroke="var(--nb-green)" />
      <path d="M40 26 H72 M40 48 H72 M40 70 H72" />
      <path d="M21 64 L31 74 M31 64 L21 74" stroke="var(--nb-red)" />
    </Svg>
  ),
  shield: () => (
    <Svg w={90} h={90}>
      <path d="M45 6 L78 18 Q78 60 45 84 Q12 60 12 18 Z" stroke="var(--nb-red)" strokeWidth={1.8} />
      <path d="M30 44 L41 55 L60 34" stroke="var(--nb-green)" strokeWidth={2} />
    </Svg>
  ),
  "sql-table": () => (
    <Svg w={120} h={96}>
      <Label x={6} y={14} anchor="start" color="var(--nb-blue)">SELECT …</Label>
      <rect x={6} y={24} width={108} height={64} rx={3} />
      <path d="M6 40 H114 M6 56 H114 M6 72 H114 M42 24 V88 M78 24 V88" />
      <path d="M8 32 H40" stroke="var(--nb-blue)" strokeWidth={3} />
    </Svg>
  ),
  "bar-chart": () => (
    <Svg w={110} h={90}>
      <path d="M8 6 V80 H104" />
      <rect x={18} y={50} width={14} height={30} />
      <rect x={40} y={34} width={14} height={46} />
      <rect x={62} y={18} width={14} height={62} stroke="var(--nb-blue)" />
      <rect x={84} y={42} width={14} height={38} />
    </Svg>
  ),
  "trend-up": () => (
    <Svg w={110} h={90}>
      <path d="M8 6 V80 H104" />
      <path d="M14 70 L36 56 L52 62 L74 34 L96 16" stroke="var(--nb-green)" />
      <path d="M86 15 L96 16 L94 26" stroke="var(--nb-green)" />
    </Svg>
  ),
  funnel: () => (
    <Svg w={110} h={96}>
      <path d="M6 8 H104 L92 30 H18 Z" />
      <path d="M18 34 H92 L80 56 H30 Z" />
      <path d="M30 60 H80 L66 84 H44 Z" stroke="var(--nb-amber)" />
      <Label x={55} y={24} size={11}>visite</Label>
      <Label x={55} y={50} size={11}>essai</Label>
      <Label x={55} y={77} size={11} color="var(--nb-amber)">client</Label>
    </Svg>
  ),
  "star-schema": () => (
    <Svg w={130} h={100}>
      <rect x={45} y={36} width={40} height={28} rx={3} stroke="var(--nb-violet)" />
      <rect x={4} y={4} width={34} height={20} rx={3} />
      <rect x={92} y={4} width={34} height={20} rx={3} />
      <rect x={4} y={76} width={34} height={20} rx={3} />
      <rect x={92} y={76} width={34} height={20} rx={3} />
      <path d="M38 22 L47 36 M92 22 L83 36 M38 78 L47 64 M92 78 L83 64" />
      <Label x={65} y={54} size={11} color="var(--nb-violet)">faits</Label>
      <Label x={21} y={18} size={10} color={MUTED}>date</Label>
      <Label x={109} y={18} size={10} color={MUTED}>client</Label>
      <Label x={21} y={90} size={10} color={MUTED}>produit</Label>
      <Label x={109} y={90} size={10} color={MUTED}>magasin</Label>
    </Svg>
  ),
  dashboard: () => (
    <Svg w={130} h={92}>
      <rect x={4} y={4} width={122} height={84} rx={5} />
      <rect x={12} y={12} width={32} height={20} rx={2} />
      <rect x={50} y={12} width={32} height={20} rx={2} />
      <rect x={88} y={12} width={30} height={20} rx={2} />
      <path d="M14 78 V64 M24 78 V54 M34 78 V60 M44 78 V46 M54 78 V52" stroke="var(--nb-blue)" strokeWidth={4} />
      <circle cx={96} cy={60} r={16} />
      <path d="M96 44 A16 16 0 0 1 111 66 L96 60 Z" stroke="var(--nb-amber)" />
      <Label x={28} y={26} size={10}>CA</Label>
      <Label x={66} y={26} size={10}>marge</Label>
      <Label x={103} y={26} size={10} color="var(--nb-green)">+4 %</Label>
    </Svg>
  ),
  kanban: () => (
    <Svg w={140} h={96}>
      <path d="M4 18 H136 M48 6 V92 M92 6 V92" />
      <Label x={26} y={14} size={10} color={MUTED}>à faire</Label>
      <Label x={70} y={14} size={10} color={MUTED}>en cours</Label>
      <Label x={114} y={14} size={10} color={MUTED}>fait</Label>
      <rect x={10} y={26} width={32} height={16} rx={2} />
      <rect x={10} y={48} width={32} height={16} rx={2} />
      <rect x={54} y={26} width={32} height={16} rx={2} stroke="var(--nb-amber)" />
      <rect x={98} y={26} width={32} height={16} rx={2} stroke="var(--nb-green)" />
      <rect x={98} y={48} width={32} height={16} rx={2} stroke="var(--nb-green)" />
    </Svg>
  ),
  gantt: () => (
    <Svg w={140} h={86}>
      <path d="M4 6 V80 H136" />
      <rect x={10} y={12} width={40} height={10} rx={2} />
      <rect x={40} y={28} width={50} height={10} rx={2} />
      <rect x={60} y={44} width={34} height={10} rx={2} stroke="var(--nb-red)" />
      <rect x={94} y={60} width={30} height={10} rx={2} stroke="var(--nb-red)" />
      <path d="M128 52 L134 58 L128 64 L122 58 Z" stroke="var(--nb-amber)" />
    </Svg>
  ),
  padlock: () => (
    <Svg w={80} h={92}>
      <path d="M22 40 V26 Q22 6 40 6 Q58 6 58 26 V40" />
      <rect x={12} y={40} width={56} height={46} rx={6} stroke="var(--nb-red)" />
      <circle cx={40} cy={58} r={5} />
      <path d="M40 63 V74" />
    </Svg>
  ),
  cloud: () => (
    <Svg w={120} h={80}>
      <path d="M28 66 Q6 66 8 48 Q10 32 28 34 Q30 12 54 12 Q76 12 80 32 Q100 28 106 46 Q110 66 88 66 Z" stroke="var(--nb-blue)" />
      <path d="M58 58 V36 M50 44 L58 36 L66 44" />
    </Svg>
  ),
  containers: () => (
    <Svg w={120} h={84}>
      <rect x={10} y={40} width={30} height={22} rx={2} />
      <rect x={44} y={40} width={30} height={22} rx={2} stroke="var(--nb-blue)" />
      <rect x={78} y={40} width={30} height={22} rx={2} />
      <rect x={27} y={14} width={30} height={22} rx={2} stroke="var(--nb-blue)" />
      <rect x={61} y={14} width={30} height={22} rx={2} />
      <path d="M4 68 Q60 84 116 68" />
    </Svg>
  ),
  target: () => (
    <Svg w={96} h={96}>
      <circle cx={44} cy={52} r={38} />
      <circle cx={44} cy={52} r={24} />
      <circle cx={44} cy={52} r={10} stroke="var(--nb-red)" />
      <path d="M44 52 L88 8 M78 8 H88 V18" stroke="var(--nb-amber)" />
    </Svg>
  ),
  persona: () => (
    <Svg w={120} h={92}>
      <circle cx={36} cy={30} r={14} />
      <path d="M10 86 Q12 52 36 52 Q60 52 62 86" />
      <path d="M68 10 H112 Q116 10 116 14 V36 Q116 40 112 40 H84 L74 50 L76 40 H68 Q64 40 64 36 V14 Q64 10 68 10 Z" stroke="var(--nb-pink)" />
      <Label x={90} y={31} size={16} color="var(--nb-pink)">?</Label>
    </Svg>
  ),
  megaphone: () => (
    <Svg w={110} h={84}>
      <path d="M14 34 H30 L76 12 V72 L30 50 H14 Z" stroke="var(--nb-pink)" />
      <path d="M22 50 L28 74 H40 L36 52" />
      <path d="M86 30 Q94 42 86 54 M94 22 Q108 42 94 62" />
    </Svg>
  ),
  terminal: () => (
    <Svg w={130} h={84}>
      <rect x={4} y={4} width={122} height={76} rx={6} />
      <path d="M4 18 H126" />
      <circle cx={14} cy={11} r={2} />
      <circle cx={22} cy={11} r={2} />
      <circle cx={30} cy={11} r={2} />
      <path d="M14 34 L22 40 L14 46" stroke="var(--nb-green)" />
      <path d="M28 46 H40" stroke="var(--nb-green)" />
      <path d="M14 60 H70 M14 70 H52" stroke={MUTED} />
    </Svg>
  ),
  browser: () => (
    <Svg w={130} h={88}>
      <rect x={4} y={4} width={122} height={80} rx={6} />
      <path d="M4 20 H126" />
      <rect x={30} y={8} width={84} height={8} rx={4} />
      <rect x={12} y={28} width={50} height={8} rx={2} stroke="var(--nb-blue)" />
      <path d="M12 46 H116 M12 56 H100 M12 66 H108" stroke={MUTED} />
    </Svg>
  ),
  "bell-curve": () => (
    <Svg w={120} h={84}>
      <path d="M4 72 H116" />
      <path d="M8 70 Q40 70 50 30 Q60 4 70 30 Q80 70 112 70" stroke="var(--nb-violet)" />
      <path d="M60 14 V72" strokeDasharray="3 4" />
      <Label x={60} y={84} size={11} color={MUTED}>μ</Label>
    </Svg>
  ),
  scatter: () => (
    <Svg w={110} h={90}>
      <path d="M8 6 V80 H104" />
      {[[20, 66], [28, 58], [36, 62], [44, 48], [52, 52], [60, 40], [68, 44], [76, 30], [86, 28], [94, 18]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={2.2} />
      ))}
      <path d="M14 70 L100 16" stroke="var(--nb-red)" />
    </Svg>
  ),
  network: () => (
    <Svg w={120} h={90}>
      <circle cx={60} cy={44} r={12} stroke="var(--nb-blue)" />
      <circle cx={16} cy={16} r={8} />
      <circle cx={104} cy={16} r={8} />
      <circle cx={16} cy={76} r={8} />
      <circle cx={104} cy={76} r={8} />
      <path d="M22 22 L50 37 M98 22 L70 37 M22 70 L50 51 M98 70 L70 51" />
    </Svg>
  ),
  workshop: () => (
    <Svg w={120} h={84}>
      <path d="M8 8 H60 Q64 8 64 12 V34 Q64 38 60 38 H26 L16 48 L18 38 H8 Q4 38 4 34 V12 Q4 8 8 8 Z" />
      <path d="M60 40 H112 Q116 40 116 44 V66 Q116 70 112 70 H104 L106 80 L94 70 H60 Q56 70 56 66 V44 Q56 40 60 40 Z" stroke="var(--nb-amber)" />
      <path d="M14 20 H52 M14 28 H40 M66 52 H104 M66 60 H90" stroke={MUTED} />
    </Svg>
  ),
  document: () => (
    <Svg w={90} h={96}>
      <path d="M10 6 H58 L76 24 V90 H10 Z M58 6 V24 H76" />
      <path d="M20 38 H64 M20 50 H64 M20 62 H50" stroke={MUTED} />
      <path d="M22 76 L28 82 L40 70" stroke="var(--nb-green)" strokeWidth={2} />
    </Svg>
  ),
  clusters: () => (
    <Svg w={120} h={90}>
      <circle cx={30} cy={30} r={20} strokeDasharray="4 4" stroke="var(--nb-violet)" />
      <circle cx={88} cy={34} r={20} strokeDasharray="4 4" stroke="var(--nb-amber)" />
      <circle cx={56} cy={70} r={16} strokeDasharray="4 4" stroke="var(--nb-green)" />
      {[[24, 24], [34, 30], [28, 38], [82, 30], [92, 38], [88, 26], [52, 68], [60, 74], [58, 64]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={2.2} />
      ))}
    </Svg>
  ),
};

/** Petit schéma en étapes, au stylo : des boîtes reliées par des flèches, qui passent à la ligne sur mobile. */
export function NotesFlow({ steps }: { steps: string[] }) {
  return (
    <div aria-hidden className="nb-flow">
      {steps.map((step, i) => (
        <span key={`${step}-${i}`} className="nb-flow-step">
          {i > 0 && <span className="nb-flow-arrow">→</span>}
          <span className={i === steps.length - 1 ? "nb-flow-box nb-flow-last" : "nb-flow-box"}>{step}</span>
        </span>
      ))}
    </div>
  );
}

export function NotesDoodle({ name }: { name: DoodleName }) {
  return <>{DOODLES[name]()}</>;
}
