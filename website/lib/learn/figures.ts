/**
 * Lesson figures: the `:::figure` block (content/learn/MEDIA.md).
 *
 * A figure is short YAML inside the block: a `kind`, the words and numbers it
 * shows, and the alt text. The site draws it with components/learn/figures,
 * as real HTML and SVG, so it reflows on a phone and its words stay page text.
 * Parsing and checks live here, pure, so the renderer and tests share them.
 */
import { parse } from "yaml";

export const FIGURE_KINDS = [
  "lessonmap",
  "flow",
  "loop",
  "timeline",
  "chart",
  "bars",
  "picker",
  "table",
  "annotated",
  "checklist",
  "org",
  "compare",
  "funnel",
  "cards",
  "stats",
] as const;
export type FigureKind = (typeof FIGURE_KINDS)[number];

export type Track = "marketing" | "sales" | "accounting";
/** Colour roles a mark can take. "track" is the course's track colour, or signal orange. */
export type Tone = "signal" | "track" | "muted" | "ok" | "bad" | "marketing" | "sales" | "accounting";
export const TONES = new Set<string>(["signal", "track", "muted", "ok", "bad", "marketing", "sales", "accounting"]);

export interface Step {
  title: string;
  text?: string;
  /** "you" marks the step that needs the founder's own judgment or approval. */
  who?: "you" | "agent" | "tool";
  time?: string;
  icon?: string;
}
export interface Card {
  title: string;
  text?: string;
  icon?: string;
  tag?: string;
  /** The one highlighted card (paper). */
  key?: boolean;
  tone?: Tone;
}
export interface Series {
  name: string;
  values: number[];
  tone?: Tone;
  dashed?: boolean;
}
export interface ChartSpec {
  type?: "line" | "bar";
  x: string[];
  series: Series[];
  prefix?: string;
  suffix?: string;
  min?: number;
  max?: number;
  /** Gridlines and axis labels at these values. */
  ticks?: number[];
  threshold?: { value: number; label: string };
  marks?: { x: number; series?: number; label: string; note?: string }[];
  /** Values carry this many decimals in the "Show the numbers" table. */
  decimals?: number;
}

export interface Figure {
  id: string;
  kind: FigureKind;
  title: string;
  alt: string;
  eyebrow?: string;
  track?: Track;
  source?: string;
  note?: string;
  asof?: string;
  /** Optional closing pair under any figure: what it shows, and what to do. */
  takeaway?: string;
  action?: string;
  // kind-specific
  start?: { label?: string; title: string; text?: string };
  end?: { label?: string; big?: string; text?: string };
  steps?: Step[];
  center?: { title: string; text?: string };
  items?: (Card & { when?: string; you?: boolean; value?: number | string; label?: string; display?: string; note?: string; status?: string })[];
  chart?: ChartSpec;
  unit?: string;
  question?: string;
  options?: { name: string; when?: string; text?: string; pick?: boolean; tag?: string }[];
  columns?: string[];
  rows?: string[][];
  highlight?: number;
  file?: string;
  code?: string;
  notes?: { title: string; text?: string }[];
  verdict?: string;
  top?: { title: string; text?: string; icon?: string };
  nodes?: { role: string; name: string; text?: string; gate?: string; tone?: Tone }[];
  before?: { label?: string; title: string; items: string[] };
  after?: { label?: string; title: string; items: string[] };
  sources?: { label: string; icon?: string }[];
  stages?: { n: string | number; label: string; note?: string }[];
  detail?: { label?: string; title: string; text?: string; items?: { text: string; tag?: string }[]; othersLabel?: string; others?: string[] };
  cols?: number;
  arrows?: boolean;
}

export type FigureResult = { ok: true; figure: Figure; errors: [] } | { ok: false; figure: null; errors: string[]; id: string };

const isStr = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

/** Every word a reader sees in the figure, for the length checks. */
export function figureWords(f: Figure): string {
  const out: string[] = [];
  const walk = (v: unknown, key = "") => {
    if (["id", "kind", "alt", "tone", "icon", "who", "track", "type", "dashed", "pick", "key", "you", "status"].includes(key)) return;
    if (typeof v === "string") out.push(v);
    else if (Array.isArray(v)) v.forEach((x) => walk(x));
    else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, k);
  };
  walk(f);
  return out.join(" ");
}

/** Parse and check one `:::figure` body. Never throws. */
export function parseFigure(text: string): FigureResult {
  let data: Record<string, unknown>;
  try {
    const parsed = parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not a map");
    data = parsed as Record<string, unknown>;
  } catch (e) {
    return { ok: false, figure: null, errors: [`YAML: ${(e as Error).message.split("\n")[0]}`], id: "" };
  }
  // Table rows can be written as "a | b | c" strings, which avoids YAML quoting.
  if (Array.isArray(data.rows)) data.rows = data.rows.map((r) => (typeof r === "string" ? r.split(/\s+\|\s+/).map((c) => c.trim()) : r));
  if (typeof data.columns === "string") data.columns = data.columns.split(/\s+\|\s+/).map((c) => c.trim());
  const f = data as unknown as Figure;
  const errors = checkFigure(f);
  if (errors.length) return { ok: false, figure: null, errors, id: isStr(f.id) ? f.id : "" };
  return { ok: true, figure: f, errors: [] };
}

export function checkFigure(f: Figure): string[] {
  const e: string[] = [];
  if (!isStr(f.id)) e.push("id is required");
  if (!FIGURE_KINDS.includes(f.kind)) e.push(`kind must be one of ${FIGURE_KINDS.join(", ")}`);
  if (!isStr(f.title)) e.push("title is required");
  if (!isStr(f.alt)) e.push("alt is required: one or two sentences that say what the figure shows");
  if (f.track && !["marketing", "sales", "accounting"].includes(f.track)) e.push("track must be marketing, sales or accounting");
  const need = (cond: boolean, msg: string) => {
    if (!cond) e.push(msg);
  };
  const steps = arr(f.steps) as Step[];
  const items = arr(f.items) as Card[];
  switch (f.kind) {
    case "lessonmap":
      need(isStr(f.start?.title), "lessonmap needs start.title");
      need(steps.length >= 2 && steps.length <= 4, "lessonmap needs 2 to 4 steps");
      need(isStr(f.end?.big) || isStr(f.end?.text), "lessonmap needs end.big or end.text");
      break;
    case "flow":
    case "loop":
      need(steps.length >= 2 && steps.length <= 7, `${f.kind} needs 2 to 7 steps`);
      need(steps.every((s) => isStr(s.title)), "every step needs a title");
      break;
    case "timeline":
      need(items.length >= 2 && items.length <= 10, "timeline needs 2 to 10 items");
      need((items as { when?: string; title: string }[]).every((s) => isStr(s.when) && isStr(s.title)), "every timeline item needs when and title");
      break;
    case "chart": {
      const c = f.chart;
      need(!!c && arr(c.x).length >= 2, "chart needs chart.x with 2 or more labels");
      need(!!c && arr(c.series).length >= 1, "chart needs at least one series");
      if (c)
        for (const s of arr(c.series) as Series[]) {
          need(arr(s.values).length === arr(c.x).length, `series "${s.name}" needs one value per x label`);
          need(arr(s.values).every((v) => typeof v === "number" && Number.isFinite(v)), `series "${s.name}" values must be numbers`);
          if (s.tone) need(TONES.has(s.tone), `series "${s.name}" has an unknown tone`);
        }
      break;
    }
    case "bars":
      need(items.length >= 2 && items.length <= 10, "bars needs 2 to 10 items");
      need((items as { value?: unknown; label?: string }[]).every((i) => typeof i.value === "number" && isStr(i.label)), "every bar needs a label and a numeric value");
      break;
    case "picker":
      need(arr(f.options).length >= 2 && arr(f.options).length <= 5, "picker needs 2 to 5 options");
      need((f.options || []).every((o) => isStr(o.name)), "every option needs a name");
      break;
    case "table":
      need(arr(f.columns).length >= 2, "table needs 2 or more columns");
      need(arr(f.rows).length >= 1 && (f.rows || []).every((r) => Array.isArray(r) && r.length === f.columns!.length), "every table row needs one cell per column");
      break;
    case "annotated":
      need(isStr(f.code), "annotated needs code");
      need(arr(f.notes).length >= 1 && arr(f.notes).length <= 6, "annotated needs 1 to 6 notes");
      if (isStr(f.code)) {
        const marks = [...f.code.matchAll(/\[(\d)\]\s*$/gm)].map((m) => Number(m[1]));
        need(marks.length === arr(f.notes).length, "annotated needs one [n] marker at a line end per note");
      }
      need((f.notes || []).every((n) => isStr(n?.title)), "every annotated note needs a title");
      break;
    case "checklist":
      need(items.length >= 2 && items.length <= 10, "checklist needs 2 to 10 items");
      break;
    case "org":
      need(isStr(f.top?.title), "org needs top.title");
      need(arr(f.nodes).length >= 2 && arr(f.nodes).length <= 6, "org needs 2 to 6 nodes");
      need((f.nodes || []).every((n) => isStr(n?.name)), "every org node needs a name");
      break;
    case "compare":
      need(isStr(f.before?.title) && arr(f.before?.items).length > 0, "compare needs before.title and before.items");
      need(isStr(f.after?.title) && arr(f.after?.items).length > 0, "compare needs after.title and after.items");
      break;
    case "funnel":
      need(arr(f.stages).length >= 2 && arr(f.stages).length <= 4, "funnel needs 2 to 4 stages");
      need((f.sources || []).every((s) => isStr(s?.label)), "every funnel source needs a label");
      break;
    case "cards":
      need(items.length >= 2 && items.length <= 8, "cards needs 2 to 8 items");
      need(items.every((i) => isStr(i.title)), "every card needs a title");
      break;
    case "stats":
      need(items.length >= 2 && items.length <= 4, "stats needs 2 to 4 items");
      break;
  }
  for (const s of steps) if (s.who) need(["you", "agent", "tool"].includes(s.who), `step "${s.title}" has an unknown who`);
  for (const i of items) if (i.tone) need(TONES.has(i.tone), `item "${i.title}" has an unknown tone`);
  for (const n of f.nodes || []) if (n.tone) need(TONES.has(n.tone), `node "${n.name}" has an unknown tone`);
  return e;
}

/** Format a chart value the way the figure prints it. */
export function formatValue(v: number, spec: Pick<ChartSpec, "prefix" | "suffix" | "decimals">): string {
  const n = spec.decimals != null ? v.toFixed(spec.decimals) : Number.isInteger(v) ? v.toLocaleString("en-US") : String(v);
  return `${spec.prefix || ""}${n}${spec.suffix || ""}`;
}

/** Evenly spaced, round tick values covering [min, max]. */
export function niceTicks(min: number, max: number, count = 4): number[] {
  if (max <= min) return [min];
  const raw = (max - min) / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) || raw;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step - 1e-9) * step;
  const out: number[] = [];
  for (let v = lo; v <= hi + step * 0.001; v += step) out.push(Number(v.toFixed(6)));
  return out;
}
