export function ArchitectureDiagram({ className }: { className?: string }) {
  const nodeFill = "#182128";
  const stroke = "#344149";
  const text = "#E8EEF0";
  const muted = "#A7B3B8";

  return (
    <svg
      viewBox="0 0 480 260"
      role="img"
      aria-labelledby="arch-title arch-desc"
      className={className}
    >
      <title id="arch-title">Illustrative agent permission architecture</title>
      <desc id="arch-desc">
        An agent role passes through a tool policy and a human approval gate
        before an action is allowed. Denied requests are written to an audit
        log.
      </desc>

      <defs>
        <marker
          id="arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill={muted} />
        </marker>
      </defs>

      {/* Connectors */}
      <g
        stroke={muted}
        strokeWidth="1.5"
        fill="none"
        markerEnd="url(#arrow)"
      >
        <path d="M112 56 H132" />
        <path d="M232 56 H252" />
        <path d="M352 56 H372" />
      </g>

      <g stroke="#20C997" strokeWidth="1.2" strokeDasharray="4 4" fill="none" markerEnd="url(#arrow)" opacity="0.8">
        <path d="M182 84 V132 H232" />
        <path d="M302 84 V108 H322 V132" />
      </g>

      {/* Nodes */}
      <Node x={12} y={28} w={100} h={56} label="Agent role" stroke={stroke} fill={nodeFill} text={text} />
      <Node x={132} y={28} w={100} h={56} label="Tool policy" stroke={stroke} fill={nodeFill} text={text} />
      <Node x={252} y={28} w={100} h={56} label="Approval gate" stroke="#20C997" fill={nodeFill} text={text} accent />
      <Node x={372} y={28} w={96} h={56} label="Action" stroke={stroke} fill={nodeFill} text={text} />
      <Node x={232} y={132} w={180} h={56} label="Audit log" stroke={stroke} fill={nodeFill} text={text} />

      {/* Emerald status dot */}
      <circle cx="296" cy="82" r="3" fill="#20C997" />

      <text x="12" y="200" fill="#A7B3B8" fontSize="10" fontFamily="monospace">
        denied or paused requests are logged
      </text>
    </svg>
  );
}

function Node({
  x,
  y,
  w,
  h,
  label,
  stroke,
  fill,
  text,
  accent = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  stroke: string;
  fill: string;
  text: string;
  accent?: boolean;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={fill} stroke={stroke} />
      <text
        x={x + w / 2}
        y={y + h / 2 + 4}
        textAnchor="middle"
        fill={text}
        fontSize="12"
        fontFamily="monospace"
      >
        {label}
      </text>
      {accent ? (
        <rect x={x + w - 10} y={y + 6} width="4" height="4" fill="#20C997" />
      ) : null}
    </g>
  );
}
