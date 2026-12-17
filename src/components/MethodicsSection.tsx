"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  CalendarDays,
  QrCode,
  Eye,
  Clock,
  Target,
  CheckSquare,
  Download,
  FolderOpen,
  X,
  Sparkles,
  FileSpreadsheet,
} from "lucide-react";
import {
  KMZH_TEMPLATES,
  KTZH_TEMPLATES,
  KmzhTemplate,
} from "@/data/portfolio-content";
import type { DocumentMaterial } from "@/lib/materials";
import { QrCodeModal } from "./QrCodeModal";

interface MethodicsSectionProps {
  kmzhFiles: DocumentMaterial[];
  ktzhFiles: DocumentMaterial[];
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} Б`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} КБ`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} МБ`;
}

function findMatchingFile(
  files: DocumentMaterial[],
  sportOrKeyword: string
): DocumentMaterial | undefined {
  const key = sportOrKeyword.toLowerCase();
  return files.find((f) => {
    const target = `${f.name} ${f.relativePath}`.toLowerCase();
    if (key.includes("баскет")) return target.includes("basket") || target.includes("баскет");
    if (key.includes("волей")) return target.includes("volley") || target.includes("волей");
    if (key.includes("футбол")) return target.includes("foot") || target.includes("фут");
    if (key.includes("қозғалмалы")) {
      return (
        target.includes("qozgal") ||
        target.includes("game") ||
        target.includes("ойын") ||
        target.includes("асық")
      );
    }
    if (key.includes("5-сынып") || key === "ktzh-5") return target.includes("ktzh_5") || target.includes("5_synyp");
    if (key.includes("6-сынып") || key === "ktzh-6") return target.includes("ktzh_6") || target.includes("6_synyp");
    if (key.includes("7-сынып") || key === "ktzh-7") return target.includes("ktzh_7") || target.includes("7_synyp");
    if (key.includes("8-сынып") || key === "ktzh-8") return target.includes("ktzh_8") || target.includes("8_synyp");
    return false;
  });
}

export function MethodicsSection({ kmzhFiles, ktzhFiles }: MethodicsSectionProps) {
  const [activeTab, setActiveTab] = useState<"kmzh" | "ktzh">("kmzh");
  const [activeKtzhId, setActiveKtzhId] = useState<string>(KTZH_TEMPLATES[0].id);
  const [selectedKmzh, setSelectedKmzh] = useState<KmzhTemplate | null>(null);
  const [qrState, setQrState] = useState<{
    open: boolean;
    title: string;
    subtitle: string;
    url: string;
  }>({
    open: false,
    title: "",
    subtitle: "",
    url: "",
  });

  // Deep-link support when scanning a QR code (?kmzh=kmzh-basketball or ?ktzh=ktzh-5)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const kmzhId = params.get("kmzh");
    const ktzhId = params.get("ktzh");

    if (kmzhId) {
      const found = KMZH_TEMPLATES.find((t) => t.id === kmzhId);
      if (found) {
        setActiveTab("kmzh");
        setSelectedKmzh(found);
      }
    } else if (ktzhId) {
      const found = KTZH_TEMPLATES.find((t) => t.id === ktzhId);
      if (found) {
        setActiveTab("ktzh");
        setActiveKtzhId(found.id);
      }
    }
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedKmzh(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openQrModal = (title: string, subtitle: string, url: string) => {
    setQrState({ open: true, title, subtitle, url });
  };

  return (
    <section
      id="methodics"
      className="relative bg-chalk py-16 text-asphalt sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-chalk-border pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-md bg-court px-3 py-1 font-mono text-xs font-bold tracking-wider text-white uppercase">
              <span>02 • Әдістемелік қоржын</span>
            </div>
            <h2 className="font-display text-3xl font-black tracking-tight text-asphalt uppercase sm:text-5xl">
              Қысқа мерзімді және Күнтізбелік жоспарлар
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-asphalt/75">
              Дипломалды практика кезеңіндегі оқу мақсаттары, бағалау
              критерийлері, сабақ кезеңдері және әр жоспарға лезде QR-код
              генерациялау жүйесі.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="inline-flex flex-wrap rounded-2xl border border-chalk-border bg-chalk-muted p-1.5">
            <button
              type="button"
              onClick={() => setActiveTab("kmzh")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wide transition-all sm:text-sm ${
                activeTab === "kmzh"
                  ? "bg-asphalt text-volt shadow-md"
                  : "text-asphalt/75 hover:text-asphalt"
              }`}
            >
              <FileText className="h-4 w-4" />
              <span>Қысқа мерзімді жоспарлар (ҚМЖ)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("ktzh")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wide transition-all sm:text-sm ${
                activeTab === "ktzh"
                  ? "bg-asphalt text-volt shadow-md"
                  : "text-asphalt/75 hover:text-asphalt"
              }`}
            >
              <CalendarDays className="h-4 w-4" />
              <span>Күнтізбелік-тақырыптық жоспар (КТЖ)</span>
            </button>
          </div>
        </div>

        {/* KMZH TAB */}
        {activeTab === "kmzh" && (
          <div className="space-y-8">
            {/* Real Scanned Files in ./materials/kmzh */}
            {kmzhFiles.length > 0 ? (
              <div className="rounded-2xl border border-asphalt/20 bg-asphalt p-5 text-chalk shadow-tactical sm:p-6">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <FolderOpen className="h-5 w-5 text-volt" />
                    <h3 className="font-display text-lg font-bold uppercase">
                      Жүктелген ҚМЖ құжаттары ({kmzhFiles.length})
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-volt">
                    ./materials/kmzh
                  </span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {kmzhFiles.map((file) => (
                    <div
                      key={file.id}
                      className="flex flex-col justify-between rounded-xl border border-asphalt-border bg-asphalt-surface p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded bg-court px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                            {file.formatLabel}
                          </span>
                          <span className="font-mono text-[11px] text-chalk/55">
                            {formatBytes(file.sizeBytes)}
                          </span>
                        </div>
                        <div className="mt-2.5 font-display text-sm font-bold text-chalk">
                          {file.title}
                        </div>
                      </div>
                      <div className="mt-4 flex items-center gap-2">
                        <a
                          href={`${file.url}?download=1`}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-volt px-3 py-2 font-mono text-xs font-bold text-asphalt hover:bg-volt-hover"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Жүктеу</span>
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            openQrModal(
                              file.title,
                              `${file.formatLabel} құжатына тікелей сілтеме`,
                              file.url
                            )
                          }
                          className="inline-flex items-center justify-center rounded-lg border border-asphalt-border bg-asphalt-elevated p-2 text-chalk hover:border-volt hover:text-volt"
                          aria-label="QR-код арқылы ашу"
                        >
                          <QrCode className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-court/45 bg-court/5 p-5 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-court/15 text-court">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display text-sm font-bold text-asphalt">
                      ҚМЖ құжаттар папкасы автоматты синхрондауға дайын
                    </div>
                    <p className="mt-0.5 text-xs text-asphalt/70">
                      Төмендегі 4 үлгілік сабақ жоспарының интерактивті құрылымын
                      қарап шығуға болады. Нақты{" "}
                      <code className="rounded bg-chalk-muted px-1.5 py-0.5 font-mono text-[11px]">
                        .pdf / .docx
                      </code>{" "}
                      файлдары{" "}
                      <code className="rounded bg-chalk-muted px-1.5 py-0.5 font-mono text-[11px]">
                        ./materials/kmzh
                      </code>{" "}
                      бумасына қосылған бойда автоматты түрде көрінеді.
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-asphalt/15 bg-white px-3 py-1 font-mono text-[11px] font-bold text-court">
                  Құжат жүктелуде / Дайындалу үстінде
                </span>
              </div>
            )}

            {/* 4 Interactive KMZH Lesson Template Cards */}
            <div className="grid gap-6 md:grid-cols-2">
              {KMZH_TEMPLATES.map((plan, idx) => {
                const matchedFile = findMatchingFile(kmzhFiles, plan.sport);
                return (
                  <motion.article
                    key={plan.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="flex flex-col justify-between rounded-3xl border border-chalk-border bg-chalk-card p-6 shadow-card transition-all hover:border-court/50"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="rounded-lg bg-asphalt px-3 py-1 font-display text-xs font-bold text-volt uppercase">
                            {plan.sport}
                          </span>
                          <span className="rounded-lg bg-chalk px-2.5 py-1 font-mono text-xs font-semibold text-asphalt">
                            {plan.grade}
                          </span>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-bold ${
                            matchedFile
                              ? "bg-emerald-100 text-emerald-800"
                              : "border border-court/30 bg-court/10 text-court"
                          }`}
                        >
                          {matchedFile
                            ? `Файл тіркелген (${matchedFile.formatLabel})`
                            : "Файл қосуға дайын"}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-extrabold leading-snug text-asphalt">
                        {plan.topic}
                      </h3>

                      <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-asphalt/65">
                        <span className="inline-flex items-center gap-1.5 font-mono">
                          <Clock className="h-3.5 w-3.5 text-court" />
                          {plan.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Target className="h-3.5 w-3.5 text-court" />
                          {plan.unit}
                        </span>
                      </div>

                      {/* Learning Objective Preview */}
                      <div className="mt-4 rounded-xl border border-chalk-border bg-chalk p-3.5">
                        <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-asphalt/60">
                          Оқу мақсаты
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-asphalt/85">
                          {plan.learningObjectives[0]}
                        </p>
                      </div>

                      {/* Stages summary pills */}
                      <div className="mt-4 grid grid-cols-3 gap-2">
                        {plan.stages.map((st, sIdx) => (
                          <div
                            key={st.title}
                            className="rounded-lg border border-chalk-border bg-white px-2.5 py-2 text-center"
                          >
                            <div className="font-mono text-[10px] font-bold text-court">
                              {sIdx === 0 ? "БАСЫ" : sIdx === 1 ? "ОРТАСЫ" : "СОҢЫ"}
                            </div>
                            <div className="font-mono text-xs font-bold text-asphalt">
                              {st.minutes}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-chalk-border pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedKmzh(plan)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-asphalt px-4 py-2.5 font-display text-xs font-bold tracking-wide text-chalk uppercase transition-colors hover:bg-court hover:text-white"
                      >
                        <Eye className="h-4 w-4" />
                        <span>Сабақ құрылымын ашу</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          openQrModal(
                            `${plan.sport} — ҚМЖ (${plan.grade})`,
                            plan.topic,
                            matchedFile ? matchedFile.url : `/?kmzh=${plan.id}#methodics`
                          )
                        }
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-asphalt/20 bg-chalk px-3.5 py-2.5 font-mono text-xs font-bold text-asphalt transition-colors hover:border-court hover:bg-court/10 hover:text-court"
                      >
                        <QrCode className="h-4 w-4" />
                        <span>QR-код арқылы ашу</span>
                      </button>

                      {matchedFile && (
                        <a
                          href={`${matchedFile.url}?download=1`}
                          className="inline-flex items-center justify-center rounded-xl bg-volt p-2.5 text-asphalt transition-colors hover:bg-volt-hover"
                          title="Құжатты жүктеу"
                          aria-label="Құжатты жүктеу"
                        >
                          <Download className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}

        {/* KTZH TAB */}
        {activeTab === "ktzh" && (() => {
          const activeKtzh =
            KTZH_TEMPLATES.find((k) => k.id === activeKtzhId) ?? KTZH_TEMPLATES[0];
          const matchedActiveKtzh = findMatchingFile(ktzhFiles, activeKtzh.id);

          return (
            <div className="space-y-8">
              {/* Grade Selector Bar */}
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-chalk-border bg-chalk-card p-5 shadow-card lg:flex-row lg:items-center">
                <div>
                  <div className="font-mono text-xs font-bold uppercase tracking-wider text-court">
                    {activeKtzh.academicYear} • Аптасына {activeKtzh.weeklyHours} сағат • Жылына {activeKtzh.totalHours} сағат
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-black text-asphalt">
                    {activeKtzh.title}
                  </h3>
                  <p className="mt-1 text-xs text-asphalt/70">
                    {activeKtzh.normativeBase}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-chalk-border bg-chalk p-1.5">
                  {KTZH_TEMPLATES.map((ktzh) => (
                    <button
                      key={ktzh.id}
                      type="button"
                      onClick={() => setActiveKtzhId(ktzh.id)}
                      className={`rounded-lg px-4 py-2 font-mono text-xs font-bold transition-colors ${
                        activeKtzh.id === ktzh.id
                          ? "bg-asphalt text-volt shadow-sm"
                          : "text-asphalt/75 hover:bg-white hover:text-asphalt"
                      }`}
                    >
                      {ktzh.gradeLabel}
                    </button>
                  ))}
                </div>
              </div>

              {/* Full Interactive 4-Quarter Table */}
              <div className="overflow-hidden rounded-3xl border border-chalk-border bg-chalk-card shadow-card">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-chalk-border bg-asphalt px-6 py-4 text-chalk">
                  <div className="space-y-0.5 text-xs">
                    <div>
                      <span className="font-mono text-chalk/60">Пәні:</span>{" "}
                      <strong className="text-volt">Дене шынықтыру</strong> •{" "}
                      <span className="font-mono text-chalk/60">Мұғалім (машықкер):</span>{" "}
                      <strong>{activeKtzh.teacher}</strong>
                    </div>
                    <div className="text-chalk/75">
                      {activeKtzh.school}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {matchedActiveKtzh && (
                      <a
                        href={`${matchedActiveKtzh.url}?download=1`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-volt px-4 py-2 font-mono text-xs font-bold text-asphalt hover:bg-volt-hover"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Жүктеу ({matchedActiveKtzh.formatLabel})</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        openQrModal(
                          activeKtzh.title,
                          `${activeKtzh.academicYear} • ${activeKtzh.totalHours} сағат`,
                          matchedActiveKtzh
                            ? matchedActiveKtzh.url
                            : `/?ktzh=${activeKtzh.id}#methodics`
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-asphalt-border bg-asphalt-surface px-3.5 py-2 font-mono text-xs font-bold text-chalk hover:border-volt hover:text-volt"
                    >
                      <QrCode className="h-3.5 w-3.5" />
                      <span>QR-код</span>
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[680px] text-left text-xs">
                    <thead className="border-b border-chalk-border bg-chalk text-asphalt/75">
                      <tr>
                        <th className="w-14 px-4 py-3 font-mono font-bold uppercase">№</th>
                        <th className="w-64 px-4 py-3 font-mono font-bold uppercase">Тоқсан / Бөлім</th>
                        <th className="px-4 py-3 font-mono font-bold uppercase">Сабақ тақырыптарының мазмұны</th>
                        <th className="w-28 px-4 py-3 text-right font-mono font-bold uppercase">Сағат саны</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-chalk-border">
                      {activeKtzh.quarters.map((q) => (
                        <React.Fragment key={q.quarterTitle}>
                          <tr className="bg-chalk-muted/75">
                            <td
                              colSpan={3}
                              className="px-4 py-2.5 font-display text-sm font-extrabold text-asphalt"
                            >
                              {q.quarterTitle}
                            </td>
                            <td className="px-4 py-2.5 text-right font-mono text-xs font-black text-court">
                              {q.quarterHours} сағат
                            </td>
                          </tr>
                          {q.rows.map((row) => (
                            <tr key={`${q.quarterTitle}-${row.num}`} className="hover:bg-chalk/60">
                              <td className="px-4 py-3.5 font-mono font-bold text-asphalt/60">
                                {String(row.num).padStart(2, "0")}
                              </td>
                              <td className="px-4 py-3.5 font-display text-sm font-bold text-asphalt">
                                {row.sectionName}
                              </td>
                              <td className="px-4 py-3.5 leading-relaxed text-asphalt/80">
                                {row.topics}
                              </td>
                              <td className="px-4 py-3.5 text-right font-mono text-sm font-extrabold text-asphalt">
                                {row.hours}
                              </td>
                            </tr>
                          ))}
                        </React.Fragment>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-t-2 border-asphalt bg-asphalt text-chalk">
                        <td colSpan={3} className="px-4 py-3.5 font-display text-sm font-bold uppercase">
                          Жалпы жылдық жүктеме
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono text-base font-black text-volt">
                          {activeKtzh.totalHours} сағат
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                <div className="border-t border-chalk-border bg-chalk p-4 text-xs leading-relaxed text-asphalt/70">
                  <strong className="text-asphalt">Ескертпе:</strong> {activeKtzh.note}
                </div>
              </div>

              {/* Real Scanned Files in ./materials/ktzh */}
              {ktzhFiles.length > 0 && (
                <div className="rounded-2xl border border-asphalt/20 bg-asphalt p-5 text-chalk shadow-tactical sm:p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <FileSpreadsheet className="h-5 w-5 text-volt" />
                      <h3 className="font-display text-lg font-bold uppercase">
                        Жүктелген КТЖ құжаттары ({ktzhFiles.length})
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-volt">
                      ./materials/ktzh
                    </span>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {ktzhFiles.map((file) => (
                      <div
                        key={file.id}
                        className="flex flex-col justify-between rounded-xl border border-asphalt-border bg-asphalt-surface p-4"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="rounded bg-court px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                              {file.formatLabel}
                            </span>
                            <span className="font-mono text-[11px] text-chalk/55">
                              {formatBytes(file.sizeBytes)}
                            </span>
                          </div>
                          <div className="mt-2 font-display text-sm font-bold text-chalk">
                            {file.title}
                          </div>
                        </div>
                        <div className="mt-4 flex items-center gap-2">
                          <a
                            href={`${file.url}?download=1`}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-volt px-3 py-2 font-mono text-xs font-bold text-asphalt hover:bg-volt-hover"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>Жүктеу</span>
                          </a>
                          <button
                            type="button"
                            onClick={() =>
                              openQrModal(
                                file.title,
                                `${file.formatLabel} күнтізбелік жоспары`,
                                file.url
                              )
                            }
                            className="rounded-lg border border-asphalt-border bg-asphalt-elevated p-2 text-chalk hover:text-volt"
                            aria-label="QR-код арқылы ашу"
                          >
                            <QrCode className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })()}
      </div>

      {/* KMZH Preview Modal */}
      {selectedKmzh && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-asphalt/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedKmzh(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-chalk-border bg-chalk p-6 text-asphalt shadow-tactical sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedKmzh(null)}
              className="sticky float-right top-0 flex h-9 w-9 items-center justify-center rounded-lg border border-chalk-border bg-white text-asphalt hover:border-court hover:text-court"
              aria-label="Модальді жабу"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-asphalt px-3 py-1 font-display text-xs font-bold text-volt uppercase">
                ҚМЖ • {selectedKmzh.sport}
              </span>
              <span className="rounded-lg bg-white px-2.5 py-1 font-mono text-xs font-bold text-asphalt">
                {selectedKmzh.grade} • {selectedKmzh.duration}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-black text-asphalt">
              {selectedKmzh.topic}
            </h3>
            <p className="mt-1 text-xs font-semibold text-asphalt/65">
              Бөлім: {selectedKmzh.unit} • Мектеп: №4 жалпы орта білім беретін мектеп
            </p>

            {/* Objectives & Criteria */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-chalk-border bg-white p-4">
                <div className="mb-2 flex items-center gap-2 font-mono text-xs font-bold uppercase text-court">
                  <Target className="h-4 w-4" />
                  <span>Оқу мақсаттары</span>
                </div>
                <ul className="space-y-1.5 text-xs leading-relaxed text-asphalt/85">
                  {selectedKmzh.learningObjectives.map((obj) => (
                    <li key={obj}>• {obj}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-chalk-border bg-white p-4">
                <div className="mb-2 flex items-center gap-2 font-mono text-xs font-bold uppercase text-court">
                  <CheckSquare className="h-4 w-4" />
                  <span>Бағалау критерийлері</span>
                </div>
                <ul className="space-y-1.5 text-xs leading-relaxed text-asphalt/85">
                  {selectedKmzh.assessmentCriteria.map((cr) => (
                    <li key={cr}>✓ {cr}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 3 Lesson Stages */}
            <div className="mt-6 space-y-3">
              <div className="font-mono text-xs font-bold uppercase tracking-wider text-asphalt/70">
                Сабақ барысы (Құрылымдық кезеңдер)
              </div>
              {selectedKmzh.stages.map((stage) => (
                <div
                  key={stage.title}
                  className="rounded-2xl border border-chalk-border bg-white p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-base font-bold text-asphalt">
                      {stage.title}
                    </h4>
                    <span className="rounded-md bg-asphalt px-2.5 py-0.5 font-mono text-xs font-bold text-volt">
                      {stage.minutes}
                    </span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-asphalt/80">
                    {stage.activities.map((act) => (
                      <li key={act}>— {act}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Footer note inside modal */}
            <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-dashed border-court/40 bg-court/5 p-4 sm:flex-row sm:items-center">
              <div className="text-xs text-asphalt/75">
                <strong className="text-asphalt">Файл қосу жолы:</strong>{" "}
                <code className="font-mono text-[11px]">
                  {selectedKmzh.expectedFilenameHint}
                </code>
              </div>
              <button
                type="button"
                onClick={() =>
                  openQrModal(
                    `${selectedKmzh.sport} — ҚМЖ`,
                    selectedKmzh.topic,
                    `/?kmzh=${selectedKmzh.id}#methodics`
                  )
                }
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-asphalt px-4 py-2 font-mono text-xs font-bold text-volt hover:bg-court hover:text-white"
              >
                <QrCode className="h-4 w-4" />
                <span>QR-код жасау</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Live QR Code Generator Modal */}
      <QrCodeModal
        isOpen={qrState.open}
        onClose={() => setQrState((prev) => ({ ...prev, open: false }))}
        title={qrState.title}
        subtitle={qrState.subtitle}
        targetUrl={qrState.url}
      />
    </section>
  );
}
