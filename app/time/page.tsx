
"use client";

import { useMemo, useRef, useState } from "react";

const initialActivities = [
  { id: "sleep", name: "수면", icon: "🌙", current: 7, planned: 7, color: "#818CF8" },
  { id: "work", name: "학업 및 업무", icon: "💻", current: 8, planned: 8, color: "#3B82F6" },
  { id: "growth", name: "자기계발", icon: "📚", current: 1, planned: 3, color: "#38BDF8" },
  { id: "meal", name: "식사 및 이동", icon: "🍽️", current: 2, planned: 2, color: "#A78BFA" },
  { id: "rest", name: "여가 및 휴식", icon: "☕", current: 2, planned: 2, color: "#34D399" },
  { id: "phone", name: "스마트폰 및 SNS", icon: "📱", current: 3, planned: 1, color: "#F59E0B" },
  { id: "etc", name: "기타", icon: "✨", current: 1, planned: 1, color: "#94A3B8" },
];

const confetti = [
  "🎉", "✨", "🎈", "🥳", "🎊",
  "✨", "🎉", "🎈", "🥳", "🎊",
  "🎉", "✨", "🎈", "🎊", "🥳",
  "✨", "🎉", "🎈", "🥳", "🎊",
];

const formatHours = (value: number) => {
  const hours = Math.floor(value);
  const minutes = Math.round((value - hours) * 60);

  if (minutes === 60) return `${hours + 1}시간`;
  if (minutes === 0) return `${hours}시간`;
  if (hours === 0) return `${minutes}분`;

  return `${hours}시간 ${minutes}분`;
};

export default function TimePage() {
  const [activities, setActivities] = useState(initialActivities);
  const [goal, setGoal] = useState("자격증 취득");
  const [targetHours, setTargetHours] = useState(2);
  const [showResult, setShowResult] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [celebrationKey, setCelebrationKey] = useState(0);

  const resultRef = useRef<HTMLElement>(null);
  const celebrationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentTotal = activities.reduce((sum, item) => sum + item.current, 0);
  const plannedTotal = activities.reduce((sum, item) => sum + item.planned, 0);

  const growth = activities.find((item) => item.id === "growth")!;
  const currentGrowth = growth.current;
  const plannedGrowth = growth.planned;
  const dailyDifference = plannedGrowth - currentGrowth;

  const validCurrent = Math.abs(currentTotal - 24) < 0.001;
  const validPlanned = Math.abs(plannedTotal - 24) < 0.001;

  const results = useMemo(
    () => [
      { label: "일주일", days: 7 },
      { label: "한 달", days: 30 },
      { label: "6개월", days: 180 },
      { label: "1년", days: 365 },
    ],
    []
  );

  const getBarWidth = (value: number) => `${(value / 24) * 100}%`;

  const handleComplete = () => {
    if (!validCurrent || !validPlanned) return;

    setShowResult(true);
    setCelebrating(true);
    setCelebrationKey((prev) => prev + 1);

    if (celebrationTimer.current) {
      clearTimeout(celebrationTimer.current);
    }

    celebrationTimer.current = setTimeout(() => {
      setCelebrating(false);
    }, 3500);

    setTimeout(() => {
      resultRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 200);
  };

  const updatePlanned = (id: string, value: number) => {
    setActivities((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, planned: value } : item
      )
    );
    setShowResult(false);
  };

  const updateCurrent = (id: string, value: number) => {
    setActivities((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, current: value } : item
      )
    );
    setShowResult(false);
  };

  const resetPlan = () => {
    setActivities((prev) =>
      prev.map((item) => ({ ...item, planned: item.current }))
    );
    setShowResult(false);
  };

  const resetAll = () => {
    setActivities(initialActivities);
    setGoal("자격증 취득");
    setTargetHours(2);
    setShowResult(false);
    setCelebrating(false);

    if (celebrationTimer.current) {
      clearTimeout(celebrationTimer.current);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-[#080B12] text-white">

      {/* INDIVIDUAL CELEBRATION EMOJIS */}
      {celebrating && (
        <div
          key={celebrationKey}
          className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
          aria-hidden="true"
        >
          {confetti.map((emoji, index) => (
            <span
              key={`${celebrationKey}-${index}`}
              className="absolute -top-10 animate-celebration-rain"
              style={{
                left: `${(index * 5 + 3) % 97}%`,
                fontSize: `${17 + ((index * 7) % 13)}px`,
                animationDelay: `${(index % 5) * 0.12}s`,
                animationDuration: `${1.7 + ((index * 3) % 7) / 10}s`,
              }}
            >
              {emoji}
            </span>
          ))}
        </div>
      )}

      {/* HEADER */}
      <header className="border-b border-white/[0.08]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="/" className="text-lg font-black tracking-tight">
            WHAT IF <span className="text-blue-400">LAB.</span>
          </a>
          <a href="/" className="text-sm text-gray-400 transition hover:text-white">
            ←  Back to Home
          </a>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 pb-24 pt-12">

        {/* INTRO */}
        <section className="mb-14">
          <p className="mb-4 text-xs font-bold tracking-[0.3em] text-blue-400">
            03 / TIME RE:DESIGN
          </p>
          <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl">
            똑같은 24시간,
            <br />
            <span className="text-blue-400">다른 하루.</span>
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
            지금 나의 하루는 어떻게 구성되어 있을까?
            <br />
            시간을 다시 배분하고, 달라질 미래를 직접 실험해 보세요.
          </p>
        </section>

        {/* SUMMARY */}
        <section className="mb-12 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/[0.08] bg-[#111722] p-6">
            <p className="text-xs text-gray-500">하루의 총 시간</p>
            <p className="mt-3 text-3xl font-black">24 HOURS</p>
            <p className="mt-2 text-xs text-gray-500">누구에게나 동일하게 주어지는 시간</p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#111722] p-6">
            <p className="text-xs text-gray-500">현재 자기계발 시간</p>
            <p className="mt-3 text-3xl font-black">{formatHours(currentGrowth)}</p>
            <p className="mt-2 text-xs text-gray-500">하루 기준</p>
          </div>

          <div className="rounded-2xl border border-blue-500/30 bg-blue-500/[0.08] p-6">
            <p className="text-xs text-blue-300">재설계 후 자기계발 시간</p>
            <p className="mt-3 text-3xl font-black text-blue-400">
              {formatHours(plannedGrowth)}
            </p>
            <p className="mt-2 text-xs text-gray-400">
              {dailyDifference > 0
                ? `기존보다 ${formatHours(dailyDifference)} 증가`
                : dailyDifference < 0
                  ? `기존보다 ${formatHours(Math.abs(dailyDifference))} 감소`
                  : "현재와 동일한 시간"}
            </p>
          </div>
        </section>

        {/* STEP 01 */}
        <section className="mb-14">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-bold tracking-widest text-blue-400">STEP 01</p>
              <h2 className="text-2xl font-bold sm:text-3xl">나의 현재 하루</h2>
              <p className="mt-2 text-sm text-gray-500">
                평소 하루에 각 활동에 사용하는 시간을 입력해 주세요.
              </p>
            </div>
            <span className="shrink-0 text-sm font-bold text-gray-400">
              {currentTotal} / 24시간
            </span>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#111722] p-5 sm:p-8">
            <div className="mb-8 flex h-4 overflow-hidden rounded-full bg-white/5">
              {activities.map((item) => (
                <div
                  key={item.id}
                  style={{ width: getBarWidth(item.current), backgroundColor: item.color }}
                  className="transition-all duration-300"
                />
              ))}
            </div>

            <div className="space-y-6">
              {activities.map((item) => (
                <div key={item.id}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <label htmlFor={`current-${item.id}`} className="text-sm font-medium text-gray-200">
                      <span className="mr-2">{item.icon}</span>{item.name}
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        id={`current-${item.id}`}
                        type="number"
                        min="0"
                        max="24"
                        step="0.5"
                        value={item.current}
                        onChange={(e) => updateCurrent(item.id, Math.max(0, Math.min(24, Number(e.target.value))))}
                        className="w-16 rounded-lg border border-white/10 bg-[#080B12] px-2 py-2 text-center text-sm font-bold text-white outline-none focus:border-blue-500"
                      />
                      <span className="text-xs text-gray-500">시간</span>
                    </div>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: getBarWidth(item.current), backgroundColor: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
              <span className={`text-sm font-semibold ${validCurrent ? "text-emerald-400" : "text-rose-400"}`}>
                {validCurrent
                  ? "✓ 24시간이 정확하게 입력되었습니다."
                  : `현재 ${currentTotal}시간 · ${currentTotal > 24 ? `${(currentTotal - 24).toFixed(1)}시간 초과` : `${(24 - currentTotal).toFixed(1)}시간 부족`}`}
              </span>
              <button
                onClick={() => {
                  setActivities(initialActivities);
                  setShowResult(false);
                }}
                className="text-xs text-gray-500 transition hover:text-white"
              >
                기본값으로 초기화
              </button>
            </div>
          </div>
        </section>

        {/* STEP 02 */}
        <section className="mb-10">
          <div className="mb-6">
            <p className="mb-2 text-xs font-bold tracking-widest text-blue-400">STEP 02</p>
            <h2 className="text-2xl font-bold sm:text-3xl">하루를 다시 설계한다</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              각 활동의 시간을 조절해 새로운 하루를 만들어 보세요.
              <br />
              시간을 줄이고 싶은 활동은 낮추고, 더 투자하고 싶은 활동은 늘려보세요.
            </p>
          </div>

          <div className="rounded-2xl border border-blue-500/20 bg-[#101827] p-5 sm:p-8">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-white">MY NEW DAY</p>
                <p className="mt-1 text-xs text-gray-500">변경할 시간 배분을 설정하세요.</p>
              </div>
              <button
                onClick={resetPlan}
                className="rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-400 transition hover:border-white/30 hover:text-white"
              >
                현재 시간으로 되돌리기 ↺
              </button>
            </div>

            <div className="mb-8 flex h-4 overflow-hidden rounded-full bg-white/5">
              {activities.map((item) => (
                <div
                  key={item.id}
                  style={{ width: getBarWidth(item.planned), backgroundColor: item.color }}
                  className="transition-all duration-300"
                />
              ))}
            </div>

            <div className="space-y-7">
              {activities.map((item) => (
                <div key={item.id}>
                  <div className="mb-3 flex items-center justify-between">
                    <label htmlFor={`planned-${item.id}`} className="text-sm font-semibold">
                      <span className="mr-2">{item.icon}</span>{item.name}
                    </label>
                    <span className="text-sm font-bold tabular-nums text-blue-400">
                      {formatHours(item.planned)}
                    </span>
                  </div>
                  <input
                    id={`planned-${item.id}`}
                    type="range"
                    min="0"
                    max="16"
                    step="0.5"
                    value={item.planned}
                    onChange={(e) => updatePlanned(item.id, Number(e.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-blue-500"
                  />
                  <div className="mt-2 flex justify-between text-[10px] text-gray-600">
                    <span>0시간</span><span>16시간</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-white/10 bg-[#080B12] p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">재설계한 하루의 총 시간</span>
                <span className={`text-xl font-black ${validPlanned ? "text-emerald-400" : "text-rose-400"}`}>
                  {plannedTotal} / 24시간
                </span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className={`h-full rounded-full transition-all ${validPlanned ? "bg-emerald-400" : "bg-blue-500"}`}
                  style={{ width: `${Math.min((plannedTotal / 24) * 100, 100)}%` }}
                />
              </div>
              <p className="mt-3 text-xs text-gray-500">
                {validPlanned
                  ? "완벽해요! 24시간 안에서 하루를 설계했어요."
                  : plannedTotal > 24
                    ? `${(plannedTotal - 24).toFixed(1)}시간 초과했어요. 시간을 줄여주세요.`
                    : `${(24 - plannedTotal).toFixed(1)}시간이 남았어요. 시간을 배분해 주세요.`}
              </p>
            </div>
          </div>
        </section>

        {/* COMPLETE BUTTON */}
        <section className="mb-16 flex flex-col items-center border-b border-white/[0.08] pb-14 text-center">
          <p className="text-sm text-gray-400">
            나만의 하루를 모두 설계했다면,
          </p>
          <h2 className="mt-3 text-2xl font-black leading-relaxed sm:text-3xl">
            이제 달라질 미래를
            <br />
            <span className="text-blue-400">확인해 보세요.</span>
          </h2>

          <button
            onClick={handleComplete}
            disabled={!validCurrent || !validPlanned}
            className="mt-8 w-full max-w-sm rounded-xl bg-blue-500 px-8 py-5 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {showResult ? "변경한 하루 다시 확인하기 ↗" : "나의 하루 재설계 완료"}
          </button>

          {(!validCurrent || !validPlanned) && (
            <p className="mt-3 text-xs text-rose-400">
              현재 하루와 재설계한 하루 모두 24시간을 맞춰주세요.
            </p>
          )}
        </section>

        {/* MY GOAL */}
        <section className="mb-14">
          <div className="mb-6">
            <p className="mb-2 text-xs font-bold tracking-widest text-blue-400">MY FUTURE GOAL</p>
            <h2 className="text-2xl font-bold sm:text-3xl">나의 목표 설정</h2>
            <p className="mt-2 text-sm text-gray-500">확보한 시간을 어디에 투자하고 싶은가요?</p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#111722] p-5 sm:p-8">
            <label className="mb-3 block text-sm font-semibold">이루고 싶은 목표</label>
            <input
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="예: 자격증 취득, 어학 공부, 취업 준비"
              className="w-full rounded-xl border border-white/10 bg-[#080B12] px-4 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500"
            />

            <label htmlFor="target-hours" className="mb-3 mt-7 block text-sm font-semibold">
              목표 달성을 위해 필요한 하루 공부 시간
            </label>
            <div className="flex items-center gap-4">
              <input
                id="target-hours"
                type="range"
                min="0.5"
                max="8"
                step="0.5"
                value={targetHours}
                onChange={(e) => setTargetHours(Number(e.target.value))}
                className="h-2 flex-1 cursor-pointer accent-blue-500"
              />
              <span className="w-20 text-right text-lg font-black text-blue-400">{targetHours}시간</span>
            </div>
          </div>
        </section>

        {/* STEP 03 RESULT */}
        {showResult && (
          <section ref={resultRef} className="mb-14 scroll-mt-8">
            <div className="mb-6">
              <p className="mb-2 text-xs font-bold tracking-widest text-blue-400">STEP 03</p>
              <h2 className="text-2xl font-bold sm:text-3xl">달라질 미래를 확인한다</h2>
              <p className="mt-2 text-sm text-gray-500">
                재설계한 하루가 쌓이면 어떤 차이가 만들어질까요?
              </p>
            </div>

            <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-[#111D35] to-[#101722] p-6 shadow-[0_0_45px_rgba(59,130,246,0.12)] sm:p-10">

              <div className="mb-8 text-center animate-result-appear">
                <p className="mb-4 text-4xl">🎉</p>
                <p className="text-sm font-bold tracking-widest text-blue-300">DESIGN COMPLETED</p>
                <h3 className="mt-3 text-2xl font-black sm:text-4xl">
                  새로운 하루가 완성되었어요!
                </h3>
                <p className="mt-3 text-sm text-gray-400">
                  이제 당신이 선택한 미래를 확인해 보세요.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-black/20 p-5">
                  <p className="text-xs text-gray-500">기존 하루</p>
                  <p className="mt-2 text-2xl font-black">{formatHours(currentGrowth)}</p>
                  <p className="mt-1 text-xs text-gray-500">자기계발 투자 시간</p>
                </div>
                <div className="rounded-xl border border-blue-400/30 bg-blue-500/10 p-5">
                  <p className="text-xs text-blue-300">변경 후 하루</p>
                  <p className="mt-2 text-2xl font-black text-blue-400">{formatHours(plannedGrowth)}</p>
                  <p className="mt-1 text-xs text-gray-400">자기계발 투자 시간</p>
                </div>
              </div>

              <div className="my-8 h-px bg-white/10" />
              <p className="mb-5 text-sm font-bold">변화가 누적된다면?</p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {results.map((result) => {
                  const difference = dailyDifference * result.days;
                  return (
                    <div key={result.label} className="rounded-xl border border-white/10 bg-black/20 p-4">
                      <p className="text-xs text-gray-500">{result.label}</p>
                      <p className={`mt-3 text-xl font-black ${difference > 0 ? "text-blue-400" : difference < 0 ? "text-rose-400" : "text-white"}`}>
                        {difference > 0 ? "+" : difference < 0 ? "-" : ""}
                        {formatHours(Math.abs(difference))}
                      </p>
                      <p className="mt-2 text-[10px] text-gray-500">기존 대비 변화</p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 rounded-xl border border-blue-400/20 bg-blue-500/[0.07] p-5">
                <p className="text-xs font-bold text-blue-300">MY GOAL · {goal || "나의 목표"}</p>
                <p className="mt-3 text-sm leading-7 text-gray-300">
                  {dailyDifference > 0
                    ? `시간 재설계를 통해 하루 ${formatHours(dailyDifference)}를 추가로 확보할 수 있어요. 1년 동안 약 ${formatHours(dailyDifference * 365)}를 더 투자할 수 있는 셈이에요.`
                    : dailyDifference < 0
                      ? `현재보다 자기계발 시간이 줄어들어요. 목표인 하루 ${targetHours}시간을 확보할 수 있도록 시간을 다시 조정해 보세요.`
                      : "현재와 동일한 자기계발 시간을 유지하고 있어요. 다른 활동의 시간 배분도 살펴보세요."}
                </p>
                <p className="mt-3 text-xs text-gray-500">
                  설정한 목표 시간: 하루 {targetHours}시간 · {plannedGrowth >= targetHours ? "현재 계획으로 목표 시간을 충족합니다." : `목표보다 하루 ${(targetHours - plannedGrowth).toFixed(1)}시간 부족합니다.`}
                </p>
              </div>

              <p className="mt-6 text-center text-[10px] leading-5 text-gray-500">
                ※ 매일 동일한 시간 배분을 유지한다고 가정한 단순 계산입니다. 실제 목표 달성 여부를 보장하지는 않습니다.
              </p>
            </div>
          </section>
        )}

        {/* RESET */}
        <section className="flex flex-col items-center border-t border-white/[0.08] pt-10 text-center">
          <p className="text-sm text-gray-400">
            당신이 바꾼 것은 단순한 시간표가 아닙니다.
          </p>
          <h2 className="mt-3 text-2xl font-black leading-relaxed sm:text-3xl">
            앞으로 사용할 수 있는
            <br />
            <span className="text-blue-400">가능성입니다.</span>
          </h2>

          <button
            onClick={resetAll}
            className="mt-6 text-xs text-gray-500 transition hover:text-white"
          >
            처음부터 다시 설계하기 ↺
          </button>
        </section>
      </div>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.08] px-6 py-8 text-center">
        <p className="text-xs tracking-widest text-gray-600">
          WHAT IF LAB. · EXPLORE YOUR POSSIBILITIES
        </p>
      </footer>

      {/* ANIMATIONS */}
      <style jsx global>{`
        @keyframes celebration-rain {
          0% {
            transform: translateY(-5vh);
            opacity: 0;
          }

          15% {
            opacity: 0.9;
          }

          100% {
            transform: translateY(110vh);
            opacity: 0;
          }
        }

        .animate-celebration-rain {
          animation-name: celebration-rain;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
          will-change: transform, opacity;
        }

        @keyframes result-appear {
          from {
            opacity: 0;
            transform: translateY(20px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-result-appear {
          animation: result-appear 0.8s ease-out both;
        }
      `}</style>
    </main>
  );
}
