"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Layers,
  Eye,
  Download,
  X,
  ClipboardList,
  Cpu,
  LayoutGrid,
  HelpCircle,
  Timer,
  FolderOpen,
} from "lucide-react";
import {
  AgeGroup,
  DIDACTIC_TEMPLATES,
  DidacticTemplate,
} from "@/data/portfolio-content";
import type { DocumentMaterial } from "@/lib/materials";
import { TacticalBoard } from "./TacticalBoard";
import { SportsQuiz } from "./SportsQuiz";
import { WorkoutTimer } from "./WorkoutTimer";
import { CourtBackdrop } from "./CourtBackdrop";

interface DidacticsAndLabSectionProps {
  didacticFiles: DocumentMaterial[];
}

type AgeFilter = "Барлығы" | AgeGroup;
type LabTab = "board" | "quiz" | "timer";

export function DidacticsAndLabSection({
  didacticFiles,
}: DidacticsAndLabSectionProps) {
  const [ageFilter, setAgeFilter] = useState<AgeFilter>("Барлығы");
  const [selectedDidactic, setSelectedDidactic] =
    useState<DidacticTemplate | null>(null);
  const [labTab, setLabTab] = useState<LabTab>("board");

  const filteredDidactics = DIDACTIC_TEMPLATES.filter((item) =>
    ageFilter === "Барлығы" ? true : item.ageGroup === ageFilter
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedDidactic(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="lab" className="relative">
      {/* PART A: Light Chalk Didactic Materials Block */}
      <div className="bg-chalk-muted/65 py-16 text-asphalt sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 border-b border-chalk-border pb-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-md bg-asphalt px-3 py-1 font-mono text-xs font-bold tracking-wider text-volt uppercase">
                <Layers className="h-3.5 w-3.5" />
                <span>03 • Дидактикалық материалдар</span>
              </div>
              <h2 className="font-display text-3xl font-black tracking-tight text-asphalt uppercase sm:text-5xl">
                Жас ерекшелігіне сай тапсырмалар
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-asphalt/75">
                5–6, 7–8 және 9–11 сынып оқушыларына арналған карточка-тапсырмалар,
                дене дайындығы нормативтері, қозғалмалы ойындар мен қауіпсіздік
                нұсқаулықтары.
              </p>
            </div>

            {/* Age Filter */}
            <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-chalk-border bg-white p-1.5">
              {(["Барлығы", "5–6 сынып", "7–8 сынып", "9–11 сынып"] as const).map(
                (age) => (
                  <button
                    key={age}
                    type="button"
                    onClick={() => setAgeFilter(age)}
                    className={`rounded-xl px-3.5 py-2 font-mono text-xs font-bold transition-colors ${
                      ageFilter === age
                        ? "bg-court text-white"
                        : "text-asphalt/75 hover:bg-chalk hover:text-asphalt"
                    }`}
                  >
                    {age}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Real Scanned Files in ./materials/didactics */}
          {didacticFiles.length > 0 ? (
            <div className="mb-8 rounded-2xl border border-asphalt/20 bg-asphalt p-5 text-chalk shadow-tactical">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2 font-display text-base font-bold uppercase">
                  <FolderOpen className="h-5 w-5 text-volt" />
                  <span>Жүктелген дидактикалық файлдар ({didacticFiles.length})</span>
                </div>
                <span className="font-mono text-xs text-volt">
                  ./materials/didactics
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {didacticFiles.map((file) => (
                  <div
                    key={file.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-asphalt-border bg-asphalt-surface p-3.5"
                  >
                    <div className="min-w-0">
                      <span className="rounded bg-court px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                        {file.formatLabel}
                      </span>
                      <div className="mt-1 truncate text-sm font-bold text-chalk">
                        {file.title}
                      </div>
                    </div>
                    <a
                      href={`${file.url}?download=1`}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-volt px-3 py-2 font-mono text-xs font-bold text-asphalt hover:bg-volt-hover"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Жүктеу</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="mb-8 flex flex-col items-start justify-between gap-3 rounded-2xl border border-dashed border-court/45 bg-white/80 p-4 sm:flex-row sm:items-center">
              <div className="text-xs text-asphalt/75">
                <strong className="font-bold text-asphalt">
                  Дидактикалық жинақ:
                </strong>{" "}
                Дайын PDF/DOCX/XLSX карточкаларын{" "}
                <code className="rounded bg-chalk px-1.5 py-0.5 font-mono text-[11px]">
                  ./materials/didactics
                </code>{" "}
                бумасына салғанда олар осы жерде автоматты түрде ашылады.
              </div>
              <span className="shrink-0 rounded-full border border-court/30 bg-court/10 px-3 py-1 font-mono text-[11px] font-bold text-court">
                Құжат жүктелуде / Дайындалу үстінде
              </span>
            </div>
          )}

          {/* Didactic Cards Grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDidactics.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="flex flex-col justify-between rounded-2xl border border-chalk-border bg-white p-5 shadow-card transition-all hover:-translate-y-1 hover:border-court/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-asphalt px-2.5 py-1 font-mono text-[11px] font-bold text-volt">
                      {item.ageGroup}
                    </span>
                    <span className="rounded-md bg-chalk px-2.5 py-1 font-mono text-[11px] font-semibold text-court">
                      {item.type}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-lg font-extrabold leading-snug text-asphalt">
                    {item.title}
                  </h3>
                  <div className="mt-1 font-mono text-[11px] text-asphalt/55">
                    {item.sport}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-asphalt/75">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-chalk-border pt-3.5">
                  <span className="font-mono text-[10px] font-bold text-emerald-700">
                    Дайын • Қолдануға болады
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedDidactic(item)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-asphalt px-3.5 py-2 font-display text-xs font-bold text-chalk uppercase transition-colors hover:bg-court hover:text-white"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Карточканы ашу</span>
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* PART B: Dark Interactive Sports IT Lab */}
      <div className="relative overflow-hidden bg-asphalt tactical-grid-dark py-16 text-chalk sm:py-24">
        <CourtBackdrop variant="dark" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 border-b border-asphalt-border pb-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-md border border-volt/40 bg-volt/10 px-3 py-1 font-mono text-xs font-bold tracking-wider text-volt uppercase">
                <Cpu className="h-3.5 w-3.5" />
                <span>04 • Интерактивті зертхана (АКТ интеграциясы)</span>
              </div>
              <h2 className="font-display text-3xl font-black tracking-tight text-chalk uppercase sm:text-5xl">
                Мұғалімнің цифрлық IT-құралдары
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-chalk/75">
                Дене шынықтыру сабағында қолданылатын 3 интерактивті қосымша:
                тәжірибелік тактикалық тақта, оқушыларға арналған спорттық
                викторина және айналмалы жаттығу таймері.
              </p>
            </div>

            {/* Lab Switcher */}
            <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-asphalt-border bg-asphalt-surface p-1.5">
              <button
                type="button"
                onClick={() => setLabTab("board")}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wide transition-all ${
                  labTab === "board"
                    ? "bg-volt text-asphalt"
                    : "text-chalk/75 hover:text-chalk"
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
                <span>Тактикалық тақта</span>
              </button>
              <button
                type="button"
                onClick={() => setLabTab("quiz")}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wide transition-all ${
                  labTab === "quiz"
                    ? "bg-volt text-asphalt"
                    : "text-chalk/75 hover:text-chalk"
                }`}
              >
                <HelpCircle className="h-4 w-4" />
                <span>Спорттық викторина</span>
              </button>
              <button
                type="button"
                onClick={() => setLabTab("timer")}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wide transition-all ${
                  labTab === "timer"
                    ? "bg-volt text-asphalt"
                    : "text-chalk/75 hover:text-chalk"
                }`}
              >
                <Timer className="h-4 w-4" />
                <span>Табата / Секундомер</span>
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-asphalt-border bg-asphalt/80 p-4 shadow-tactical backdrop-blur-sm sm:p-6">
            {labTab === "board" && <TacticalBoard />}
            {labTab === "quiz" && <SportsQuiz />}
            {labTab === "timer" && <WorkoutTimer />}
          </div>
        </div>
      </div>

      {/* Didactic Detail Modal */}
      {selectedDidactic && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-asphalt/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedDidactic(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-chalk-border bg-chalk p-6 text-asphalt shadow-tactical sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedDidactic(null)}
              className="sticky float-right top-0 flex h-9 w-9 items-center justify-center rounded-lg border border-chalk-border bg-white text-asphalt hover:border-court hover:text-court"
              aria-label="Жабу"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-asphalt px-3 py-1 font-mono text-xs font-bold text-volt">
                {selectedDidactic.ageGroup}
              </span>
              <span className="rounded-lg bg-court/15 px-3 py-1 font-mono text-xs font-bold text-court">
                {selectedDidactic.type}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-black text-asphalt">
              {selectedDidactic.title}
            </h3>
            <p className="mt-2 text-sm text-asphalt/75">
              {selectedDidactic.details.goal}
            </p>

            <div className="mt-5 rounded-2xl border border-chalk-border bg-white p-4">
              <div className="font-mono text-xs font-bold uppercase text-court">
                Қажетті құрал-жабдықтар
              </div>
              <p className="mt-1 text-xs text-asphalt/80">
                {selectedDidactic.details.inventory}
              </p>
            </div>

            <div className="mt-4 rounded-2xl border border-chalk-border bg-white p-4">
              <div className="mb-2 flex items-center gap-2 font-mono text-xs font-bold uppercase text-court">
                <ClipboardList className="h-4 w-4" />
                <span>Тапсырма мазмұны</span>
              </div>
              <ul className="space-y-1.5 text-xs leading-relaxed text-asphalt/85">
                {selectedDidactic.details.tasks.map((t) => (
                  <li key={t}>• {t}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
              {selectedDidactic.details.normsOrRules.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-chalk-border bg-white p-3"
                >
                  <div className="font-mono text-[10px] font-bold uppercase text-asphalt/55">
                    {item.label}
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-asphalt">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-dashed border-court/40 bg-court/5 p-3.5 text-xs text-asphalt/75">
              Файл қосу орны:{" "}
              <code className="font-mono text-[11px]">
                {selectedDidactic.expectedFilenameHint}
              </code>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
