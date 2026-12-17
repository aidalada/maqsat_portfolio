"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  TrendingUp,
  Compass,
  Award,
  School,
  GraduationCap,
  ArrowUp,
} from "lucide-react";
import { CANDIDATE_PROFILE, PRACTICE_ANALYTICS } from "@/data/portfolio-content";
import { CourtBackdrop } from "./CourtBackdrop";

export function ReflectionAndFooter() {
  const maxLessons = Math.max(
    ...PRACTICE_ANALYTICS.disciplineDistribution.map((d) => d.lessons)
  );

  // Build SVG polyline points for 5-week trend
  const width = 520;
  const height = 190;
  const padX = 42;
  const padY = 24;
  const plotW = width - padX * 2;
  const plotH = height - padY * 2;

  const toPoint = (idx: number, val: number) => {
    const x =
      padX + (idx / Math.max(1, PRACTICE_ANALYTICS.progressTrend.length - 1)) * plotW;
    const minVal = 65;
    const maxVal = 100;
    const y = padY + plotH - ((val - minVal) / (maxVal - minVal)) * plotH;
    return { x, y };
  };

  const engagementPts = PRACTICE_ANALYTICS.progressTrend.map((d, i) =>
    toPoint(i, d.engagement)
  );
  const normPts = PRACTICE_ANALYTICS.progressTrend.map((d, i) =>
    toPoint(i, d.normPass)
  );

  const toPathStr = (pts: { x: number; y: number }[]) =>
    pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

  return (
    <>
      <section
        id="reflection"
        className="relative overflow-hidden bg-asphalt tactical-grid-dark py-16 text-chalk sm:py-24"
      >
        <CourtBackdrop variant="dark" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-asphalt-border pb-6 md:flex-row md:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-md border border-volt/40 bg-volt/10 px-3 py-1 font-mono text-xs font-bold tracking-wider text-volt uppercase">
                <BarChart3 className="h-3.5 w-3.5" />
                <span>06 • Практика қорытындысы және Рефлексия</span>
              </div>
              <h2 className="font-display text-3xl font-black tracking-tight text-chalk uppercase sm:text-5xl">
                Педагогикалық талдау және Нәтиже
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-chalk/75">
              №4 жалпы орта білім беретін мектептегі дипломалды практика
              көрсеткіштерінің сандық және сапалық талдауы.
            </p>
          </div>

          {/* 4 KPI Scoreboard Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRACTICE_ANALYTICS.summaryStats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="rounded-2xl border border-asphalt-border bg-asphalt-surface p-5"
              >
                <div className="font-mono text-xs uppercase tracking-wider text-chalk/60">
                  {stat.label}
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-mono text-4xl font-black text-volt scoreboard-glow">
                    {stat.value}
                  </span>
                  <span className="font-mono text-xs font-semibold text-court">
                    {stat.unit}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Data Visualizations Grid */}
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Discipline Breakdown Bars */}
            <div className="rounded-3xl border border-asphalt-border bg-asphalt-surface p-6 lg:col-span-6">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-chalk uppercase">
                  Бөлімдер бойынша сабақтар үлесі
                </h3>
                <span className="font-mono text-xs text-volt">42 сабақ</span>
              </div>

              <div className="space-y-4">
                {PRACTICE_ANALYTICS.disciplineDistribution.map((item) => (
                  <div key={item.name}>
                    <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
                      <span className="text-chalk/90">{item.name}</span>
                      <span className="font-mono text-chalk/75">
                        {item.lessons} сабақ
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-asphalt">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${(item.lessons / maxLessons) * 100}%`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 5-Week SVG Line Chart */}
            <div className="rounded-3xl border border-asphalt-border bg-asphalt-surface p-6 lg:col-span-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-volt" />
                  <h3 className="font-display text-lg font-bold text-chalk uppercase">
                    Оқушылар белсенділігінің өсу динамикасы
                  </h3>
                </div>
                <div className="flex items-center gap-4 font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-volt">
                    <span className="h-2.5 w-2.5 rounded-full bg-volt" />
                    Белсенділік (%)
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-court">
                    <span className="h-2.5 w-2.5 rounded-full bg-court" />
                    Норматив (%)
                  </span>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-asphalt-border bg-asphalt p-3">
                <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full">
                  {[70, 80, 90, 100].map((tick) => {
                    const y = padY + plotH - ((tick - 65) / 35) * plotH;
                    return (
                      <g key={tick}>
                        <line
                          x1={padX}
                          y1={y}
                          x2={width - padX}
                          y2={y}
                          stroke="rgba(255,255,255,0.08)"
                          strokeDasharray="4 4"
                        />
                        <text
                          x={8}
                          y={y + 4}
                          fill="rgba(245,244,240,0.45)"
                          fontSize="11"
                          fontFamily="monospace"
                        >
                          {tick}%
                        </text>
                      </g>
                    );
                  })}

                  <path
                    d={toPathStr(normPts)}
                    fill="none"
                    stroke="#FF5500"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d={toPathStr(engagementPts)}
                    fill="none"
                    stroke="#C8FF00"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  {PRACTICE_ANALYTICS.progressTrend.map((d, i) => {
                    const ep = engagementPts[i];
                    const np = normPts[i];
                    return (
                      <g key={d.week}>
                        <circle cx={np.x} cy={np.y} r="4.5" fill="#FF5500" />
                        <circle cx={ep.x} cy={ep.y} r="4.5" fill="#C8FF00" />
                        <text
                          x={ep.x}
                          y={height - 4}
                          textAnchor="middle"
                          fill="rgba(245,244,240,0.65)"
                          fontSize="11"
                          fontFamily="monospace"
                        >
                          {d.week}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>

          {/* 3 Reflection Cards */}
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {PRACTICE_ANALYTICS.reflections.map((ref, idx) => (
              <div
                key={ref.title}
                className="rounded-2xl border border-asphalt-border bg-asphalt-surface p-6"
              >
                <div className="mb-3 flex items-center justify-between">
                  <Compass className="h-5 w-5 text-court" />
                  <span className="font-mono text-xs font-bold text-volt">
                    0{idx + 1}
                  </span>
                </div>
                <h4 className="font-display text-lg font-bold text-chalk">
                  {ref.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-chalk/75">
                  {ref.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-asphalt-border bg-[#0D0E11] py-12 text-chalk">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-md border border-volt/30 bg-volt/10 px-3 py-1 font-mono text-[11px] font-bold text-volt uppercase">
                <Award className="h-3.5 w-3.5" />
                <span>{CANDIDATE_PROFILE.competitionTitle}</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-black uppercase text-chalk">
                {CANDIDATE_PROFILE.fullName}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-chalk/70">
                {CANDIDATE_PROFILE.moduleBadge}. Педагогикалық шеберлік,
                әдістемелік ізденіс және заманауи АКТ технологияларын біріктірген
                электронды портфолио.
              </p>
            </div>

            <div className="space-y-2.5 text-xs text-chalk/75 md:col-span-4">
              <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-court">
                Оқу орны және практика базасы
              </div>
              <div className="flex items-start gap-2">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-volt" />
                <span>{CANDIDATE_PROFILE.college}</span>
              </div>
              <div className="flex items-start gap-2">
                <School className="mt-0.5 h-4 w-4 shrink-0 text-volt" />
                <span>{CANDIDATE_PROFILE.practiceSchool}</span>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 md:col-span-3 md:items-end">
              <div className="flex flex-wrap gap-2 md:justify-end">
                {[
                  { href: "#profile", label: "Визитка" },
                  { href: "#methodics", label: "ҚМЖ/КТЖ" },
                  { href: "#lab", label: "Зертхана" },
                  { href: "#media", label: "Медиа" },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="rounded-lg border border-asphalt-border bg-asphalt-surface px-3 py-1.5 font-mono text-[11px] text-chalk/80 hover:border-volt hover:text-volt"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <a
                href="#hero"
                className="inline-flex w-fit items-center gap-2 rounded-xl bg-court px-4 py-2 font-mono text-xs font-bold text-white hover:bg-court-hover"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span>Жоғарыға оралу</span>
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-2 border-t border-asphalt-border pt-6 font-mono text-[11px] text-chalk/50 sm:flex-row">
            <span>© 2026 Тилеубай Мақсат • Дене тәрбиесі және спорт</span>
            <span>Көкшетау қаласы • Электронды портфолио жүйесі</span>
          </div>
        </div>
      </footer>
    </>
  );
}
