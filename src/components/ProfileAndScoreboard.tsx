"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  UserCheck,
  School,
  Trophy,
  Quote,
  CheckCircle2,
  Medal,
  Calendar,
} from "lucide-react";
import { ACHIEVEMENTS, CANDIDATE_PROFILE } from "@/data/portfolio-content";
import { CourtBackdrop } from "./CourtBackdrop";

export function ProfileAndScoreboard() {
  const [yearFilter, setYearFilter] = useState<"all" | "2026" | "2025">("all");

  const filteredAchievements = ACHIEVEMENTS.filter((item) =>
    yearFilter === "all" ? true : item.year === yearFilter
  );

  return (
    <section
      id="profile"
      className="relative overflow-hidden bg-chalk tactical-grid-chalk py-16 text-asphalt sm:py-24"
    >
      <CourtBackdrop variant="chalk" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-chalk-border pb-6 md:flex-row md:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-md bg-asphalt px-3 py-1 font-mono text-xs font-bold tracking-wider text-volt uppercase">
              <span>01 • Машықкер визиткасы</span>
            </div>
            <h2 className="font-display text-3xl font-black tracking-tight text-asphalt uppercase sm:text-5xl">
              Мен туралы және Тәжірибе
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-asphalt/75">
            Ж. Мусин атындағы колледж түлегінің кәсіби бейнесі, практика базасы
            және 2025–2026 жылдардағы спорттық жетістіктер таблосы.
          </p>
        </div>

        {/* About & Practice Card Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Bio + School Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            {/* Pedagogical Credo Box */}
            <div className="relative rounded-2xl border border-chalk-border bg-chalk-card p-6 shadow-card sm:p-7">
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-court">
                  <UserCheck className="h-4 w-4" />
                  Мен туралы
                </span>
                <Quote className="h-6 w-6 text-court/30" />
              </div>

              <p className="text-base leading-relaxed text-asphalt/90">
                «{CANDIDATE_PROFILE.aboutQuote}»
              </p>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-chalk-border pt-4">
                {["Жауапкершілік", "Еңбекқорлық", "Ізденімпаздық", "Мақсаткерлік"].map(
                  (trait) => (
                    <span
                      key={trait}
                      className="rounded-md border border-chalk-border bg-chalk px-2.5 py-1 text-xs font-semibold text-asphalt"
                    >
                      #{trait}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Practice School Card */}
            <div className="rounded-2xl border border-asphalt bg-asphalt p-6 text-chalk shadow-tactical">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-court text-white">
                  <School className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-volt">
                    Практика өту орны
                  </div>
                  <h3 className="mt-1 font-display text-xl font-bold text-chalk">
                    {CANDIDATE_PROFILE.practiceSchool}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-chalk/75">
                    {CANDIDATE_PROFILE.practiceType}
                  </p>
                </div>
              </div>

              {/* Competencies progress bars */}
              <div className="mt-6 space-y-3 border-t border-asphalt-border pt-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-chalk/60">
                  Кәсіби құзыреттілік бейіні
                </div>
                {CANDIDATE_PROFILE.competencies.map((comp) => (
                  <div key={comp.label}>
                    <div className="mb-1 flex justify-between text-xs font-semibold">
                      <span className="text-chalk/90">{comp.label}</span>
                      <span className="font-mono text-volt">{comp.level}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-asphalt-elevated">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-court to-volt"
                        style={{ width: `${comp.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: 4 Practice Methodology Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {CANDIDATE_PROFILE.practiceHighlights.map((item, idx) => (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group flex flex-col justify-between rounded-2xl border border-chalk-border bg-chalk-card p-6 shadow-card transition-all hover:-translate-y-1 hover:border-court/50"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-2xl font-black text-court/80">
                      {item.index}
                    </span>
                    <CheckCircle2 className="h-5 w-5 text-asphalt/30 transition-colors group-hover:text-court" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-asphalt">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-asphalt/75">
                    {item.text}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-chalk-border pt-3 font-mono text-[11px] font-semibold text-asphalt/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-court" />
                  <span>ТӘЖІРИБЕ ЖӘНЕ ӘДІСТЕМЕ</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Scoreboard Block: Жетістіктерім */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mt-14 overflow-hidden rounded-3xl border border-asphalt-border bg-asphalt p-6 text-chalk shadow-tactical sm:p-8 lg:p-10"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-asphalt-border pb-6 lg:flex-row lg:items-center">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-md border border-volt/30 bg-volt/10 px-3 py-1 font-mono text-xs font-bold text-volt uppercase">
                <Trophy className="h-3.5 w-3.5" />
                <span>Спорттық табло • Scoreboard</span>
              </div>
              <h3 className="font-display text-2xl font-black tracking-wide text-chalk uppercase sm:text-4xl">
                Жетістіктерім (2025–2026 жж.)
              </h3>
            </div>

            {/* Scoreboard Year Filter + Medal Tally */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-3 rounded-xl border border-asphalt-border bg-asphalt-surface px-4 py-2 font-mono text-xs">
                <span className="text-volt">🥇 ×2</span>
                <span className="text-chalk/40">|</span>
                <span className="text-chalk">🥈 ×2</span>
                <span className="text-chalk/40">|</span>
                <span className="text-court">🥉 ×1</span>
              </div>

              <div className="inline-flex rounded-xl border border-asphalt-border bg-asphalt-surface p-1">
                {(["all", "2026", "2025"] as const).map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setYearFilter(yr)}
                    className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-bold transition-colors ${
                      yearFilter === yr
                        ? "bg-court text-white"
                        : "text-chalk/70 hover:text-chalk"
                    }`}
                  >
                    {yr === "all" ? "Барлығы" : `${yr} ж.`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Scoreboard Rows */}
          <div className="mt-6 divide-y divide-asphalt-border">
            {filteredAchievements.map((ach, idx) => (
              <div
                key={ach.id}
                className="group flex flex-col justify-between gap-4 py-4 transition-colors hover:bg-asphalt-surface/60 sm:flex-row sm:items-center sm:rounded-xl sm:px-4"
              >
                <div className="flex items-start gap-4 sm:items-center">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-asphalt-border bg-asphalt-elevated font-mono text-2xl">
                    {ach.medal}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-chalk/60">
                      <span className="inline-flex items-center gap-1 rounded bg-asphalt-elevated px-2 py-0.5 font-bold text-volt">
                        <Calendar className="h-3 w-3" />
                        {ach.year} ж.
                      </span>
                      <span>•</span>
                      <span>{ach.category}</span>
                      <span className="hidden text-chalk/30 sm:inline">
                        #{String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h4 className="mt-1 font-display text-base font-bold text-chalk sm:text-lg">
                      {ach.title}
                    </h4>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 font-mono text-xs font-extrabold uppercase tracking-wider scoreboard-glow ${
                      ach.rank === 1
                        ? "border-volt/50 bg-volt/15 text-volt"
                        : ach.rank === 2
                          ? "border-chalk/30 bg-chalk/10 text-chalk"
                          : "border-court/50 bg-court/15 text-court"
                    }`}
                  >
                    <Medal className="h-3.5 w-3.5" />
                    {ach.place}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
