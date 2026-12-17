
"use client";

import { useMemo, useRef, useState } from "react";

type Criterion = {
  id: number;
  name: string;
  weight: number;
  scoreA: number;
  scoreB: number;
};

const initialCriteria: Criterion[] = [
  { id: 1, name: "비용 부담", weight: 4, scoreA: 3, scoreB: 4 },
  { id: 2, name: "시간 효율", weight: 3, scoreA: 4, scoreB: 3 },
  { id: 3, name: "만족도", weight: 5, scoreA: 4, scoreB: 5 },
  { id: 4, name: "안정성", weight: 3, scoreA: 3, scoreB: 3 },
];

export default function CustomPage() {
  const [scenario, setScenario] = useState("");
  const [optionA, setOptionA] = useState("선택 A");
  const [optionB, setOptionB] = useState("선택 B");
  const [descriptionA, setDescriptionA] = useState("");
  const [descriptionB, setDescriptionB] = useState("");
  const [criteria, setCriteria] = useState(initialCriteria);
  const [showResult, setShowResult] = useState(false);
  const resultRef = useRef<HTMLElement>(null);

  const totalWeight = criteria.reduce(
    (sum, item) => sum + item.weight,
    0
  );

  const scoreA = useMemo(() => {
    const weighted = criteria.reduce(
      (sum, item) => sum + item.scoreA * item.weight,
      0
    );

    return totalWeight > 0
      ? Math.round((weighted / (totalWeight * 5)) * 100)
      : 0;
  }, [criteria, totalWeight]);

  const scoreB = useMemo(() => {
    const weighted = criteria.reduce(
      (sum, item) => sum + item.scoreB * item.weight,
      0
    );

    return totalWeight > 0
      ? Math.round((weighted / (totalWeight * 5)) * 100)
      : 0;
  }, [criteria, totalWeight]);

  const winner =
    scoreA > scoreB ? "A" : scoreB > scoreA ? "B" : "TIE";

  const updateCriterion = (
    id: number,
    key: keyof Criterion,
    value: string | number
  ) => {
    setCriteria((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [key]: value } : item
      )
    );
    setShowResult(false);
  };

  const addCriterion = () => {
    if (criteria.length >= 6) return;

    setCriteria((prev) => [
      ...prev,
      {
        id: Math.max(0, ...prev.map((item) => item.id)) + 1,
        name: `비교 기준 ${prev.length + 1}`,
        weight: 3,
        scoreA: 3,
        scoreB: 3,
      },
    ]);
    setShowResult(false);
  };

  const removeCriterion = (id: number) => {
    if (criteria.length <= 2) return;

    setCriteria((prev) => prev.filter((item) => item.id !== id));
    setShowResult(false);
  };

  const handleResult = () => {
    if (
      !scenario.trim() ||
      !optionA.trim() ||
      !optionB.trim() ||
      criteria.some((item) => !item.name.trim())
    ) {
      return;
    }

    setShowResult(true);

    setTimeout(() => {
      resultRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 150);
  };

  const resetAll = () => {
    setScenario("");
    setOptionA("선택 A");
    setOptionB("선택 B");
    setDescriptionA("");
    setDescriptionB("");
    setCriteria(initialCriteria);
    setShowResult(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getCriterionWinner = (item: Criterion) => {
    if (item.scoreA > item.scoreB) return "A";
    if (item.scoreB > item.scoreA) return "B";
    return "TIE";
  };

  const winningCriteria = criteria.filter(
    (item) => getCriterionWinner(item) === winner
  );

  const losingCriteria = criteria.filter(
    (item) =>
      winner !== "TIE" &&
      getCriterionWinner(item) !== winner &&
      getCriterionWinner(item) !== "TIE"
  );

  const canSubmit =
    scenario.trim() !== "" &&
    optionA.trim() !== "" &&
    optionB.trim() !== "" &&
    criteria.length >= 2 &&
    criteria.every((item) => item.name.trim() !== "");

  return (
    <main className="min-h-screen bg-[#080B12] text-white">

      {/* HEADER */}
      <header className="border-b border-white/[0.08]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="/" className="text-lg font-black tracking-tight">
            WHAT IF <span className="text-blue-400">LAB.</span>
          </a>

          <a
            href="/"
            className="text-sm text-gray-400 transition hover:text-white"
          >
            BACK TO MENU ↗
          </a>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 pb-24 pt-12">

{/* INTRO */}
<section className="mb-14">
  <p className="mb-4 text-xs font-bold tracking-[0.3em] text-blue-400">
    04 / CUSTOM SCENARIO
  </p>

  <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl">
    나만의 선택을 만들고,
    <br />
    <span className="text-blue-400">새로운 가능성을 발견하다.</span>
  </h1>

  <p className="mt-6 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
    지금의 고민을 직접 설정하고,
    <br />
    서로 다른 선택이 가져올 결과를 비교해 보세요.
  </p>
</section>
        {/* INTRO CARD */}
        <section className="mb-14 grid gap-4 sm:grid-cols-3">
          {[
            {
              number: "01",
              title: "상황 설정",
              description: "내가 고민하는 상황을 정의합니다.",
            },
            {
              number: "02",
              title: "선택지 비교",
              description: "두 가지 가능성을 직접 구성합니다.",
            },
            {
              number: "03",
              title: "결과 분석",
              description: "나에게 중요한 기준으로 비교합니다.",
            },
          ].map((item) => (
            <div
              key={item.number}
              className="rounded-2xl border border-white/[0.08] bg-[#111722] p-5"
            >
              <p className="text-xs font-bold tracking-widest text-blue-400">
                {item.number}
              </p>
              <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-xs leading-6 text-gray-500">
                {item.description}
              </p>
            </div>
          ))}
        </section>

        {/* STEP 01 */}
        <section className="mb-14">
          <div className="mb-6">
            <p className="mb-2 text-xs font-bold tracking-widest text-blue-400">
              STEP 01
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">
              어떤 상황을 실험해 볼까요?
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              지금 고민하거나 상상하고 있는 상황을 자유롭게 작성해 주세요.
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#111722] p-5 sm:p-8">
            <label className="mb-3 block text-sm font-semibold">
              나의 질문
            </label>

            <textarea
              value={scenario}
              onChange={(e) => {
                setScenario(e.target.value);
                setShowResult(false);
              }}
              rows={3}
              placeholder="예: 취업 준비를 계속할까, 대학원에 진학할까?"
              className="w-full resize-none rounded-xl border border-white/10 bg-[#080B12] px-4 py-4 text-sm leading-7 text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500"
            />

            <p className="mt-3 text-xs text-gray-600">
              정답이 없는 질문일수록 다양한 가능성을 발견할 수 있어요.
            </p>
          </div>
        </section>

        {/* STEP 02 */}
        <section className="mb-14">
          <div className="mb-6">
            <p className="mb-2 text-xs font-bold tracking-widest text-blue-400">
              STEP 02
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">
              서로 다른 선택지를 만들어 보세요.
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              같은 상황에서 선택할 수 있는 두 가지 가능성을 작성해 주세요.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">

            {/* OPTION A */}
            <div className="rounded-2xl border border-blue-500/30 bg-[#111A2B] p-5 sm:p-7">
              <div className="mb-6 flex items-center justify-between">
                <span className="text-xs font-bold tracking-widest text-blue-400">
                  OPTION A
                </span>
                <span className="text-2xl">🔵</span>
              </div>

              <label className="mb-3 block text-sm font-semibold">
                선택 A
              </label>

              <input
                value={optionA}
                onChange={(e) => {
                  setOptionA(e.target.value);
                  setShowResult(false);
                }}
                className="w-full rounded-xl border border-white/10 bg-[#080B12] px-4 py-3 text-sm font-bold outline-none focus:border-blue-500"
                placeholder="첫 번째 선택"
              />

              <label className="mb-3 mt-6 block text-sm font-semibold">
                선택에 대한 설명
              </label>

              <textarea
                value={descriptionA}
                onChange={(e) => {
                  setDescriptionA(e.target.value);
                  setShowResult(false);
                }}
                rows={4}
                placeholder="이 선택을 했을 때 예상되는 상황이나 장점을 작성해 보세요."
                className="w-full resize-none rounded-xl border border-white/10 bg-[#080B12] px-4 py-3 text-sm leading-6 text-white outline-none placeholder:text-gray-600 focus:border-blue-500"
              />
            </div>

            {/* OPTION B */}
            <div className="rounded-2xl border border-violet-500/30 bg-[#191526] p-5 sm:p-7">
              <div className="mb-6 flex items-center justify-between">
                <span className="text-xs font-bold tracking-widest text-violet-300">
                  OPTION B
                </span>
                <span className="text-2xl">🟣</span>
              </div>

              <label className="mb-3 block text-sm font-semibold">
                선택 B
              </label>

              <input
                value={optionB}
                onChange={(e) => {
                  setOptionB(e.target.value);
                  setShowResult(false);
                }}
                className="w-full rounded-xl border border-white/10 bg-[#080B12] px-4 py-3 text-sm font-bold outline-none focus:border-violet-400"
                placeholder="두 번째 선택"
              />

              <label className="mb-3 mt-6 block text-sm font-semibold">
                선택에 대한 설명
              </label>

              <textarea
                value={descriptionB}
                onChange={(e) => {
                  setDescriptionB(e.target.value);
                  setShowResult(false);
                }}
                rows={4}
                placeholder="다른 선택을 했을 때 예상되는 상황이나 장점을 작성해 보세요."
                className="w-full resize-none rounded-xl border border-white/10 bg-[#080B12] px-4 py-3 text-sm leading-6 text-white outline-none placeholder:text-gray-600 focus:border-violet-400"
              />
            </div>
          </div>
        </section>

        {/* STEP 03 */}
        <section className="mb-14">
          <div className="mb-6">
            <p className="mb-2 text-xs font-bold tracking-widest text-blue-400">
              STEP 03
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">
              무엇이 가장 중요할까요?
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              선택을 결정할 때 중요하게 생각하는 기준을 설정해 보세요.
              <br />
              기준별 점수와 중요도를 직접 조절할 수 있습니다.
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#111722] p-5 sm:p-8">

            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold">COMPARISON CRITERIA</p>
                <p className="mt-1 text-xs text-gray-500">
                  최대 6개까지 비교 기준을 설정할 수 있어요.
                </p>
              </div>

              <span className="text-xs text-gray-500">
                {criteria.length} / 6
              </span>
            </div>

            <div className="space-y-5">
              {criteria.map((item, index) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-white/[0.08] bg-[#080B12] p-4 sm:p-5"
                >
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-1 items-center gap-3">
                      <span className="text-xs font-bold text-gray-600">
                        0{index + 1}
                      </span>

                      <input
                        value={item.name}
                        onChange={(e) =>
                          updateCriterion(item.id, "name", e.target.value)
                        }
                        className="min-w-0 flex-1 border-b border-white/10 bg-transparent py-2 text-sm font-bold outline-none focus:border-blue-500"
                        placeholder="비교 기준 이름"
                      />
                    </div>

                    <button
                      onClick={() => removeCriterion(item.id)}
                      disabled={criteria.length <= 2}
                      className="text-xs text-gray-600 transition hover:text-rose-400 disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      삭제
                    </button>
                  </div>

                  <div className="mb-6 rounded-lg bg-white/[0.03] p-3">
                    <div className="mb-3 flex justify-between">
                      <span className="text-xs text-gray-400">
                        중요도
                      </span>
                      <span className="text-xs font-bold text-blue-400">
                        {item.weight} / 5
                      </span>
                    </div>

                    <input
                      type="range"
                      min="1"
                      max="5"
                      step="1"
                      value={item.weight}
                      onChange={(e) =>
                        updateCriterion(
                          item.id,
                          "weight",
                          Number(e.target.value)
                        )
                      }
                      className="h-2 w-full cursor-pointer accent-blue-500"
                    />

                    <div className="mt-2 flex justify-between text-[10px] text-gray-600">
                      <span>낮음</span>
                      <span>매우 중요</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-lg border border-blue-500/20 bg-blue-500/[0.06] p-3">
                      <p className="mb-3 text-xs font-bold text-blue-400">
                        OPTION A
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-400">평가 점수</span>
                        <span className="text-lg font-black text-blue-400">
                          {item.scoreA}
                        </span>
                      </div>

                      <input
                        type="range"
                        min="1"
                        max="5"
                        step="1"
                        value={item.scoreA}
                        onChange={(e) =>
                          updateCriterion(
                            item.id,
                            "scoreA",
                            Number(e.target.value)
                          )
                        }
                        className="mt-3 h-2 w-full cursor-pointer accent-blue-500"
                      />
                    </div>

                    <div className="rounded-lg border border-violet-500/20 bg-violet-500/[0.06] p-3">
                      <p className="mb-3 text-xs font-bold text-violet-300">
                        OPTION B
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-400">평가 점수</span>
                        <span className="text-lg font-black text-violet-300">
                          {item.scoreB}
                        </span>
                      </div>

                      <input
                        type="range"
                        min="1"
                        max="5"
                        step="1"
                        value={item.scoreB}
                        onChange={(e) =>
                          updateCriterion(
                            item.id,
                            "scoreB",
                            Number(e.target.value)
                          )
                        }
                        className="mt-3 h-2 w-full cursor-pointer accent-violet-400"
                      />
                    </div>
                  </div>

                  <p className="mt-3 text-[10px] text-gray-600">
                    1점: 낮음 · 5점: 높음
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={addCriterion}
              disabled={criteria.length >= 6}
              className="mt-5 w-full rounded-xl border border-dashed border-white/20 py-4 text-sm text-gray-400 transition hover:border-blue-400 hover:text-blue-400 disabled:cursor-not-allowed disabled:opacity-30"
            >
              + 비교 기준 추가하기
            </button>
          </div>
        </section>

        {/* RUN BUTTON */}
        <section className="mb-16 flex flex-col items-center border-b border-white/[0.08] pb-14 text-center">
          <p className="text-sm text-gray-400">
            나만의 시나리오가 완성되었다면,
          </p>

          <h2 className="mt-3 text-2xl font-black leading-relaxed sm:text-3xl">
            두 가지 가능성을
            <br />
            <span className="text-blue-400">비교해 보세요.</span>
          </h2>

          <button
            onClick={handleResult}
            disabled={!canSubmit}
            className="mt-8 w-full max-w-sm rounded-xl bg-blue-500 px-8 py-5 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {showResult ? "변경한 조건으로 다시 분석하기" : "시나리오 분석하기 ↗"}
          </button>

          {!canSubmit && (
            <p className="mt-3 text-xs text-rose-400">
              상황, 두 가지 선택지, 비교 기준을 모두 입력해 주세요.
            </p>
          )}
        </section>

        {/* RESULT */}
        {showResult && (
          <section
            ref={resultRef}
            className="mb-16 scroll-mt-8"
          >
            <div className="mb-6">
              <p className="mb-2 text-xs font-bold tracking-widest text-blue-400">
                EXPERIMENT RESULT
              </p>

              <h2 className="text-2xl font-bold sm:text-3xl">
                나의 선택을 분석하다
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                설정한 중요도와 평가 점수를 바탕으로 비교한 결과입니다.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-[#111D35] to-[#101722] p-5 shadow-[0_0_45px_rgba(59,130,246,0.10)] sm:p-9">

              {/* SCENARIO */}
              <div className="mb-8 rounded-xl border border-white/10 bg-black/20 p-5">
                <p className="text-xs font-bold tracking-widest text-blue-300">
                  MY SCENARIO
                </p>
                <h3 className="mt-3 text-lg font-bold leading-7">
                  {scenario}
                </h3>
              </div>

              {/* WINNER */}
              <div className="mb-8 text-center">
                <p className="text-xs font-bold tracking-widest text-gray-500">
                  COMPARISON RESULT
                </p>

                <div className="mt-5">
                  {winner === "TIE" ? (
                    <>
                      <p className="text-4xl">⚖️</p>
                      <h3 className="mt-4 text-2xl font-black">
                        두 선택의 점수가 같아요.
                      </h3>
                      <p className="mt-3 text-sm text-gray-400">
                        점수만으로 우열을 판단하기 어려운 상황이에요.
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-4xl">
                        {winner === "A" ? "🔵" : "🟣"}
                      </p>
                      <h3 className="mt-4 text-2xl font-black">
                        {winner === "A" ? optionA : optionB}
                      </h3>
                      <p className="mt-3 text-sm text-gray-400">
                        현재 설정한 기준에서는 이 선택의 종합 점수가 더 높아요.
                      </p>
                    </>
                  )}
                </div>
              </div>

              {/* SCORE */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-blue-500/30 bg-blue-500/[0.08] p-5">
                  <p className="text-xs font-bold text-blue-400">
                    OPTION A
                  </p>
                  <h3 className="mt-2 text-lg font-bold break-words">
                    {optionA}
                  </h3>
                  <p className="mt-5 text-4xl font-black text-blue-400">
                    {scoreA}
                    <span className="ml-1 text-base text-gray-500">/ 100</span>
                  </p>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-blue-500 transition-all duration-700"
                      style={{ width: `${scoreA}%` }}
                    />
                  </div>
                </div>

                <div className="rounded-xl border border-violet-500/30 bg-violet-500/[0.08] p-5">
                  <p className="text-xs font-bold text-violet-300">
                    OPTION B
                  </p>
                  <h3 className="mt-2 text-lg font-bold break-words">
                    {optionB}
                  </h3>
                  <p className="mt-5 text-4xl font-black text-violet-300">
                    {scoreB}
                    <span className="ml-1 text-base text-gray-500">/ 100</span>
                  </p>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-violet-400 transition-all duration-700"
                      style={{ width: `${scoreB}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* OPTION DESCRIPTIONS */}
              <div className="my-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-black/20 p-5">
                  <p className="text-xs font-bold text-blue-400">
                    OPTION A
                  </p>
                  <p className="mt-3 whitespace-pre-line text-sm leading-7 text-gray-300">
                    {descriptionA || "별도로 작성한 설명이 없습니다."}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-black/20 p-5">
                  <p className="text-xs font-bold text-violet-300">
                    OPTION B
                  </p>
                  <p className="mt-3 whitespace-pre-line text-sm leading-7 text-gray-300">
                    {descriptionB || "별도로 작성한 설명이 없습니다."}
                  </p>
                </div>
              </div>

              <div className="my-8 h-px bg-white/10" />

              {/* CRITERIA COMPARISON */}
              <div>
                <p className="mb-5 text-sm font-bold">
                  기준별 비교 분석
                </p>

                <div className="space-y-4">
                  {criteria.map((item) => {
                    const criterionWinner = getCriterionWinner(item);

                    return (
                      <div
                        key={item.id}
                        className="rounded-xl border border-white/10 bg-black/20 p-4"
                      >
                        <div className="mb-4 flex items-center justify-between gap-3">
                          <p className="text-sm font-semibold">{item.name}</p>
                          <span className="text-[10px] text-gray-500">
                            중요도 {item.weight} / 5
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <div className="mb-2 flex justify-between text-xs">
                              <span className="text-blue-400">A</span>
                              <span>{item.scoreA} / 5</span>
                            </div>
                            <div className="h-2 overflow-hidden rounded-full bg-white/10">
                              <div
                                className="h-full rounded-full bg-blue-500"
                                style={{ width: `${item.scoreA * 20}%` }}
                              />
                            </div>
                          </div>

                          <div>
                            <div className="mb-2 flex justify-between text-xs">
                              <span className="text-violet-300">B</span>
                              <span>{item.scoreB} / 5</span>
                            </div>
                            <div className="h-2 overflow-hidden rounded-full bg-white/10">
                              <div
                                className="h-full rounded-full bg-violet-400"
                                style={{ width: `${item.scoreB * 20}%` }}
                              />
                            </div>
                          </div>
                        </div>

                        <p className="mt-4 text-xs text-gray-400">
                          {criterionWinner === "TIE"
                            ? "두 선택의 평가 점수가 동일합니다."
                            : `${criterionWinner === "A" ? optionA : optionB} 쪽이 이 기준에서 더 높은 평가를 받았어요.`}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* TRADE OFF */}
              <div className="mt-8 rounded-xl border border-blue-400/20 bg-blue-500/[0.07] p-5">
                <p className="text-xs font-bold tracking-widest text-blue-300">
                  TRADE-OFF ANALYSIS
                </p>

                <h3 className="mt-3 text-lg font-bold">
                  선택에는 항상 기회비용이 따릅니다.
                </h3>

                {winner === "TIE" ? (
                  <p className="mt-3 text-sm leading-7 text-gray-300">
                    두 선택의 종합 점수가 동일합니다. 각 기준에서 어떤 장점과
                    단점이 있는지 살펴보고, 아직 반영하지 못한 요소가 있는지
                    생각해 보세요.
                  </p>
                ) : (
                  <>
                    <p className="mt-3 text-sm leading-7 text-gray-300">
                      {winner === "A" ? optionA : optionB}는 현재 설정한
                      기준에서 더 높은 종합 점수를 받았습니다.
                      다만 모든 기준에서 더 좋은 선택이라는 뜻은 아닙니다.
                    </p>

                    {winningCriteria.length > 0 && (
                      <p className="mt-4 text-xs leading-6 text-blue-200">
                        상대적으로 높은 평가를 받은 기준:{" "}
                        {winningCriteria.map((item) => item.name).join(", ")}
                      </p>
                    )}

                    {losingCriteria.length > 0 && (
                      <p className="mt-2 text-xs leading-6 text-gray-400">
                        상대적으로 아쉬운 기준:{" "}
                        {losingCriteria.map((item) => item.name).join(", ")}
                      </p>
                    )}
                  </>
                )}
              </div>

              <p className="mt-6 text-center text-[10px] leading-5 text-gray-500">
                ※ 결과는 사용자가 직접 입력한 평가 점수와 중요도를 바탕으로 계산한
                참고 자료입니다. 실제 결과나 미래를 예측하거나 보장하지 않습니다.
              </p>
            </div>
          </section>
        )}

        {/* RESET */}
        <section className="flex flex-col items-center border-t border-white/[0.08] pt-10 text-center">
          <p className="text-sm text-gray-400">
            하나의 선택이 전부를 결정하지는 않습니다.
          </p>

          <h2 className="mt-3 text-2xl font-black leading-relaxed sm:text-3xl">
            가능성을 비교하고,
            <br />
            <span className="text-blue-400">나만의 답을 찾아보세요.</span>
          </h2>

          <button
            onClick={resetAll}
            className="mt-6 text-xs text-gray-500 transition hover:text-white"
          >
            처음부터 다시 실험하기 ↺
          </button>
        </section>
      </div>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.08] px-6 py-8 text-center">
        <p className="text-xs tracking-widest text-gray-600">
          WHAT IF LAB. · EXPLORE YOUR POSSIBILITIES
        </p>
      </footer>
    </main>
  );
}
