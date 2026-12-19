import React from "react";

/**
 * Monochrome theme-adaptive inline SVG architecture diagrams.
 * Colors reference CSS custom properties defined in src/index.css.
 */

const BOX_FILL = "var(--bg-surface)";
const SUBTLE_FILL = "var(--bg-subtle)";
const STROKE = "var(--border-strong)";
const HAIRLINE = "var(--border-hairline)";
const INK = "var(--ink-primary)";
const MUTED = "var(--ink-secondary)";

function DiagramDefs({ prefix }) {
  return (
    <defs>
      <marker
        id={`${prefix}-arrow`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 1 2 L 8.5 5 L 1 8 z" fill={MUTED} />
      </marker>
    </defs>
  );
}

function NodeBox({ x, y, w, h, title, subtitle, dashed = false, subtle = false }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="6"
        fill={subtle ? SUBTLE_FILL : BOX_FILL}
        stroke={STROKE}
        strokeWidth="1.2"
        strokeDasharray={dashed ? "4 3" : undefined}
      />
      <text
        x={x + w / 2}
        y={subtitle ? y + h / 2 - 5 : y + h / 2 + 4}
        textAnchor="middle"
        fill={INK}
        fontSize="11.5"
        fontWeight="600"
        fontFamily="Geist Mono, ui-monospace, monospace"
      >
        {title}
      </text>
      {subtitle ? (
        <text
          x={x + w / 2}
          y={y + h / 2 + 12}
          textAnchor="middle"
          fill={MUTED}
          fontSize="9.8"
          fontFamily="Geist Mono, ui-monospace, monospace"
        >
          {subtitle}
        </text>
      ) : null}
    </g>
  );
}

function ArrowLine({ x1, y1, x2, y2, prefix, dashed = false, label, labelX, labelY }) {
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={MUTED}
        strokeWidth="1.2"
        strokeDasharray={dashed ? "4 3" : undefined}
        markerEnd={`url(#${prefix}-arrow)`}
      />
      {label ? (
        <text
          x={labelX ?? (x1 + x2) / 2}
          y={labelY ?? (y1 + y2) / 2 - 6}
          textAnchor="middle"
          fill={MUTED}
          fontSize="9.2"
          fontFamily="Geist Mono, ui-monospace, monospace"
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

function SledgeDiagram() {
  const p = "sledge";
  return (
    <svg
      viewBox="0 0 760 270"
      className="w-full h-auto block"
      role="img"
      aria-label="Sledge architecture: Client to API Gateway and Lambda in ap-south-1 connecting to DynamoDB, KMS and SSM SecureString, and local parity test harness"
    >
      <DiagramDefs prefix={p} />

      {/* AWS ap-south-1 boundary */}
      <rect
        x="220"
        y="16"
        width="524"
        height="156"
        rx="8"
        fill="none"
        stroke={HAIRLINE}
        strokeWidth="1.2"
        strokeDasharray="5 4"
      />
      <text
        x="234"
        y="34"
        fill={MUTED}
        fontSize="9.5"
        fontFamily="Geist Mono, ui-monospace, monospace"
      >
        AWS SAM BOUNDARY · ap-south-1 (SEPARATE IAM ROLES)
      </text>

      <NodeBox
        x={16}
        y={64}
        w={150}
        h={64}
        title="Client UI"
        subtitle="React · Host / Guest"
      />
      <ArrowLine x1={166} y1={96} x2={236} y2={96} prefix={p} label="HTTPS / JWT" labelY={86} />

      <NodeBox
        x={240}
        y={58}
        w={196}
        h={76}
        title="API Gateway + Lambda"
        subtitle="TypeScript · Repair Solver"
      />

      <ArrowLine x1={436} y1={80} x2={514} y2={68} prefix={p} label="PK/SK + DueIndex" labelX={476} labelY={62} />
      <NodeBox
        x={518}
        y={44}
        w={210}
        h={50}
        title="DynamoDB Single-Table"
        subtitle="ConditionalCheck Fence"
      />

      <ArrowLine x1={436} y1={114} x2={514} y2={132} prefix={p} label="kms:ViaService" labelX={476} labelY={138} />
      <NodeBox
        x={518}
        y={108}
        w={210}
        h={50}
        title="KMS + SSM SecureString"
        subtitle="Scoped Invite MAC Decrypt"
      />

      {/* Local parity + verification row */}
      <NodeBox
        x={240}
        y={194}
        w={488}
        h={60}
        title="Local Parity & Verification Harness"
        subtitle="DynamoDB Local · SAM Local · Playwright Multi-Role · axe-core + Overflow"
        dashed
        subtle
      />
      <ArrowLine x1={338} y1={134} x2={338} y2={190} prefix={p} dashed label="parity" labelX={362} labelY={166} />
      <ArrowLine x1={623} y1={158} x2={623} y2={190} prefix={p} dashed label="rehearsal" labelX={656} labelY={178} />
    </svg>
  );
}

function JobAgentDiagram() {
  const p = "job-agent";
  return (
    <svg
      viewBox="0 0 760 250"
      className="w-full h-auto block"
      role="img"
      aria-label="Job Agent architecture: Two-phase scheduler to TLS pacing and health filter, SQLite store, multi-LLM router, and local FastAPI dashboard"
    >
      <DiagramDefs prefix={p} />

      <NodeBox
        x={16}
        y={40}
        w={206}
        h={74}
        title="Two-Phase Scheduler"
        subtitle="Consider · Getro · YC · Workday"
      />
      <ArrowLine x1={222} y1={77} x2={266} y2={77} prefix={p} label="asyncio" labelY={68} />

      <NodeBox
        x={270}
        y={40}
        w={222}
        h={74}
        title="TLS & Health Filter"
        subtitle="curl_cffi · 429 Circuit · 404 Gate"
      />
      <ArrowLine x1={492} y1={77} x2={536} y2={77} prefix={p} label="2-speed" labelY={68} />

      <NodeBox
        x={540}
        y={40}
        w={204}
        h={74}
        title="SQLite Store"
        subtitle="Canonical Jobs + Board State"
      />

      {/* Bottom pipeline */}
      <ArrowLine x1={642} y1={114} x2={642} y2={156} prefix={p} label="profile_facts" labelX={690} labelY={140} />

      <NodeBox
        x={448}
        y={160}
        w={296}
        h={68}
        title="Multi-LLM Router"
        subtitle="Gemini -> Groq (Cooldown) -> Ollama"
      />

      <ArrowLine x1={448} y1={194} x2={346} y2={194} prefix={p} label="fact-locked" labelY={184} />

      <NodeBox
        x={16}
        y={160}
        w={326}
        h={68}
        title="Local FastAPI Dashboard & Copilot"
        subtitle="Human-in-the-Loop Review · SSE Traces"
        subtle
      />

      <ArrowLine x1={120} y1={160} x2={120} y2={118} prefix={p} dashed label="re-hydrate" labelX={158} labelY={142} />
    </svg>
  );
}

function ResumeStudioDiagram() {
  const p = "resume-studio";
  return (
    <svg
      viewBox="0 0 760 220"
      className="w-full h-auto block"
      role="img"
      aria-label="Resume Studio architecture: Master project bank and target JD feed fact-locked selector, deterministic PDF renderer, and PyMuPDF audit"
    >
      <DiagramDefs prefix={p} />

      <NodeBox
        x={16}
        y={26}
        w={170}
        h={58}
        title="Master Bank"
        subtitle="profile_facts.json"
      />
      <NodeBox
        x={16}
        y={124}
        w={170}
        h={58}
        title="Target JD"
        subtitle="Extracted Rubric"
      />

      <ArrowLine x1={186} y1={55} x2={238} y2={88} prefix={p} />
      <ArrowLine x1={186} y1={153} x2={238} y2={118} prefix={p} />

      <NodeBox
        x={242}
        y={64}
        w={170}
        h={80}
        title="Fact-Locked Selector"
        subtitle="Refuse Unverified Skills"
      />

      <ArrowLine x1={412} y1={104} x2={450} y2={104} prefix={p} />

      <NodeBox
        x={454}
        y={64}
        w={136}
        h={80}
        title="PDF Renderer"
        subtitle="1-Page · 1-Col A4"
      />

      <ArrowLine x1={590} y1={104} x2={624} y2={104} prefix={p} />

      <NodeBox
        x={628}
        y={64}
        w={116}
        h={80}
        title="PyMuPDF Audit"
        subtitle="Text Layer Gate"
        subtle
      />

      <path
        d="M 686 144 L 686 188 L 327 188 L 327 148"
        fill="none"
        stroke={MUTED}
        strokeWidth="1.2"
        strokeDasharray="4 3"
        markerEnd={`url(#${p}-arrow)`}
      />
      <text
        x="506"
        y="204"
        textAnchor="middle"
        fill={MUTED}
        fontSize="9.5"
        fontFamily="Geist Mono, ui-monospace, monospace"
      >
        verify reading order, section headers & page count = 1
      </text>
    </svg>
  );
}

function SmartCropDiagram() {
  const p = "crop";
  return (
    <svg
      viewBox="0 0 760 270"
      className="w-full h-auto block"
      role="img"
      aria-label="Smart Crop Protection System architecture: 20W solar and 5000 mAh Li-ion power path and PIR/USB camera inputs into BeagleBoard-AI driving stepper, DAC audio, and optical strobe"
    >
      <DiagramDefs prefix={p} />

      {/* Power path */}
      <NodeBox
        x={16}
        y={22}
        w={222}
        h={56}
        title="20W Solar + 5000 mAh Li-ion"
        subtitle="Off-Grid Power Path"
        subtle
      />
      <ArrowLine x1={238} y1={50} x2={292} y2={98} prefix={p} dashed label="power" labelX={276} labelY={62} />

      {/* Sensor inputs */}
      <NodeBox
        x={16}
        y={104}
        w={222}
        h={62}
        title="Top-Mounted PIR Sensors"
        subtitle="Event-Driven Wake Trigger"
      />
      <ArrowLine x1={238} y1={135} x2={288} y2={135} prefix={p} label="IRQ" labelY={125} />

      <NodeBox
        x={16}
        y={186}
        w={222}
        h={58}
        title="USB Camera"
        subtitle="Gated Visual Verification"
      />
      <ArrowLine x1={238} y1={215} x2={292} y2={170} prefix={p} label="USB" labelX={274} labelY={204} />

      {/* Compute core */}
      <NodeBox
        x={292}
        y={92}
        w={178}
        h={88}
        title="BeagleBoard-AI"
        subtitle="Trigger & Duty Control"
      />

      {/* Actuators */}
      <ArrowLine x1={470} y1={110} x2={528} y2={56} prefix={p} label="step/dir" labelX={494} labelY={70} />
      <NodeBox
        x={532}
        y={22}
        w={212}
        h={64}
        title="NEMA 17 Stepper + Driver"
        subtitle="Reflect-a-Bird Deterrent"
      />

      <ArrowLine x1={470} y1={136} x2={528} y2={136} prefix={p} label="audio" labelY={126} />
      <NodeBox
        x={532}
        y={104}
        w={212}
        h={64}
        title="USB-to-DAC Audio Amp"
        subtitle="Waterproof Speaker"
      />

      <ArrowLine x1={470} y1={162} x2={528} y2={212} prefix={p} dashed label="optional" labelX={494} labelY={202} />
      <NodeBox
        x={532}
        y={184}
        w={212}
        h={60}
        title="Optional Light Strobe"
        subtitle="Multi-Modal Deterrence"
        dashed
      />
    </svg>
  );
}

const DIAGRAMS = {
  sledge: SledgeDiagram,
  "job-agent": JobAgentDiagram,
  "resume-studio": ResumeStudioDiagram,
  "smart-crop-protection": SmartCropDiagram,
};

export default function ArchitectureDiagram({ id }) {
  const Component = DIAGRAMS[id];
  if (!Component) return null;

  return (
    <div
      tabIndex={0}
      role="region"
      aria-label="Architecture diagram"
      className="surface-panel rounded-lg p-3 sm:p-5 overflow-x-auto"
    >
      <div className="min-w-[540px]">
        <Component />
      </div>
    </div>
  );
}
