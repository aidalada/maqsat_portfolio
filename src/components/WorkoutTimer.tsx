"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw, Volume2, VolumeX, Flag, SkipForward } from "lucide-react";

type TimerMode = "hiit" | "stopwatch";
type Phase = "ready" | "work" | "rest" | "done";

const PRESETS = [
  { label: "Табата (20/10 × 8)", work: 20, rest: 10, rounds: 8 },
  { label: "Айналмалы (30/15 × 6)", work: 30, rest: 15, rounds: 6 },
  { label: "Эстафета (45/15 × 4)", work: 45, rest: 15, rounds: 4 },
];

function playBeep(frequency: number, durationMs: number, type: OscillatorType = "sine") {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + durationMs / 1000);
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, durationMs + 100);
  } catch {
    // Audio playback blocked or unavailable
  }
}

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function formatStopwatch(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  const cs = Math.floor((ms % 1000) / 10);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
}

export function WorkoutTimer() {
  const [mode, setMode] = useState<TimerMode>("hiit");
  const [soundOn, setSoundOn] = useState(true);

  // HIIT state
  const [workSec, setWorkSec] = useState(30);
  const [restSec, setRestSec] = useState(15);
  const [totalRounds, setTotalRounds] = useState(6);
  const [currentRound, setCurrentRound] = useState(1);
  const [phase, setPhase] = useState<Phase>("ready");
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [running, setRunning] = useState(false);

  // Stopwatch state
  const [swMs, setSwMs] = useState(0);
  const [swRunning, setSwRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const swStartRef = useRef<number>(0);

  // HIIT interval loop
  useEffect(() => {
    if (mode !== "hiit" || !running) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) {
          if (prev <= 4 && soundOn) {
            playBeep(660, 110, "triangle");
          }
          return prev - 1;
        }

        // Transition phase when reaching 0
        if (phase === "work") {
          if (currentRound >= totalRounds) {
            if (soundOn) {
              playBeep(988, 420, "square");
            }
            setPhase("done");
            setRunning(false);
            return 0;
          }
          if (soundOn) playBeep(523, 240, "sine");
          setPhase("rest");
          return restSec;
        }

        if (phase === "rest") {
          if (soundOn) playBeep(880, 260, "square");
          setCurrentRound((r) => r + 1);
          setPhase("work");
          return workSec;
        }

        return 0;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [mode, running, phase, currentRound, totalRounds, workSec, restSec, soundOn]);

  // Stopwatch RAF/interval loop
  useEffect(() => {
    if (mode !== "stopwatch" || !swRunning) return;
    swStartRef.current = performance.now() - swMs;

    const id = window.setInterval(() => {
      setSwMs(performance.now() - swStartRef.current);
    }, 30);

    return () => window.clearInterval(id);
  }, [mode, swRunning]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleStartPauseHiit = () => {
    if (phase === "ready" || phase === "done") {
      setCurrentRound(1);
      setPhase("work");
      setSecondsLeft(workSec);
      setRunning(true);
      if (soundOn) playBeep(880, 240, "square");
    } else {
      setRunning((prev) => !prev);
    }
  };

  const handleResetHiit = (w = workSec, r = restSec, rounds = totalRounds) => {
    setRunning(false);
    setPhase("ready");
    setCurrentRound(1);
    setWorkSec(w);
    setRestSec(r);
    setTotalRounds(rounds);
    setSecondsLeft(w);
  };

  const handleSkipPhase = () => {
    if (phase === "work") {
      if (currentRound >= totalRounds) {
        setPhase("done");
        setRunning(false);
        setSecondsLeft(0);
      } else {
        setPhase("rest");
        setSecondsLeft(restSec);
      }
    } else if (phase === "rest") {
      setCurrentRound((c) => c + 1);
      setPhase("work");
      setSecondsLeft(workSec);
    }
  };

  const totalPhaseDuration = phase === "rest" ? restSec : workSec;
  const progressRatio =
    phase === "done"
      ? 1
      : phase === "ready"
        ? 0
        : Math.max(0, Math.min(1, 1 - secondsLeft / Math.max(1, totalPhaseDuration)));

  const ringRadius = 74;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const strokeDashoffset = ringCircumference * (1 - progressRatio);

  return (
    <div className="space-y-5">
      {/* Mode & Sound Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-asphalt-border bg-asphalt-surface p-3.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMode("hiit")}
            className={`rounded-xl px-4 py-2 font-display text-xs font-bold uppercase tracking-wide transition-colors ${
              mode === "hiit"
                ? "bg-court text-white"
                : "bg-asphalt-elevated text-chalk/75 hover:text-chalk"
            }`}
          >
            Айналмалы / Табата таймері
          </button>
          <button
            type="button"
            onClick={() => setMode("stopwatch")}
            className={`rounded-xl px-4 py-2 font-display text-xs font-bold uppercase tracking-wide transition-colors ${
              mode === "stopwatch"
                ? "bg-court text-white"
                : "bg-asphalt-elevated text-chalk/75 hover:text-chalk"
            }`}
          >
            Секундомер (Норматив)
          </button>
        </div>

        <button
          type="button"
          onClick={() => setSoundOn((prev) => !prev)}
          className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 font-mono text-xs font-bold transition-colors ${
            soundOn
              ? "border-volt/50 bg-volt/10 text-volt"
              : "border-asphalt-border bg-asphalt-elevated text-chalk/60"
          }`}
        >
          {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          <span>{soundOn ? "Дыбыстық сигнал қосулы" : "Дыбыс өшірулі"}</span>
        </button>
      </div>

      {mode === "hiit" ? (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Digital Ring Scoreboard */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-asphalt-border bg-asphalt-surface p-6 text-center lg:col-span-7">
            <div className="mb-4 flex items-center gap-2">
              <span
                className={`rounded-full px-3.5 py-1 font-mono text-xs font-extrabold uppercase tracking-wider ${
                  phase === "work"
                    ? "bg-court text-white"
                    : phase === "rest"
                      ? "bg-volt text-asphalt"
                      : phase === "done"
                        ? "bg-emerald-500 text-white"
                        : "bg-asphalt-elevated text-chalk/80"
                }`}
              >
                {phase === "work"
                  ? "ЖҰМЫС КЕЗЕҢІ"
                  : phase === "rest"
                    ? "ДЕМАЛЫС"
                    : phase === "done"
                      ? "ЖАТТЫҒУ АЯҚТАЛДЫ!"
                      : "ДАЙЫНДЫҚ"}
              </span>
              <span className="rounded-full border border-asphalt-border bg-asphalt px-3 py-1 font-mono text-xs font-bold text-chalk">
                Айналым: {currentRound} / {totalRounds}
              </span>
            </div>

            <div className="relative my-2 flex h-48 w-48 items-center justify-center">
              <svg className="h-48 w-48 -rotate-90" viewBox="0 0 180 180">
                <circle
                  cx="90"
                  cy="90"
                  r={ringRadius}
                  fill="none"
                  stroke="#2A303A"
                  strokeWidth="12"
                />
                <circle
                  cx="90"
                  cy="90"
                  r={ringRadius}
                  fill="none"
                  stroke={phase === "rest" ? "#C8FF00" : "#FF5500"}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="font-mono text-4xl font-black tracking-tight text-chalk scoreboard-glow">
                  {formatSeconds(secondsLeft)}
                </div>
                <div className="mt-1 font-mono text-[11px] uppercase text-chalk/55">
                  {phase === "rest" ? "Тыныс алу" : "Белсенді қарқын"}
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleStartPauseHiit}
                className="inline-flex items-center gap-2 rounded-xl bg-court px-6 py-3 font-display text-sm font-bold text-white uppercase shadow-lg shadow-court/20 hover:bg-court-hover"
              >
                {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                <span>
                  {running ? "Кідірту" : phase === "ready" || phase === "done" ? "Бастау" : "Жалғастыру"}
                </span>
              </button>

              {(phase === "work" || phase === "rest") && (
                <button
                  type="button"
                  onClick={handleSkipPhase}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-asphalt-border bg-asphalt-elevated px-4 py-3 font-mono text-xs font-bold text-volt hover:border-volt"
                >
                  <SkipForward className="h-4 w-4" />
                  <span>Келесі кезең</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => handleResetHiit()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-asphalt-border bg-asphalt-elevated px-4 py-3 font-mono text-xs font-bold text-chalk/80 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Қайта қою</span>
              </button>
            </div>
          </div>

          {/* Presets & Custom Sliders */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-asphalt-border bg-asphalt-surface p-5 lg:col-span-5">
            <div>
              <div className="font-mono text-xs font-bold uppercase tracking-wider text-volt">
                Сабақ режимдері (Дайын шаблондар)
              </div>
              <div className="mt-3 grid gap-2">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() =>
                      handleResetHiit(preset.work, preset.rest, preset.rounds)
                    }
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-xs font-bold transition-colors ${
                      workSec === preset.work &&
                      restSec === preset.rest &&
                      totalRounds === preset.rounds
                        ? "border-court bg-court/15 text-chalk"
                        : "border-asphalt-border bg-asphalt text-chalk/75 hover:border-chalk/30"
                    }`}
                  >
                    <span>{preset.label}</span>
                    <span className="font-mono text-volt">Таңдау →</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 border-t border-asphalt-border pt-4">
              <div>
                <div className="mb-1 flex justify-between font-mono text-xs">
                  <span className="text-chalk/75">Жұмыс уақыты:</span>
                  <span className="font-bold text-court">{workSec} сек</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={90}
                  step={5}
                  value={workSec}
                  onChange={(e) =>
                    handleResetHiit(Number(e.target.value), restSec, totalRounds)
                  }
                  className="w-full accent-[#FF5500]"
                />
              </div>

              <div>
                <div className="mb-1 flex justify-between font-mono text-xs">
                  <span className="text-chalk/75">Демалыс уақыты:</span>
                  <span className="font-bold text-volt">{restSec} сек</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={60}
                  step={5}
                  value={restSec}
                  onChange={(e) =>
                    handleResetHiit(workSec, Number(e.target.value), totalRounds)
                  }
                  className="w-full accent-[#C8FF00]"
                />
              </div>

              <div>
                <div className="mb-1 flex justify-between font-mono text-xs">
                  <span className="text-chalk/75">Шеңбер / Айналым саны:</span>
                  <span className="font-bold text-chalk">{totalRounds}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={12}
                  step={1}
                  value={totalRounds}
                  onChange={(e) =>
                    handleResetHiit(workSec, restSec, Number(e.target.value))
                  }
                  className="w-full accent-[#FF5500]"
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Stopwatch Mode */
        <div className="rounded-2xl border border-asphalt-border bg-asphalt-surface p-6 sm:p-8">
          <div className="flex flex-col items-center text-center">
            <span className="rounded-full border border-volt/30 bg-volt/10 px-3 py-1 font-mono text-xs font-bold text-volt uppercase">
              Жүгіру және норматив секундомері
            </span>
            <div className="my-5 font-mono text-5xl font-black tracking-tight text-chalk scoreboard-glow sm:text-6xl">
              {formatStopwatch(swMs)}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (!swRunning && soundOn) playBeep(880, 180, "square");
                  setSwRunning((prev) => !prev);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-court px-6 py-3 font-display text-sm font-bold text-white uppercase hover:bg-court-hover"
              >
                {swRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                <span>{swRunning ? "Тоқтату" : "Іске қосу"}</span>
              </button>

              <button
                type="button"
                disabled={!swRunning && swMs === 0}
                onClick={() => setLaps((prev) => [swMs, ...prev])}
                className="inline-flex items-center gap-2 rounded-xl border border-volt/50 bg-volt/10 px-5 py-3 font-mono text-xs font-bold text-volt hover:bg-volt hover:text-asphalt disabled:opacity-40"
              >
                <Flag className="h-4 w-4" />
                <span>Мәре / Айналым тіркеу</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSwRunning(false);
                  setSwMs(0);
                  setLaps([]);
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-asphalt-border bg-asphalt-elevated px-5 py-3 font-mono text-xs font-bold text-chalk/80 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Тазалау</span>
              </button>
            </div>
          </div>

          {laps.length > 0 && (
            <div className="mt-6 grid gap-2 border-t border-asphalt-border pt-4 sm:grid-cols-3">
              {laps.map((lapMs, idx) => (
                <div
                  key={`${lapMs}-${idx}`}
                  className="flex items-center justify-between rounded-xl border border-asphalt-border bg-asphalt px-4 py-2.5 font-mono text-xs"
                >
                  <span className="text-chalk/60">
                    Нәтиже #{laps.length - idx}
                  </span>
                  <span className="font-bold text-volt">
                    {formatStopwatch(lapMs)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
