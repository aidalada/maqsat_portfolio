"use client";

import React, { useRef, useState } from "react";
import { Move, PenTool, RotateCcw, Undo2, Trash2, Sparkles } from "lucide-react";

type BoardSport = "basketball" | "volleyball" | "football";
type BoardMode = "move" | "draw";

interface Token {
  id: string;
  label: string;
  team: "A" | "B" | "ball";
  x: number; // 0..800
  y: number; // 0..480
}

interface DrawnStroke {
  id: string;
  color: string;
  points: { x: number; y: number }[];
}

const DEFAULT_TOKENS: Record<BoardSport, Token[]> = {
  basketball: [
    { id: "a1", label: "1", team: "A", x: 250, y: 240 },
    { id: "a2", label: "2", team: "A", x: 185, y: 120 },
    { id: "a3", label: "3", team: "A", x: 185, y: 360 },
    { id: "a4", label: "4", team: "A", x: 115, y: 175 },
    { id: "a5", label: "5", team: "A", x: 115, y: 305 },
    { id: "b1", label: "1", team: "B", x: 540, y: 240 },
    { id: "b2", label: "2", team: "B", x: 615, y: 125 },
    { id: "b3", label: "3", team: "B", x: 615, y: 355 },
    { id: "b4", label: "4", team: "B", x: 690, y: 185 },
    { id: "b5", label: "5", team: "B", x: 690, y: 295 },
    { id: "ball", label: "🏀", team: "ball", x: 278, y: 240 },
  ],
  volleyball: [
    { id: "a1", label: "1", team: "A", x: 140, y: 355 },
    { id: "a2", label: "2", team: "A", x: 315, y: 355 },
    { id: "a3", label: "3", team: "A", x: 315, y: 240 },
    { id: "a4", label: "4", team: "A", x: 315, y: 125 },
    { id: "a5", label: "5", team: "A", x: 140, y: 125 },
    { id: "a6", label: "6", team: "A", x: 140, y: 240 },
    { id: "b1", label: "1", team: "B", x: 660, y: 125 },
    { id: "b2", label: "2", team: "B", x: 485, y: 125 },
    { id: "b3", label: "3", team: "B", x: 485, y: 240 },
    { id: "b4", label: "4", team: "B", x: 485, y: 355 },
    { id: "b5", label: "5", team: "B", x: 660, y: 355 },
    { id: "b6", label: "6", team: "B", x: 660, y: 240 },
    { id: "ball", label: "🏐", team: "ball", x: 365, y: 240 },
  ],
  football: [
    { id: "a1", label: "Қ", team: "A", x: 60, y: 240 },
    { id: "a2", label: "2", team: "A", x: 175, y: 120 },
    { id: "a3", label: "3", team: "A", x: 175, y: 360 },
    { id: "a4", label: "4", team: "A", x: 270, y: 190 },
    { id: "a5", label: "5", team: "A", x: 270, y: 290 },
    { id: "a6", label: "6", team: "A", x: 355, y: 240 },
    { id: "b1", label: "Қ", team: "B", x: 740, y: 240 },
    { id: "b2", label: "2", team: "B", x: 625, y: 120 },
    { id: "b3", label: "3", team: "B", x: 625, y: 360 },
    { id: "b4", label: "4", team: "B", x: 530, y: 190 },
    { id: "b5", label: "5", team: "B", x: 530, y: 290 },
    { id: "b6", label: "6", team: "B", x: 445, y: 240 },
    { id: "ball", label: "⚽", team: "ball", x: 400, y: 240 },
  ],
};

const ATTACK_PRESETS: Record<BoardSport, Token[]> = {
  basketball: [
    { id: "a1", label: "1", team: "A", x: 465, y: 240 },
    { id: "a2", label: "2", team: "A", x: 560, y: 80 },
    { id: "a3", label: "3", team: "A", x: 560, y: 400 },
    { id: "a4", label: "4", team: "A", x: 655, y: 165 },
    { id: "a5", label: "5", team: "A", x: 655, y: 315 },
    { id: "b1", label: "1", team: "B", x: 545, y: 240 },
    { id: "b2", label: "2", team: "B", x: 620, y: 150 },
    { id: "b3", label: "3", team: "B", x: 620, y: 330 },
    { id: "b4", label: "4", team: "B", x: 705, y: 190 },
    { id: "b5", label: "5", team: "B", x: 705, y: 290 },
    { id: "ball", label: "🏀", team: "ball", x: 492, y: 240 },
  ],
  volleyball: [
    { id: "a1", label: "1", team: "A", x: 120, y: 340 },
    { id: "a2", label: "2", team: "A", x: 350, y: 335 },
    { id: "a3", label: "3", team: "A", x: 365, y: 225 },
    { id: "a4", label: "4", team: "A", x: 350, y: 105 },
    { id: "a5", label: "5", team: "A", x: 135, y: 145 },
    { id: "a6", label: "6", team: "A", x: 195, y: 245 },
    { id: "b1", label: "1", team: "B", x: 660, y: 125 },
    { id: "b2", label: "2", team: "B", x: 455, y: 155 },
    { id: "b3", label: "3", team: "B", x: 445, y: 245 },
    { id: "b4", label: "4", team: "B", x: 485, y: 345 },
    { id: "b5", label: "5", team: "B", x: 650, y: 345 },
    { id: "b6", label: "6", team: "B", x: 620, y: 240 },
    { id: "ball", label: "🏐", team: "ball", x: 385, y: 195 },
  ],
  football: [
    { id: "a1", label: "Қ", team: "A", x: 85, y: 240 },
    { id: "a2", label: "2", team: "A", x: 260, y: 130 },
    { id: "a3", label: "3", team: "A", x: 260, y: 350 },
    { id: "a4", label: "4", team: "A", x: 460, y: 165 },
    { id: "a5", label: "5", team: "A", x: 460, y: 315 },
    { id: "a6", label: "6", team: "A", x: 590, y: 240 },
    { id: "b1", label: "Қ", team: "B", x: 745, y: 240 },
    { id: "b2", label: "2", team: "B", x: 650, y: 155 },
    { id: "b3", label: "3", team: "B", x: 650, y: 325 },
    { id: "b4", label: "4", team: "B", x: 560, y: 195 },
    { id: "b5", label: "5", team: "B", x: 560, y: 285 },
    { id: "b6", label: "6", team: "B", x: 410, y: 240 },
    { id: "ball", label: "⚽", team: "ball", x: 565, y: 240 },
  ],
};

function pointsToPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return "";
  return points
    .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(" ");
}

export function TacticalBoard() {
  const svgRef = useRef<SVGSVGElement | null>(null);

  const [sport, setSport] = useState<BoardSport>("basketball");
  const [mode, setMode] = useState<BoardMode>("move");
  const [strokeColor, setStrokeColor] = useState<string>("#FF5500");
  const [tokens, setTokens] = useState<Token[]>(DEFAULT_TOKENS.basketball);
  const [strokes, setStrokes] = useState<DrawnStroke[]>([]);
  const [draggingTokenId, setDraggingTokenId] = useState<string | null>(null);
  const [activeStroke, setActiveStroke] = useState<DrawnStroke | null>(null);

  const toSvgCoords = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 400, y: 240 };
    const rect = svg.getBoundingClientRect();
    const x = Math.max(18, Math.min(782, ((clientX - rect.left) / rect.width) * 800));
    const y = Math.max(18, Math.min(462, ((clientY - rect.top) / rect.height) * 480));
    return { x, y };
  };

  const handleSportChange = (nextSport: BoardSport) => {
    setSport(nextSport);
    setTokens(DEFAULT_TOKENS[nextSport]);
    setStrokes([]);
    setActiveStroke(null);
    setDraggingTokenId(null);
  };

  const handlePointerDownBoard = (e: React.PointerEvent<SVGSVGElement>) => {
    if (mode !== "draw") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = toSvgCoords(e.clientX, e.clientY);
    setActiveStroke({
      id: `${Date.now()}`,
      color: strokeColor,
      points: [pt],
    });
  };

  const handlePointerDownToken = (
    e: React.PointerEvent<SVGGElement>,
    tokenId: string
  ) => {
    if (mode !== "move") return;
    e.stopPropagation();
    svgRef.current?.setPointerCapture(e.pointerId);
    setDraggingTokenId(tokenId);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const pt = toSvgCoords(e.clientX, e.clientY);
    if (mode === "move" && draggingTokenId) {
      setTokens((prev) =>
        prev.map((t) => (t.id === draggingTokenId ? { ...t, x: pt.x, y: pt.y } : t))
      );
    } else if (mode === "draw" && activeStroke) {
      setActiveStroke((prev) => {
        if (!prev) return null;
        const last = prev.points[prev.points.length - 1];
        const dist = Math.hypot(pt.x - last.x, pt.y - last.y);
        if (dist < 4) return prev;
        return { ...prev, points: [...prev.points, pt] };
      });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (svgRef.current?.hasPointerCapture(e.pointerId)) {
      svgRef.current.releasePointerCapture(e.pointerId);
    }
    if (draggingTokenId) {
      setDraggingTokenId(null);
    }
    if (activeStroke && activeStroke.points.length > 1) {
      setStrokes((prev) => [...prev, activeStroke]);
    }
    setActiveStroke(null);
  };

  const handlePresetAttack = () => {
    setTokens(ATTACK_PRESETS[sport]);
  };

  const handleReset = () => {
    setTokens(DEFAULT_TOKENS[sport]);
    setStrokes([]);
    setActiveStroke(null);
  };

  return (
    <div className="space-y-4">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-asphalt-border bg-asphalt-surface p-3.5">
        {/* Sport Selector */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "basketball", label: "Баскетбол" },
              { id: "volleyball", label: "Волейбол" },
              { id: "football", label: "Футбол" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSportChange(item.id)}
              className={`rounded-xl px-3.5 py-2 font-display text-xs font-bold uppercase tracking-wide transition-colors ${
                sport === item.id
                  ? "bg-court text-white"
                  : "bg-asphalt-elevated text-chalk/75 hover:text-chalk"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMode("move")}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono text-xs font-bold transition-colors ${
              mode === "move"
                ? "border-volt bg-volt text-asphalt"
                : "border-asphalt-border bg-asphalt-elevated text-chalk/80 hover:border-volt/50"
            }`}
          >
            <Move className="h-3.5 w-3.5" />
            <span>Жылжыту</span>
          </button>

          <button
            type="button"
            onClick={() => setMode("draw")}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono text-xs font-bold transition-colors ${
              mode === "draw"
                ? "border-volt bg-volt text-asphalt"
                : "border-asphalt-border bg-asphalt-elevated text-chalk/80 hover:border-volt/50"
            }`}
          >
            <PenTool className="h-3.5 w-3.5" />
            <span>Сызба салу</span>
          </button>

          {mode === "draw" && (
            <div className="flex items-center gap-1.5 rounded-xl border border-asphalt-border bg-asphalt px-2 py-1.5">
              {[
                { color: "#FF5500", label: "Қызғылт сары" },
                { color: "#C8FF00", label: "Лайм" },
                { color: "#F5F4F0", label: "Ақ" },
              ].map((c) => (
                <button
                  key={c.color}
                  type="button"
                  onClick={() => setStrokeColor(c.color)}
                  className={`h-5 w-5 rounded-full border-2 transition-transform ${
                    strokeColor === c.color
                      ? "scale-110 border-white"
                      : "border-transparent opacity-70"
                  }`}
                  style={{ backgroundColor: c.color }}
                  aria-label={c.label}
                />
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handlePresetAttack}
            className="inline-flex items-center gap-1.5 rounded-xl border border-asphalt-border bg-asphalt-elevated px-3 py-2 font-mono text-xs font-semibold text-volt hover:border-volt/60"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Шабуыл сызбасы</span>
          </button>
          <button
            type="button"
            onClick={() => setStrokes((prev) => prev.slice(0, -1))}
            disabled={strokes.length === 0}
            className="inline-flex items-center gap-1 rounded-xl border border-asphalt-border bg-asphalt-elevated px-2.5 py-2 font-mono text-xs text-chalk/80 hover:text-white disabled:opacity-40"
            title="Соңғы сызықты өшіру"
          >
            <Undo2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setStrokes([])}
            disabled={strokes.length === 0}
            className="inline-flex items-center gap-1 rounded-xl border border-asphalt-border bg-asphalt-elevated px-2.5 py-2 font-mono text-xs text-chalk/80 hover:text-court disabled:opacity-40"
            title="Сызықтарды тазалау"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-court/40 bg-court/15 px-3 py-2 font-mono text-xs font-bold text-court hover:bg-court hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Қалпына келтіру</span>
          </button>
        </div>
      </div>

      {/* Tactical SVG Court */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-asphalt-border bg-[#171A1F] shadow-tactical">
        <svg
          ref={svgRef}
          viewBox="0 0 800 480"
          className={`block h-auto w-full select-none touch-none ${
            mode === "draw" ? "cursor-crosshair" : "cursor-default"
          }`}
          onPointerDown={handlePointerDownBoard}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <defs>
            <marker
              id="arrow-orange"
              viewBox="0 0 10 10"
              refX="7"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#FF5500" />
            </marker>
            <marker
              id="arrow-volt"
              viewBox="0 0 10 10"
              refX="7"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#C8FF00" />
            </marker>
            <marker
              id="arrow-white"
              viewBox="0 0 10 10"
              refX="7"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#F5F4F0" />
            </marker>
          </defs>

          {/* Court Background */}
          <rect
            x="0"
            y="0"
            width="800"
            height="480"
            fill={
              sport === "basketball"
                ? "#1E1915"
                : sport === "volleyball"
                  ? "#171E24"
                  : "#132219"
            }
          />

          {/* Outer Pitch Lines */}
          <rect
            x="24"
            y="24"
            width="752"
            height="432"
            rx="6"
            fill="none"
            stroke="rgba(245,244,240,0.48)"
            strokeWidth="2.5"
          />

          {/* Sport-Specific Court Markings */}
          {sport === "basketball" && (
            <g stroke="rgba(245,244,240,0.45)" strokeWidth="2.2" fill="none">
              {/* Half court line & center circle */}
              <line x1="400" y1="24" x2="400" y2="456" />
              <circle cx="400" cy="240" r="56" />
              <circle cx="400" cy="240" r="18" stroke="rgba(255,85,0,0.65)" />
              {/* Left Key & 3pt arc */}
              <rect
                x="24"
                y="170"
                width="145"
                height="140"
                fill="rgba(255,85,0,0.12)"
              />
              <circle cx="169" cy="240" r="52" />
              <path d="M 24 66 H 112 A 188 188 0 0 1 112 414 H 24" />
              <circle cx="52" cy="240" r="10" stroke="#FF5500" strokeWidth="3" />
              {/* Right Key & 3pt arc */}
              <rect
                x="631"
                y="170"
                width="145"
                height="140"
                fill="rgba(255,85,0,0.12)"
              />
              <circle cx="631" cy="240" r="52" />
              <path d="M 776 66 H 688 A 188 188 0 0 0 688 414 H 776" />
              <circle cx="748" cy="240" r="10" stroke="#FF5500" strokeWidth="3" />
            </g>
          )}

          {sport === "volleyball" && (
            <g stroke="rgba(245,244,240,0.48)" strokeWidth="2.2" fill="none">
              {/* Playable inner court */}
              <rect
                x="60"
                y="48"
                width="680"
                height="384"
                fill="rgba(255,85,0,0.08)"
              />
              {/* Center net line */}
              <line
                x1="400"
                y1="32"
                x2="400"
                y2="448"
                stroke="#C8FF00"
                strokeWidth="4"
                strokeDasharray="10 6"
              />
              {/* Attack lines (3m) */}
              <line x1="286" y1="48" x2="286" y2="432" strokeDasharray="6 6" />
              <line x1="514" y1="48" x2="514" y2="432" strokeDasharray="6 6" />
              {/* Zone numbers subtle hints */}
              <text x="140" y="75" fill="rgba(255,255,255,0.22)" fontSize="13" fontFamily="monospace">
                А тобы алаңы
              </text>
              <text x="550" y="75" fill="rgba(255,255,255,0.22)" fontSize="13" fontFamily="monospace">
                Б тобы алаңы
              </text>
            </g>
          )}

          {sport === "football" && (
            <g stroke="rgba(245,244,240,0.48)" strokeWidth="2.2" fill="none">
              <line x1="400" y1="24" x2="400" y2="456" />
              <circle cx="400" cy="240" r="64" />
              <circle cx="400" cy="240" r="4" fill="rgba(245,244,240,0.7)" />
              {/* Left penalty & goal */}
              <rect x="24" y="120" width="118" height="240" />
              <rect x="24" y="182" width="44" height="116" />
              <rect x="10" y="204" width="14" height="72" stroke="#C8FF00" />
              <path d="M 142 188 A 56 56 0 0 1 142 292" />
              {/* Right penalty & goal */}
              <rect x="658" y="120" width="118" height="240" />
              <rect x="732" y="182" width="44" height="116" />
              <rect x="776" y="204" width="14" height="72" stroke="#C8FF00" />
              <path d="M 658 188 A 56 56 0 0 0 658 292" />
            </g>
          )}

          {/* Drawn Combination Arrows */}
          {strokes.map((st) => {
            const markerId =
              st.color === "#FF5500"
                ? "url(#arrow-orange)"
                : st.color === "#C8FF00"
                  ? "url(#arrow-volt)"
                  : "url(#arrow-white)";
            return (
              <path
                key={st.id}
                d={pointsToPath(st.points)}
                fill="none"
                stroke={st.color}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="8 5"
                markerEnd={markerId}
              />
            );
          })}

          {activeStroke && (
            <path
              d={pointsToPath(activeStroke.points)}
              fill="none"
              stroke={activeStroke.color}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="8 5"
            />
          )}

          {/* Draggable Player & Ball Tokens */}
          {tokens.map((tok) => {
            const isBall = tok.team === "ball";
            const fill =
              tok.team === "A"
                ? "#FF5500"
                : tok.team === "B"
                  ? "#C8FF00"
                  : "#121417";
            const textFill = tok.team === "B" ? "#121417" : "#FFFFFF";
            const stroke = isBall ? "#FFFFFF" : "#121417";

            return (
              <g
                key={tok.id}
                transform={`translate(${tok.x}, ${tok.y})`}
                onPointerDown={(e) => handlePointerDownToken(e, tok.id)}
                className={mode === "move" ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"}
              >
                <circle
                  r={isBall ? 16 : 19}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth="2.5"
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={textFill}
                  fontSize={isBall ? "16" : "13"}
                  fontWeight="800"
                  fontFamily="monospace"
                >
                  {tok.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-chalk/70">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-2">
            <span className="h-3.5 w-3.5 rounded-full bg-court ring-2 ring-white/30" />
            А тобы (Шабуыл)
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-3.5 w-3.5 rounded-full bg-volt ring-2 ring-white/30" />
            Б тобы (Қорғаныс)
          </span>
          <span className="inline-flex items-center gap-2">
            <span>🏀 / 🏐 / ⚽</span>
            Ойын добы
          </span>
        </div>
        <span className="font-mono text-[11px] text-volt">
          Кеңес: «Жылжыту» режимінде ойыншыларды сүйреңіз, «Сызба салу» режимінде комбинация сызыңыз.
        </span>
      </div>
    </div>
  );
}
