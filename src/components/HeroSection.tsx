"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  ArrowDownRight,
  GraduationCap,
  MapPin,
  Sparkles,
  FileText,
  Cpu,
  Camera,
  RefreshCw,
} from "lucide-react";
import { CANDIDATE_PROFILE } from "@/data/portfolio-content";
import { CourtBackdrop } from "./CourtBackdrop";

interface HeroSectionProps {
  featuredPhotoUrl: string | null;
  secondaryPhotoUrl: string | null;
  counts: {
    photos: number;
    videos: number;
    docs: number;
  };
}

export function HeroSection({
  featuredPhotoUrl,
  secondaryPhotoUrl,
  counts,
}: HeroSectionProps) {
  const [badgeMode, setBadgeMode] = useState<"specialty" | "practice">("specialty");

  const marqueeStrip = [
    ...CANDIDATE_PROFILE.marqueeItems,
    ...CANDIDATE_PROFILE.marqueeItems,
  ];

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-asphalt tactical-grid-dark text-chalk"
    >
      <CourtBackdrop variant="dark" />

      {/* Warm court radial ambient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-court/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 h-[380px] w-[380px] rounded-full bg-volt/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 lg:px-8 lg:pb-20 lg:pt-16">
        {/* Top Competition Pill Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex flex-wrap items-center gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-volt/40 bg-volt/10 px-4 py-1.5 font-mono text-xs font-bold tracking-wider text-volt uppercase">
            <span className="h-2 w-2 animate-pulse rounded-full bg-volt" />
            {CANDIDATE_PROFILE.competitionTitle}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-asphalt-border bg-asphalt-surface px-4 py-1.5 font-mono text-xs text-chalk/80">
            {CANDIDATE_PROFILE.moduleBadge}
          </span>
        </motion.div>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <div className="mb-3 flex items-center gap-2.5 text-sm font-semibold text-court">
                <span className="inline-block h-1 w-8 rounded-full bg-court" />
                <span className="uppercase tracking-widest">
                  Болашақ дене шынықтыру педагогі
                </span>
              </div>

              <h1 className="font-display text-5xl font-black leading-[0.95] tracking-tight text-chalk uppercase sm:text-6xl lg:text-7xl">
                Тилеубай{" "}
                <span className="relative inline-block text-court">
                  Мақсат
                  <span className="absolute -bottom-1 left-0 h-1.5 w-full rounded-full bg-volt/80" />
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-chalk/80 sm:text-lg">
                <strong className="font-bold text-chalk">
                  {CANDIDATE_PROFILE.college}
                </strong>{" "}
                — {CANDIDATE_PROFILE.specialty}, {CANDIDATE_PROFILE.course}.{" "}
                <span className="text-volt/90">
                  {CANDIDATE_PROFILE.practiceSchool}
                </span>{" "}
                базасындағы дипломалды кәсіптік практиканың цифрлық есебі.
              </p>
            </motion.div>

            {/* Interactive Specialty & Practice Pass Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-7"
            >
              <button
                type="button"
                onClick={() =>
                  setBadgeMode((prev) =>
                    prev === "specialty" ? "practice" : "specialty"
                  )
                }
                className="group w-full max-w-xl rounded-2xl border border-asphalt-border bg-asphalt-surface/90 p-4 text-left transition-all hover:border-court/60 hover:bg-asphalt-elevated focus:outline-none focus:ring-2 focus:ring-volt/50"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-court/15 text-court">
                      {badgeMode === "specialty" ? (
                        <GraduationCap className="h-5 w-5" />
                      ) : (
                        <MapPin className="h-5 w-5 text-volt" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-volt">
                        <span>
                          {badgeMode === "specialty"
                            ? "МАМАНДЫҚ БЕЙДЖІ (БАСЫП АУЫСТЫРЫҢЫЗ)"
                            : "ПРАКТИКА БАЗАСЫ (БАСЫП АУЫСТЫРЫҢЫЗ)"}
                        </span>
                      </div>
                      <div className="mt-1 font-display text-base font-bold text-chalk sm:text-lg">
                        {badgeMode === "specialty"
                          ? `${CANDIDATE_PROFILE.specialty} • ${CANDIDATE_PROFILE.course}`
                          : `${CANDIDATE_PROFILE.practiceSchool} • Дипломалды практика`}
                      </div>
                      <div className="mt-0.5 text-xs text-chalk/65">
                        {badgeMode === "specialty"
                          ? CANDIDATE_PROFILE.college
                          : "Баскетбол, волейбол, футбол және қозғалмалы ойындар сабақтары"}
                      </div>
                    </div>
                  </div>
                  <RefreshCw className="h-4 w-4 shrink-0 text-chalk/45 transition-transform duration-300 group-hover:rotate-180 group-hover:text-volt" />
                </div>
              </button>
            </motion.div>

            {/* Quick Navigation Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#methodics"
                className="inline-flex items-center gap-2.5 rounded-xl bg-court px-6 py-3.5 font-display text-sm font-bold tracking-wide text-white uppercase shadow-lg shadow-court/25 transition-all hover:-translate-y-0.5 hover:bg-court-hover"
              >
                <FileText className="h-4 w-4" />
                <span>Әдістемелік қоржын (ҚМЖ / КТЖ)</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#lab"
                className="inline-flex items-center gap-2.5 rounded-xl border border-volt/50 bg-volt/10 px-6 py-3.5 font-display text-sm font-bold tracking-wide text-volt uppercase transition-all hover:-translate-y-0.5 hover:bg-volt hover:text-asphalt"
              >
                <Cpu className="h-4 w-4" />
                <span>Интерактивті зертхана</span>
              </a>
              <a
                href="#media"
                className="inline-flex items-center gap-2 rounded-xl border border-asphalt-border bg-asphalt-surface px-5 py-3.5 font-display text-sm font-semibold text-chalk/90 uppercase transition-colors hover:border-chalk/40 hover:text-white"
              >
                <Camera className="h-4 w-4 text-court" />
                <span>Медиа-күнделік</span>
              </a>
            </motion.div>

            {/* Live Portfolio Telemetry Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-9 grid grid-cols-3 gap-3 border-t border-asphalt-border pt-6 sm:max-w-lg"
            >
              <div>
                <div className="font-mono text-2xl font-bold text-volt sm:text-3xl">
                  5
                </div>
                <div className="text-xs text-chalk/65">Спорттық жүлде (2025–2026)</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-court sm:text-3xl">
                  {counts.photos + counts.videos}
                </div>
                <div className="text-xs text-chalk/65">Нақты фото және видео</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-chalk sm:text-3xl">
                  3+
                </div>
                <div className="text-xs text-chalk/65">IT-құрал (Тақта, Квиз, QR)</div>
              </div>
            </motion.div>
          </div>

          {/* Right Sports Editorial Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl border border-asphalt-border bg-asphalt-surface p-3 shadow-tactical">
              {/* Main Featured Photo Frame */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-asphalt-elevated">
                {featuredPhotoUrl ? (
                  <img
                    src={featuredPhotoUrl}
                    alt="Тилеубай Мақсат — спорттық және педагогикалық практика"
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                    <Trophy className="mb-4 h-16 w-16 text-court" />
                    <div className="font-display text-2xl font-bold uppercase text-chalk">
                      {CANDIDATE_PROFILE.fullName}
                    </div>
                    <div className="mt-2 text-sm text-chalk/65">
                      {CANDIDATE_PROFILE.specialty}
                    </div>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-asphalt via-asphalt/25 to-transparent"
                />

                {/* Top Corner Scoreboard Tag */}
                <div className="absolute left-3.5 top-3.5 flex items-center gap-2 rounded-lg border border-asphalt-border/80 bg-asphalt/85 px-3 py-1.5 backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5 text-volt" />
                  <span className="font-mono text-[11px] font-bold tracking-wider text-chalk uppercase">
                    №4 ЖОББМ • 2026
                  </span>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 rounded-xl border border-asphalt-border/90 bg-asphalt/90 p-4 backdrop-blur-md">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-court">
                        Педагогикалық ұстаным
                      </div>
                      <p className="mt-1 text-xs leading-snug text-chalk/90">
                        {CANDIDATE_PROFILE.pedagogicalMoto}
                      </p>
                    </div>
                    {secondaryPhotoUrl && (
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-volt/50">
                        <img
                          src={secondaryPhotoUrl}
                          alt="Спорттық жетістік сәті"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Sports Disciplines Marquee */}
      <div className="relative border-y border-asphalt-border bg-court py-3 text-white">
        <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
          {marqueeStrip.map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8">
              <span className="font-display text-sm font-extrabold tracking-widest uppercase sm:text-base">
                {item}
              </span>
              <span className="h-2 w-2 rotate-45 bg-volt" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
