"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, XCircle, RotateCcw, Trophy, ArrowRight, HelpCircle } from "lucide-react";
import { QUIZ_QUESTIONS } from "@/data/portfolio-content";

type QuizFilter = "Барлығы" | "Баскетбол" | "Волейбол" | "Футбол" | "Асық ату";

export function SportsQuiz() {
  const [filter, setFilter] = useState<QuizFilter>("Барлығы");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const questions = useMemo(() => {
    if (filter === "Барлығы") return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.sport === filter);
  }, [filter]);

  const currentQuestion = questions[currentIdx];

  const correctCount = useMemo(() => {
    return questions.reduce((sum, q) => {
      return sum + (answers[q.id] === q.correctIndex ? 1 : 0);
    }, 0);
  }, [answers, questions]);

  const resetQuiz = (nextFilter: QuizFilter = filter) => {
    setFilter(nextFilter);
    setCurrentIdx(0);
    setSelectedOption(null);
    setAnswers({});
    setFinished(false);
  };

  const handleSelectOption = (optIdx: number) => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(optIdx);
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optIdx }));
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const scorePercent = questions.length
    ? Math.round((correctCount / questions.length) * 100)
    : 0;

  return (
    <div className="space-y-5">
      {/* Filter Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-asphalt-border bg-asphalt-surface p-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {(["Барлығы", "Баскетбол", "Волейбол", "Футбол", "Асық ату"] as const).map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => resetQuiz(cat)}
                className={`rounded-xl px-3.5 py-2 font-display text-xs font-bold uppercase tracking-wide transition-colors ${
                  filter === cat
                    ? "bg-court text-white"
                    : "bg-asphalt-elevated text-chalk/75 hover:text-chalk"
                }`}
              >
                {cat}
              </button>
            )
          )}
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="rounded-lg border border-asphalt-border bg-asphalt px-3 py-1.5 text-volt">
            Ұпай: {correctCount} / {questions.length}
          </span>
        </div>
      </div>

      {/* Quiz Body */}
      {!finished && currentQuestion ? (
        <div className="rounded-2xl border border-asphalt-border bg-asphalt-surface p-5 sm:p-7">
          {/* Progress */}
          <div className="mb-5 flex items-center justify-between gap-4">
            <span className="rounded-md bg-volt/15 px-2.5 py-1 font-mono text-xs font-bold text-volt">
              {currentQuestion.sport}
            </span>
            <span className="font-mono text-xs text-chalk/65">
              Сұрақ {currentIdx + 1} / {questions.length}
            </span>
          </div>

          <div className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-asphalt">
            <div
              className="h-full rounded-full bg-gradient-to-r from-court to-volt transition-all duration-300"
              style={{
                width: `${((currentIdx + (selectedOption !== null ? 1 : 0)) / questions.length) * 100}%`,
              }}
            />
          </div>

          <h4 className="font-display text-lg font-bold leading-snug text-chalk sm:text-2xl">
            {currentQuestion.question}
          </h4>

          {/* Options */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQuestion.correctIndex;
              const answered = selectedOption !== null;

              let cardClasses =
                "border-asphalt-border bg-asphalt text-chalk hover:border-court/60 hover:bg-asphalt-elevated";
              if (answered) {
                if (isCorrect) {
                  cardClasses = "border-volt bg-volt/15 text-volt";
                } else if (isSelected && !isCorrect) {
                  cardClasses = "border-red-500 bg-red-500/15 text-red-300";
                } else {
                  cardClasses = "border-asphalt-border bg-asphalt/50 text-chalk/45";
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelectOption(idx)}
                  className={`flex items-center justify-between gap-3 rounded-xl border p-4 text-left transition-all ${cardClasses}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current/25 font-mono text-xs font-bold">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-sm font-semibold">{opt}</span>
                  </div>
                  {answered && isCorrect && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-volt" />
                  )}
                  {answered && isSelected && !isCorrect && (
                    <XCircle className="h-5 w-5 shrink-0 text-red-400" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Explanation + Next CTA */}
          {selectedOption !== null && (
            <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-asphalt-border bg-asphalt p-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-court" />
                <div>
                  <div className="font-mono text-xs font-bold uppercase text-volt">
                    {selectedOption === currentQuestion.correctIndex
                      ? "Дұрыс жауап!"
                      : "Түсіндірме (Қате жауап)"}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-chalk/80">
                    {currentQuestion.explanation}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-court px-5 py-3 font-display text-xs font-bold text-white uppercase transition-colors hover:bg-court-hover"
              >
                <span>
                  {currentIdx + 1 < questions.length
                    ? "Келесі сұрақ"
                    : "Нәтижені көру"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Final Scoreboard Summary */
        <div className="rounded-2xl border border-asphalt-border bg-asphalt-surface p-6 text-center sm:p-8">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-volt/40 bg-volt/15 text-volt">
            <Trophy className="h-8 w-8" />
          </div>
          <div className="font-mono text-xs font-bold uppercase tracking-wider text-court">
            Викторина қорытындысы
          </div>
          <h4 className="mt-1 font-display text-3xl font-black text-chalk sm:text-4xl">
            {correctCount} / {questions.length} ({scorePercent}%)
          </h4>
          <p className="mx-auto mt-2 max-w-md text-sm text-chalk/75">
            {scorePercent >= 80
              ? "Тамаша нәтиже! Спорт ойындары мен ұлттық ойын ережелерін өте жақсы меңгергенсіз."
              : scorePercent >= 50
                ? "Жақсы көрсеткіш! Ережелерді қосымша пысықтау арқылы нәтижені 100%-ға жеткізуге болады."
                : "Ережелер мен түсіндірмелерді қайта қарап, викторинаны тағы бір өтіп көріңіз."}
          </p>

          {/* Answer Review List */}
          <div className="mt-6 grid gap-2.5 text-left sm:grid-cols-2">
            {questions.map((q, idx) => {
              const userAns = answers[q.id];
              const ok = userAns === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className={`rounded-xl border p-3.5 ${
                    ok
                      ? "border-volt/35 bg-volt/5"
                      : "border-red-500/35 bg-red-500/5"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-chalk/70">
                      #{idx + 1} • {q.sport}
                    </span>
                    <span className={ok ? "font-bold text-volt" : "font-bold text-red-400"}>
                      {ok ? "Дұрыс" : "Қате"}
                    </span>
                  </div>
                  <div className="mt-1 text-xs font-semibold text-chalk/90">
                    {q.question}
                  </div>
                  <div className="mt-1 text-[11px] text-volt/90">
                    Дұрыс жауап: {q.options[q.correctIndex]}
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => resetQuiz(filter)}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-court px-6 py-3 font-display text-xs font-bold text-white uppercase hover:bg-court-hover"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Викторинаны қайта бастау</span>
          </button>
        </div>
      )}
    </div>
  );
}
