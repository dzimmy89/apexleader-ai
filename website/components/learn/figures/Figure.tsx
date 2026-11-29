/**
 * Draws a lesson figure from its YAML (lib/learn/figures.ts).
 * Server-only HTML and SVG. Layout is phone-first; wider layouts switch on
 * with container queries in app/learn-figures.css, so the same figure reads
 * at 360 px and at full width. Status always comes with a word.
 */
import { icons, type LucideIcon } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import { formatValue, niceTicks, type ChartSpec, type Figure as FigureData, type Tone } from "@/lib/learn/figures";

/** Kebab-case Lucide name (as on lucide.dev) to its component. */
export function lucide(name?: string): LucideIcon | null {
  if (!name) return null;
  const pascal = name
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((p) => p[0]!.toUpperCase() + p.slice(1))
    .join("");
  return (icons as Record<string, LucideIcon>)[pascal] ?? null;
}

function Icon({ name, className }: { name?: string; className?: string }) {
  const C = lucide(name);
  return C ? <C aria-hidden="true" className={className ?? "fg-ic"} strokeWidth={2} /> : null;
}

/** Inline `code` and **bold** in figure text; everything else is plain. */
function T({ children }: { children?: string }): ReactNode {
  if (!children) return null;
  const parts = children.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith("`") && p.endsWith("`") ? (
      <code key={i}>{p.slice(1, -1)}</code>
    ) : p.startsWith("**") && p.endsWith("**") ? (
      <b key={i}>{p.slice(2, -2)}</b>
    ) : (
      <Fragment key={i}>{p}</Fragment>
    ),
  );
}

const toneVar = (t?: Tone) => (t ? `var(--fg-${t})` : undefined);

export function Figure({ figure: f }: { figure: FigureData }) {
  const titleId = `fig-${f.id}-t`;
  return (
    <figure
      className={`fg not-prose${f.track ? ` fg-${f.track}` : ""}`}
      aria-labelledby={titleId}
      data-figure={f.id}
      data-kind={f.kind}
    >
      <div className="fg-in">
        {f.eyebrow ? <div className="fg-sys fg-track-text">{f.eyebrow}</div> : null}
        <div className="fg-title" id={titleId}>
          {f.title}
        </div>
        {f.kind === "chart" ? <p className="sr-only">{f.alt}</p> : null}
        <Body f={f} />
        {f.takeaway || f.action ? (
          <div className="fg-pair">
            {f.takeaway ? (
              <div className="fg-card">
                <div className="fg-sys">What it shows</div>
                <div className="fg-pair-text">
                  <T>{f.takeaway}</T>
                </div>
              </div>
            ) : null}
            {f.action ? (
              <div className="fg-paper">
                <div className="fg-sys">What you do</div>
                <div className="fg-pair-text fg-strong">
                  <T>{f.action}</T>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
        {f.source || f.note || f.asof ? (
          <figcaption className="fg-foot">
            <span className="fg-src">
              {f.source}
              {f.asof ? `${f.source ? " · " : ""}As of ${f.asof}` : ""}
            </span>
            {f.note ? <span>{f.note}</span> : null}
          </figcaption>
        ) : null}
      </div>
    </figure>
  );
}

function Body({ f }: { f: FigureData }) {
  switch (f.kind) {
    case "lessonmap":
      return <LessonMap f={f} />;
    case "flow":
      return <Flow f={f} />;
    case "loop":
      return <Loop f={f} />;
    case "timeline":
      return <Timeline f={f} />;
    case "chart":
      return <Chart spec={f.chart!} track={f.track} />;
    case "bars":
      return <Bars f={f} />;
    case "picker":
      return <Picker f={f} />;
    case "table":
      return <Table f={f} />;
    case "annotated":
      return <Annotated f={f} />;
    case "checklist":
      return <Checklist f={f} />;
    case "org":
      return <Org f={f} />;
    case "compare":
      return <Compare f={f} />;
    case "funnel":
      return <Funnel f={f} />;
    case "cards":
      return <Cards f={f} />;
    case "stats":
      return <Stats f={f} />;
  }
}

function LessonMap({ f }: { f: FigureData }) {
  return (
    <div className="fg-lm">
      <div className="fg-card fg-lm-start">
        <div className="fg-sys">{f.start?.label || "Where you start"}</div>
        <b className="fg-h">{f.start?.title}</b>
        {f.start?.text ? (
          <span className="fg-mu">
            <T>{f.start.text}</T>
          </span>
        ) : null}
      </div>
      <ol className="fg-lm-steps">
        {f.steps!.map((s, i) => (
          <li key={i}>
            <span className="fg-dot">{i + 1}</span>
            <div>
              <b className="fg-h">
                <T>{s.title}</T>
              </b>
              {s.text ? (
                <span className="fg-mu">
                  <T>{s.text}</T>
                </span>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
      <div className="fg-paper fg-lm-end">
        <div className="fg-sys">{f.end?.label || "What you'll have"}</div>
        {f.end?.big ? <div className="fg-big">{f.end.big}</div> : null}
        {f.end?.text ? (
          <span>
            <T>{f.end.text}</T>
          </span>
        ) : null}
      </div>
    </div>
  );
}

function StepCard({ s, i, numbered }: { s: NonNullable<FigureData["steps"]>[number]; i: number; numbered: boolean }) {
  return (
    <li className={`fg-step${s.who === "you" ? " is-you" : ""}`}>
      <div className="fg-step-rail">
        {s.time ? (
          <span className="fg-time">{s.time}</span>
        ) : numbered ? (
          <span className="fg-dot">{i + 1}</span>
        ) : (
          <span className="fg-dot">
            <Icon name={s.icon || "circle"} className="fg-ic-sm" />
          </span>
        )}
      </div>
      <div className="fg-card fg-step-card">
        <div className="fg-step-head">
          {s.icon && (numbered || s.time) ? <Icon name={s.icon} /> : null}
          <b className="fg-h">
            <T>{s.title}</T>
          </b>
        </div>
        {s.text ? (
          <span className="fg-mu">
            <T>{s.text}</T>
          </span>
        ) : null}
        {s.who === "you" ? <span className="fg-pill fg-signal">You decide</span> : s.who === "agent" ? <span className="fg-pill fg-track-text">Agent</span> : null}
      </div>
    </li>
  );
}

function Flow({ f }: { f: FigureData }) {
  const n = f.steps!.length;
  return (
    <ol className="fg-flow" style={{ ["--n" as string]: n }}>
      {f.steps!.map((s, i) => (
        <StepCard key={i} s={s} i={i} numbered />
      ))}
    </ol>
  );
}

function Loop({ f }: { f: FigureData }) {
  return (
    <div className="fg-loop">
      <ol className="fg-flow fg-loop-steps" style={{ ["--n" as string]: f.steps!.length }}>
        {f.steps!.map((s, i) => (
          <StepCard key={i} s={s} i={i} numbered />
        ))}
      </ol>
      <div className="fg-loop-back" aria-hidden="true">
        <Icon name="repeat" className="fg-ic-sm" />
        <span>{f.center?.title || "Then repeat"}</span>
      </div>
      {f.center?.text ? (
        <div className="fg-mu fg-center">
          <T>{f.center.text}</T>
        </div>
      ) : null}
    </div>
  );
}

function Timeline({ f }: { f: FigureData }) {
  return (
    <ol className="fg-tl">
      {f.items!.map((it, i) => (
        <li key={i} className={it.you || it.key ? "is-you" : undefined}>
          <span className="fg-tl-when">{it.when}</span>
          <span className="fg-tl-dot" aria-hidden="true" />
          <div className="fg-card">
            <b className="fg-h">
              <T>{it.title}</T>
            </b>
            {it.text ? (
              <span className="fg-mu">
                <T>{it.text}</T>
              </span>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ---------- charts ---------- */

function seriesColor(tone: Tone | undefined, i: number, track?: string) {
  if (tone) return toneVar(tone)!;
  if (i === 0) return track ? `var(--fg-${track})` : "var(--fg-signal)";
  return i === 1 ? "var(--fg-signal)" : "var(--fg-muted)";
}

function ChartSvg({ spec, track, w, h, compact }: { spec: ChartSpec; track?: string; w: number; h: number; compact: boolean }) {
  const all = spec.series.flatMap((s) => s.values).concat(spec.threshold ? [spec.threshold.value] : []);
  const ticks = spec.ticks ?? niceTicks(spec.min ?? Math.min(0, ...all), spec.max ?? Math.max(...all), compact ? 3 : 4);
  const lo = spec.min ?? Math.min(ticks[0]!, ...all);
  const hi = spec.max ?? Math.max(ticks[ticks.length - 1]!, ...all);
  const fs = compact ? 14 : 13;
  const left = compact ? 46 : 58;
  const right = compact ? 12 : 20;
  const top = 18;
  const bottom = compact ? 30 : 30;
  const plotW = w - left - right;
  const plotH = h - top - bottom;
  const n = spec.x.length;
  const isBar = spec.type === "bar";
  const xAt = (i: number) => (isBar ? left + (plotW / n) * (i + 0.5) : left + (n === 1 ? plotW / 2 : (plotW * i) / (n - 1)));
  const yAt = (v: number) => top + plotH - ((v - lo) / (hi - lo || 1)) * plotH;
  const fmt = (v: number) => formatValue(v, { ...spec, decimals: undefined });
  const showX = (i: number) => !compact || n <= 6 || i === 0 || i === n - 1 || i === Math.floor((n - 1) / 2);
  const barW = (plotW / n) * (spec.series.length > 1 ? 0.8 / spec.series.length : 0.6);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={`fg-svg ${compact ? "fg-narrow" : "fg-wide"}`} role="img" aria-hidden="true">
      <g fontFamily="var(--fg-font-body)" fontSize={fs} fill="var(--fg-muted)">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={left} x2={w - right} y1={yAt(t)} y2={yAt(t)} stroke="var(--fg-line)" />
            <text x={left - 8} y={yAt(t) + fs * 0.35} textAnchor="end">
              {fmt(t)}
            </text>
          </g>
        ))}
        {spec.x.map((x, i) =>
          showX(i) ? (
            <text key={i} x={xAt(i)} y={h - 8} textAnchor={compact && i === 0 && !isBar ? "start" : compact && i === n - 1 && !isBar ? "end" : "middle"}>
              {x}
            </text>
          ) : null,
        )}
      </g>
      {spec.threshold ? (
        <line x1={left} x2={w - right} y1={yAt(spec.threshold.value)} y2={yAt(spec.threshold.value)} stroke="var(--fg-muted)" strokeWidth={2} strokeDasharray="6 5" />
      ) : null}
      {spec.series.map((s, si) => {
        const color = seriesColor(s.tone, si, track);
        if (isBar)
          return (
            <g key={si}>
              {s.values.map((v, i) => {
                const x = xAt(i) - (barW * spec.series.length) / 2 + barW * si;
                const y0 = yAt(Math.max(lo, 0));
                return <rect key={i} x={x} width={Math.max(2, barW - 3)} y={Math.min(yAt(v), y0)} height={Math.abs(y0 - yAt(v))} rx={3} fill={color} />;
              })}
            </g>
          );
        return (
          <polyline
            key={si}
            fill="none"
            stroke={color}
            strokeWidth={3}
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray={s.dashed ? "7 6" : undefined}
            points={s.values.map((v, i) => `${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`).join(" ")}
          />
        );
      })}
      {(spec.marks || []).map((m, i) => {
        const s = spec.series[m.series ?? 0];
        if (!s) return null;
        const v = s.values[m.x]!;
        const x = xAt(m.x);
        const y = yAt(v);
        const color = seriesColor(s.tone, m.series ?? 0, track);
        const anchor = m.x > (n - 1) * 0.6 ? "end" : m.x < (n - 1) * 0.25 ? "start" : "middle";
        const below = y < top + plotH * 0.35;
        const ly = below ? y + 24 : y - 14;
        if (compact && i > 0) return <circle key={i} cx={x} cy={y} r={5} fill={color} stroke="var(--fg-ink)" strokeWidth={2} />;
        return (
          <g key={i} fontFamily="var(--fg-font-body)">
            <circle cx={x} cy={y} r={6} fill={color} stroke="var(--fg-ink)" strokeWidth={2} />
            <text x={anchor === "start" ? x - 6 : anchor === "end" ? x + 6 : x} y={ly} textAnchor={anchor} fontSize={compact ? 14 : 13.5} fontWeight={600} fill={color} paintOrder="stroke" stroke="var(--fg-ink)" strokeWidth={4}>
              {m.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Chart({ spec, track }: { spec: ChartSpec; track?: string }) {
  return (
    <div className="fg-chart">
      <div className="fg-legend">
        {spec.series.map((s, i) => (
          <span key={i}>
            <i style={{ background: seriesColor(s.tone, i, track) }} />
            {s.name}
          </span>
        ))}
        {spec.threshold ? (
          <span>
            <i className="fg-legend-dash" />
            {spec.threshold.label}
          </span>
        ) : null}
      </div>
      <ChartSvg spec={spec} track={track} w={760} h={300} compact={false} />
      <ChartSvg spec={spec} track={track} w={360} h={260} compact />
      {(spec.marks || []).length > 1 ? (
        <ul className="fg-marks">
          {spec.marks!.map((m, i) => (
            <li key={i}>
              <b>{spec.x[m.x]}:</b> {m.label}
              {m.note ? `. ${m.note}` : ""}
            </li>
          ))}
        </ul>
      ) : null}
      <details className="fg-numbers">
        <summary>Show the numbers</summary>
        <div className="fg-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col" />
                {spec.x.map((x, i) => (
                  <th key={i} scope="col">
                    {x}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {spec.series.map((s, i) => (
                <tr key={i}>
                  <th scope="row">{s.name}</th>
                  {s.values.map((v, j) => (
                    <td key={j}>{formatValue(v, spec)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}

function Bars({ f }: { f: FigureData }) {
  const items = f.items!;
  const max = Math.max(...items.map((i) => Number(i.value)));
  return (
    <ul className="fg-bars">
      {items.map((it, i) => (
        <li key={i} className={it.key ? "is-key" : undefined}>
          <div className="fg-bars-head">
            <span className="fg-h">
              <T>{it.label}</T>
            </span>
            <span className="fg-bars-val">{it.display ?? `${it.value}${f.unit ? ` ${unitFor(it.value, f.unit)}` : ""}`}</span>
          </div>
          <div className="fg-bars-track">
            <span style={{ width: `${Math.max(2, (Number(it.value) / max) * 100)}%`, background: toneVar(it.tone) }} />
          </div>
          {it.note ? (
            <span className="fg-mu">
              <T>{it.note}</T>
            </span>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

function Picker({ f }: { f: FigureData }) {
  return (
    <div className="fg-picker">
      {f.question ? (
        <div className="fg-q">
          <Icon name="split" />
          <span>
            <T>{f.question}</T>
          </span>
        </div>
      ) : null}
      <ul className="fg-grid" style={{ ["--n" as string]: f.options!.length }}>
        {f.options!.map((o, i) => (
          <li key={i} className={o.pick ? "fg-paper fg-opt" : "fg-card fg-opt"}>
            <div className="fg-opt-head">
              <b className="fg-h">{o.name}</b>
              {o.pick ? <span className="fg-pill fg-pick">{"Rolling Ledger's pick"}</span> : o.tag ? <span className="fg-pill fg-mu">{o.tag}</span> : null}
            </div>
            {o.when ? (
              <span className="fg-when">
                <span className="fg-sys">Best when</span> <T>{o.when}</T>
              </span>
            ) : null}
            {o.text ? (
              <span className={o.pick ? undefined : "fg-mu"}>
                <T>{o.text}</T>
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Cell({ v }: { v: string }) {
  const m = v.match(/^(yes|no|ok|fail|pass|maybe)(?:[:,]\s*(.*))?$/i);
  if (m) {
    const k = m[1]!.toLowerCase();
    const good = ["yes", "ok", "pass"].includes(k);
    const mid = k === "maybe";
    return (
      <span className={good ? "fg-ok" : mid ? "fg-mu" : "fg-bad"}>
        <Icon name={good ? "check" : mid ? "minus" : "x"} className="fg-ic-sm" /> <span className="fg-cell-word">{m[2] || k[0]!.toUpperCase() + k.slice(1)}</span>
      </span>
    );
  }
  return <T>{v}</T>;
}

function Table({ f }: { f: FigureData }) {
  return (
    <div className="fg-table">
      <div className="fg-scroll fg-table-wide">
        <table>
          <thead>
            <tr>
              {f.columns!.map((c, i) => (
                <th key={i} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {f.rows!.map((r, i) => (
              <tr key={i} className={f.highlight === i ? "is-key" : undefined}>
                {r.map((c, j) =>
                  j === 0 ? (
                    <th key={j} scope="row">
                      <T>{c}</T>
                    </th>
                  ) : (
                    <td key={j}>
                      <Cell v={String(c)} />
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="fg-table-cards">
        {f.rows!.map((r, i) => (
          <li key={i} className={f.highlight === i ? "fg-paper" : "fg-card"}>
            <b className="fg-h">
              <T>{String(r[0])}</T>
            </b>
            <dl>
              {r.slice(1).map((c, j) => (
                <div key={j}>
                  <dt>{f.columns![j + 1]}</dt>
                  <dd>
                    <Cell v={String(c)} />
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Annotated({ f }: { f: FigureData }) {
  const lines = f.code!.replace(/\n$/, "").split("\n");
  return (
    <div className="fg-an">
      <div className="fg-an-code">
        {f.file ? <div className="fg-an-file">{f.file}</div> : null}
        <pre tabIndex={0}>
          {lines.map((l, i) => {
            const m = l.match(/^(.*?)\s*\[(\d)\]\s*$/);
            const text = m ? m[1]! : l;
            return (
              <span key={i} className={`fg-ln${m ? " is-mark" : ""}${/^#{1,3} /.test(text) ? " is-h" : ""}`}>
                {text || " "}
                {m ? <span className="fg-badge">{m[2]}</span> : null}
                {"\n"}
              </span>
            );
          })}
        </pre>
      </div>
      <ol className="fg-an-notes">
        {f.notes!.map((n, i) => (
          <li key={i}>
            <span className="fg-badge">{i + 1}</span>
            <div>
              <b className="fg-h">
                <T>{n.title}</T>
              </b>
              {n.text ? (
                <span className="fg-mu">
                  <T>{n.text}</T>
                </span>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

const STATUS: Record<string, { icon: string; word: string; cls: string }> = {
  pass: { icon: "check", word: "Pass", cls: "fg-ok" },
  ok: { icon: "check", word: "Yes", cls: "fg-ok" },
  fail: { icon: "x", word: "Stop", cls: "fg-bad" },
  no: { icon: "x", word: "No", cls: "fg-bad" },
  ask: { icon: "hand", word: "Ask you", cls: "fg-signal" },
  check: { icon: "search-check", word: "Check", cls: "fg-track-text" },
};

function Checklist({ f }: { f: FigureData }) {
  return (
    <div className="fg-check">
      <ol>
        {f.items!.map((it, i) => {
          const st = STATUS[it.status || "check"] || STATUS.check!;
          return (
            <li key={i} className="fg-card">
              <span className="fg-check-n">{i + 1}</span>
              <div>
                <b className="fg-h">
                  <T>{it.title}</T>
                </b>
                {it.text ? (
                  <span className="fg-mu">
                    <T>{it.text}</T>
                  </span>
                ) : null}
              </div>
              <span className={`fg-pill ${st.cls}`}>
                <Icon name={st.icon} className="fg-ic-sm" />
                {it.tag || st.word}
              </span>
            </li>
          );
        })}
      </ol>
      {f.verdict ? (
        <div className="fg-paper fg-strong">
          <T>{f.verdict}</T>
        </div>
      ) : null}
    </div>
  );
}

function Org({ f }: { f: FigureData }) {
  const n = f.nodes!.length;
  return (
    <div className="fg-org">
      <div className="fg-org-top">
        <div className="fg-paper">
          <Icon name={f.top!.icon || "user-round"} className="fg-ic-lg" />
          <div>
            <b className="fg-h">{f.top!.title}</b>
            {f.top!.text ? <span className="fg-mu">{f.top!.text}</span> : null}
          </div>
        </div>
      </div>
      <div className="fg-org-bus" aria-hidden="true" />
      <ul className="fg-org-nodes" style={{ ["--n" as string]: n }}>
        {f.nodes!.map((node, i) => (
          <li key={i} className="fg-card" style={{ ["--fg-node" as string]: toneVar(node.tone) }}>
            <span className="fg-sys">{node.role}</span>
            <b className="fg-h">{node.name}</b>
            {node.text ? (
              <span className="fg-mu">
                <T>{node.text}</T>
              </span>
            ) : null}
            {node.gate ? <span className="fg-pill fg-node-text">{node.gate}</span> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Compare({ f }: { f: FigureData }) {
  const side = (s: NonNullable<FigureData["before"]>, after: boolean) => (
    <div className={after ? "fg-paper fg-cmp-side" : "fg-card fg-cmp-side"}>
      <div className="fg-sys">{s.label || (after ? "After" : "Before")}</div>
      <b className="fg-h">{s.title}</b>
      <ul>
        {s.items.map((it, i) => (
          <li key={i}>
            <Icon name={after ? "check" : "x"} className={`fg-ic-sm ${after ? "fg-ok-ink" : "fg-bad"}`} />
            <span>
              <T>{it}</T>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className="fg-cmp">
      {side(f.before!, false)}
      <div className="fg-cmp-arrow" aria-hidden="true">
        <Icon name="arrow-right" />
      </div>
      {side(f.after!, true)}
    </div>
  );
}

function Funnel({ f }: { f: FigureData }) {
  const stages = f.stages!;
  return (
    <div className="fg-fn">
      <div className="fg-fn-left">
        {f.sources?.length ? (
          <ul className="fg-fn-src">
            {f.sources.map((s, i) => (
              <li key={i} className="fg-card">
                <Icon name={s.icon || "circle-dot"} className="fg-ic fg-track-text" />
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        ) : null}
        <ol className="fg-fn-bars">
          {stages.map((s, i) => (
            <li key={i} className={i === stages.length - 1 ? "is-key" : undefined} style={{ ["--i" as string]: (i * 2) / Math.max(1, stages.length - 1) }}>
              <span>
                <span className="fg-num">{s.n}</span> {s.label}
              </span>
              {s.note ? <small>{s.note}</small> : null}
            </li>
          ))}
        </ol>
      </div>
      {f.detail ? (
        <div className="fg-fn-detail">
          <div className="fg-sys">{f.detail.label || "One of them, opened up"}</div>
          <div className="fg-paper fg-fn-main">
            <Icon name="file-text" className="fg-ic fg-signal-ink" />
            <div>
              <b className="fg-h">{f.detail.title}</b>
              {f.detail.text ? <span className="fg-mu">{f.detail.text}</span> : null}
            </div>
          </div>
          {f.detail.items?.length ? (
            <ul className="fg-fn-sup">
              {f.detail.items.map((it, i) => (
                <li key={i} className="fg-card">
                  <span>
                    <T>{it.text}</T>
                  </span>
                  {it.tag ? <span className="fg-tag">{it.tag}</span> : null}
                </li>
              ))}
            </ul>
          ) : null}
          {f.detail.others?.length ? (
            <>
              <div className="fg-sys">{f.detail.othersLabel || "The others"}</div>
              <ul className="fg-chips">
                {f.detail.others.map((o, i) => (
                  <li key={i}>{o}</li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function Cards({ f }: { f: FigureData }) {
  const items = f.items!;
  return (
    <ul className={`fg-grid fg-cards${f.arrows ? " has-arrows" : ""}`} style={{ ["--n" as string]: f.cols || Math.min(items.length, 4) }}>
      {items.map((it, i) => (
        <li key={i} className={it.key ? "fg-paper" : "fg-card"} style={{ ["--fg-node" as string]: toneVar(it.tone) }}>
          <div className="fg-card-head">
            {it.icon ? <Icon name={it.icon} className={`fg-ic ${it.key ? "fg-signal-ink" : "fg-node-text"}`} /> : null}
            {it.tag ? <span className="fg-tag">{it.tag}</span> : null}
          </div>
          <b className="fg-h">
            <T>{it.title}</T>
          </b>
          {it.text ? (
            <span className={it.key ? undefined : "fg-mu"}>
              <T>{it.text}</T>
            </span>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

function Stats({ f }: { f: FigureData }) {
  return (
    <ul className="fg-grid fg-stats" style={{ ["--n" as string]: f.items!.length }}>
      {f.items!.map((it, i) => (
        <li key={i} className={it.key ? "fg-paper" : "fg-card"}>
          <span className="fg-big">{String(it.value ?? "")}</span>
          <b className="fg-h">
            <T>{it.label || it.title}</T>
          </b>
          {it.note || it.text ? (
            <span className={it.key ? undefined : "fg-mu"}>
              <T>{it.note || it.text}</T>
            </span>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

/** "1 replies" reads wrong: a value of exactly 1 takes the singular of the unit's last word. */
function unitFor(value: unknown, unit: string): string {
  if (Number(value) !== 1) return unit;
  return unit.replace(/(\w+)$/, (w) => (/ies$/.test(w) ? w.slice(0, -3) + "y" : /[^s]s$/.test(w) ? w.slice(0, -1) : w));
}
