
"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";

type TravelConditions = {
  destination: string;
  days: number;
  travelers: number;
  budget: number;
  style: string;
};

const formatBudget = (value: number) =>
  `${Math.round(value).toLocaleString("ko-KR")}만 원`;

const formatPreciseBudget = (value: number) =>
  `${new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 1 }).format(value)}만 원`;

const getDailyBudget = (conditions: TravelConditions) =>
  conditions.budget / conditions.travelers / conditions.days;

const getScenarioInsights = (
  baseline: TravelConditions,
  changed: TravelConditions
) => {
  const originalDaily = getDailyBudget(baseline);
  const changedDaily = getDailyBudget(changed);
  const dailyDifference = changedDaily - originalDaily;
  const dailyChangeRate = originalDaily === 0 ? 0 : (dailyDifference / originalDaily) * 100;
  const dayDifference = changed.days - baseline.days;
  const travelerDifference = changed.travelers - baseline.travelers;
  const budgetDifference = changed.budget - baseline.budget;

  const insights: string[] = [];

  if (dayDifference > 0) {
    insights.push(`여행 기간이 ${dayDifference}일 늘어났습니다. 총예산이 함께 늘지 않았다면 하루에 사용할 수 있는 금액이 줄어들 수 있으므로, 일정이 길어진 만큼 식비와 관광·쇼핑 지출의 일일 한도를 정해두는 편이 좋습니다.`);
  } else if (dayDifference < 0) {
    insights.push(`여행 기간이 ${Math.abs(dayDifference)}일 줄어들었습니다. 체류 시간이 짧아진 만큼 이동 동선을 압축하되, 무리하게 일정을 추가해 교통비나 식비가 늘지 않는지 살펴보세요.`);
  } else {
    insights.push("여행 기간은 동일합니다. 기간 변화 없이 예산과 인원 조건이 어떻게 달라졌는지 중심으로 비교할 수 있습니다.");
  }

  if (travelerDifference > 0) {
    insights.push(`여행 인원이 ${travelerDifference}명 늘었습니다. 총예산이 그대로라면 1인당 배정 가능한 금액이 줄어듭니다. 숙박비처럼 인원에 따라 분담할 수 있는 비용과 개인별 지출을 구분해 확인하세요.`);
  } else if (travelerDifference < 0) {
    insights.push(`여행 인원이 ${Math.abs(travelerDifference)}명 줄었습니다. 1인당 예산은 달라질 수 있지만 숙박·교통 등 일부 비용은 인원수에 비례해 줄지 않을 수 있으므로 실제 예약 조건을 확인해야 합니다.`);
  }

  if (Math.abs(dailyChangeRate) >= 1) {
    const direction = dailyDifference > 0 ? "증가" : "감소";
    insights.push(`1인 1일 예산은 ${formatPreciseBudget(originalDaily)}에서 ${formatPreciseBudget(changedDaily)}으로 ${Math.abs(dailyChangeRate).toFixed(1)}% ${direction}했습니다. 이 값은 여행의 여유도를 가늠하는 참고 지표이며, 실제 현지 물가나 예약 가격을 반영한 적정성 판정은 아닙니다.`);
  } else {
    insights.push(`1인 1일 예산은 ${formatPreciseBudget(originalDaily)}에서 ${formatPreciseBudget(changedDaily)}으로 거의 동일합니다. 총예산과 기간이 바뀌었더라도 1인 기준 일일 지출 규모는 비슷하게 유지됩니다.`);
  }

  if (budgetDifference !== 0) {
    insights.push(`총예산은 ${formatDifference(budgetDifference)} 변했습니다. 숙박과 교통처럼 사전에 금액이 확정되는 항목을 먼저 빼고, 남은 예산을 식비와 관광·쇼핑에 배분하는 방식으로 계획을 구체화해 보세요.`);
  }

  return insights;
};

const formatDifference = (value: number) => {
  if (value > 0) return `+${formatBudget(value)}`;
  if (value < 0) return `-${formatBudget(Math.abs(value))}`;
  return "변화 없음";
};

const getBreakdown = (budget: number, style: string) => {
  const ratios: Record<string, number[]> = {
    가성비: [0.3, 0.28, 0.17, 0.25],
    균형형: [0.35, 0.25, 0.15, 0.25],
    여유롭게: [0.4, 0.25, 0.15, 0.2],
  };

  const labels = ["숙박", "식비", "교통", "관광·쇼핑"];
  const selected = ratios[style] ?? ratios["균형형"];

  return labels.map((label, index) => ({
    label,
    amount: budget * selected[index],
    ratio: selected[index] * 100,
  }));
};

function ComparisonCard({
  title,
  tag,
  conditions,
}: {
  title: string;
  tag: string;
  conditions: TravelConditions;
}) {
  const breakdown = getBreakdown(conditions.budget, conditions.style);

  return (
    <article className="rounded-xl border border-white/10 bg-[#191D27] p-6 md:p-8">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold tracking-[2px] text-[#8498FF]">
          {tag}
        </span>
        <span className="text-[11px] text-white/35">
          {conditions.travelers}명 · {conditions.days}일
        </span>
      </div>

      <h3 className="mt-5 text-[21px] font-bold">{title}</h3>

      <p className="mt-2 text-[12px] text-white/40">
        {conditions.destination} · {conditions.style} 여행
      </p>

      <div className="mt-8 border-t border-white/10 pt-6">
        <p className="text-[11px] text-white/40">총 여행 예산</p>
        <p className="mt-2 text-[34px] font-bold tracking-[-1.5px]">
          {formatBudget(conditions.budget)}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-white/[0.04] p-4">
          <p className="text-[10px] text-white/40">1인당 예산</p>
          <p className="mt-2 text-[16px] font-bold">
            {formatBudget(conditions.budget / conditions.travelers)}
          </p>
        </div>
        <div className="rounded-lg bg-white/[0.04] p-4">
          <p className="text-[10px] text-white/40">1인 1일 예산</p>
          <p className="mt-2 text-[16px] font-bold">
            {formatPreciseBudget(getDailyBudget(conditions))}
          </p>
        </div>
      </div>

      <div className="mt-8">
        <p className="mb-5 text-[11px] font-semibold text-white/60">
          예상 지출 구성
        </p>

        <div className="mb-5 flex h-2 overflow-hidden rounded-full bg-white/10">
          {breakdown.map((item, index) => (
            <div
              key={item.label}
              style={{ width: `${item.ratio}%` }}
              className={
                index === 0
                  ? "bg-[#526BFF]"
                  : index === 1
                    ? "bg-[#8294FF]"
                    : index === 2
                      ? "bg-[#AAB5FF]"
                      : "bg-[#D0D5FF]"
              }
            />
          ))}
        </div>

        <div className="space-y-4">
          {breakdown.map((item) => (
            <div key={item.label}>
              <div className="mb-2 flex justify-between text-[12px]">
                <span className="text-white/55">{item.label}</span>
                <span>{formatBudget(item.amount)}</span>
              </div>

              <div className="h-1 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#7185FF]"
                  style={{ width: `${item.ratio}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function TravelPage() {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("3");
  const [travelers, setTravelers] = useState("2");
  const [budget, setBudget] = useState("100");
  const [style, setStyle] = useState("균형형");

  const [baseline, setBaseline] = useState<TravelConditions | null>(null);

  const [experimentDays, setExperimentDays] = useState(3);
  const [experimentTravelers, setExperimentTravelers] = useState(2);
  const [experimentBudget, setExperimentBudget] = useState(100);

  const [appliedExperiment, setAppliedExperiment] =
    useState<TravelConditions | null>(null);

  const inputRef = useRef<HTMLElement>(null);
  const experimentRef = useRef<HTMLElement>(null);
  const comparisonRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!baseline) return;

    const timer = window.setTimeout(() => {
      experimentRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 150);

    return () => window.clearTimeout(timer);
  }, [baseline]);

  useEffect(() => {
    if (!appliedExperiment) return;

    const timer = window.setTimeout(() => {
      comparisonRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 150);

    return () => window.clearTimeout(timer);
  }, [appliedExperiment]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const totalBudget = Number(budget);
    const totalDays = Number(days);
    const totalTravelers = Number(travelers);

    if (
      !destination.trim() ||
      !Number.isFinite(totalBudget) ||
      !Number.isFinite(totalDays) ||
      !Number.isFinite(totalTravelers) ||
      totalBudget <= 0 ||
      totalDays < 1 ||
      totalDays > 30 ||
      totalTravelers < 1 ||
      totalTravelers > 20
    ) {
      return;
    }

    const conditions: TravelConditions = {
      destination: destination.trim(),
      days: totalDays,
      travelers: totalTravelers,
      budget: totalBudget,
      style,
    };

    setBaseline(conditions);
    setExperimentDays(totalDays);
    setExperimentTravelers(totalTravelers);
    setExperimentBudget(totalBudget);
    setAppliedExperiment(null);
  };

  const runExperiment = () => {
    if (!baseline) return;

    if (
      experimentDays < 1 ||
      experimentDays > 30 ||
      experimentTravelers < 1 ||
      experimentTravelers > 20 ||
      experimentBudget <= 0
    ) {
      return;
    }

    setAppliedExperiment({
      ...baseline,
      days: experimentDays,
      travelers: experimentTravelers,
      budget: experimentBudget,
    });
  };

  const resetConditions = () => {
    setBaseline(null);
    setAppliedExperiment(null);

    window.setTimeout(() => {
      inputRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  const budgetDifference =
    baseline && appliedExperiment
      ? appliedExperiment.budget - baseline.budget
      : 0;

  const perPersonDailyBudget = baseline ? getDailyBudget(baseline) : 0;
  const changedPerPersonDailyBudget = appliedExperiment
    ? getDailyBudget(appliedExperiment)
    : 0;
  const scenarioInsights = baseline && appliedExperiment
    ? getScenarioInsights(baseline, appliedExperiment)
    : [];

  const planAdvice = baseline
    ? baseline.style === "가성비"
      ? [
          "숙박과 교통처럼 여행 전 미리 확정되는 비용부터 확인하면 예산을 관리하기 쉽습니다.",
          "관광·쇼핑 예산은 하루 단위로 나눠두고, 꼭 하고 싶은 활동을 우선순위로 정해 보세요.",
        ]
      : baseline.style === "여유롭게"
        ? [
            "일정 사이에 이동과 휴식 시간을 확보하면 여유로운 여행 스타일을 유지하기 좋습니다.",
            "숙박과 식사에 충분한 예산을 배정하되, 예약 전 취소·변경 조건도 함께 확인해 보세요.",
          ]
        : [
            "숙박·식비·교통·관광 예산을 고르게 배분하고, 예약이 필요한 항목부터 실제 가격을 확인해 보세요.",
            "하루 예산을 정해두면 특정 날짜에 지출이 몰리는 상황을 줄이는 데 도움이 됩니다.",
          ]
    : [];

  return (
    <main className="min-h-screen bg-[#111111] text-[#F2F0E9]">
      {/* Header */}
      <header className="flex h-[72px] items-center justify-between border-b border-white/15 px-6 md:px-12">
        <Link href="/" className="text-[17px] font-black tracking-[-1px]">
          WHAT IF<span className="text-[#526BFF]"> LAB.</span>
        </Link>

        <div className="hidden text-[10px] tracking-[2px] text-white/35 md:block">
          TRAVEL EXPERIMENT / 01
        </div>

        <Link
          href="/"
          className="text-[11px] tracking-[1px] text-white/55 transition hover:text-white"
        >
          ← BACK TO HOME
        </Link>
      </header>

      {/* Intro */}
      <section className="relative overflow-hidden border-b border-white/10 px-6 py-14 md:px-12 md:py-20">
        <div className="relative z-10 mx-auto max-w-[1400px]">
          <p className="mb-5 text-[11px] font-bold tracking-[2px] text-[#7185FF]">
            EXPERIMENT 01 — TRAVEL
          </p>

          <h1 className="text-[clamp(38px,6vw,72px)] font-black leading-[1.1] tracking-[-3px]">
            여행의 조건을 바꾸면
            <br />
            <span className="text-[#526BFF]">결과도 달라질까?</span>
          </h1>

          <p className="mt-6 max-w-[560px] text-[14px] leading-7 text-white/50">
            여행지와 예산, 여행 기간을 설정해 보세요.
            <br />
            하나의 조건을 바꿨을 때 달라지는 여행을 비교합니다.
          </p>
        </div>

        <div className="pointer-events-none absolute -right-20 top-0 h-[350px] w-[350px] rounded-full bg-[#526BFF]/10 blur-[120px]" />
      </section>

      {/* Basic Conditions */}
      <section
        ref={inputRef}
        className="scroll-mt-6 px-6 py-14 md:px-12 md:py-20"
      >
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-9 flex items-center justify-between">
              <div>
                <p className="text-[10px] tracking-[2px] text-[#7185FF]">
                  STEP 01
                </p>
                <h2 className="mt-2 text-[25px] font-bold tracking-[-1px]">
                  기본 여행 조건
                </h2>
              </div>

              <span className="text-[11px] text-white/30">
                YOUR CONDITIONS
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-7">
              <div>
                <label className="mb-3 block text-[12px] font-semibold text-white/75">
                  여행지
                </label>
                <input
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="어디로 떠나고 싶나요? (예: 후쿠오카)"
                  className="w-full rounded-lg border border-white/15 bg-[#191919] px-5 py-4 text-[14px] outline-none transition placeholder:text-white/25 focus:border-[#526BFF]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-3 block text-[12px] font-semibold text-white/75">
                    여행 기간
                  </label>
                  <div className="flex items-center rounded-lg border border-white/15 bg-[#191919] px-4 focus-within:border-[#526BFF]">
                    <input
                      type="number"
                      min="1"
                      max="30"
                      value={days}
                      onChange={(e) => setDays(e.target.value)}
                      className="w-full bg-transparent py-4 text-[15px] outline-none"
                      required
                    />
                    <span className="text-[12px] text-white/35">일</span>
                  </div>
                </div>

                <div>
                  <label className="mb-3 block text-[12px] font-semibold text-white/75">
                    여행 인원
                  </label>
                  <div className="flex items-center rounded-lg border border-white/15 bg-[#191919] px-4 focus-within:border-[#526BFF]">
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={travelers}
                      onChange={(e) => setTravelers(e.target.value)}
                      className="w-full bg-transparent py-4 text-[15px] outline-none"
                      required
                    />
                    <span className="text-[12px] text-white/35">명</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-3 block text-[12px] font-semibold text-white/75">
                  총 여행 예산
                </label>
                <div className="flex items-center rounded-lg border border-white/15 bg-[#191919] px-5 focus-within:border-[#526BFF]">
                  <input
                    type="number"
                    min="1"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full bg-transparent py-4 text-[15px] outline-none"
                    required
                  />
                  <span className="text-[12px] text-white/35">만원</span>
                </div>
                <p className="mt-2 text-[11px] text-white/30">
                  여행 전체에 사용할 수 있는 예산을 입력해 주세요.
                </p>
              </div>

              <div>
                <label className="mb-3 block text-[12px] font-semibold text-white/75">
                  여행 스타일
                </label>

                <div className="grid grid-cols-3 gap-2">
                  {["가성비", "균형형", "여유롭게"].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setStyle(item)}
                      className={`rounded-lg border px-3 py-4 text-[13px] transition ${
                        style === item
                          ? "border-[#526BFF] bg-[#526BFF]/15 text-white"
                          : "border-white/10 bg-[#191919] text-white/45 hover:border-white/30"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-between rounded-lg bg-[#526BFF] px-6 py-5 text-[14px] font-bold transition hover:bg-[#667CFF] active:scale-[0.99]"
              >
                <span>여행 시나리오 실험하기</span>
                <span className="text-xl transition group-hover:translate-y-1">
                  ↓
                </span>
              </button>
            </form>
          </div>

          {/* How it works */}
          <div className="flex flex-col justify-between gap-8">
            <div className="rounded-xl border border-white/10 bg-[#17191F] p-7 md:p-9">
              <p className="text-[10px] font-bold tracking-[2px] text-[#7185FF]">
                HOW IT WORKS
              </p>

              <h3 className="mt-5 text-[23px] font-bold leading-snug tracking-[-1px]">
                하나의 조건을 바꾸고,
                <br />
                새로운 가능성을 발견하세요.
              </h3>

              <div className="mt-9 space-y-7">
                {[
                  {
                    n: "01",
                    title: "조건 설정",
                    desc: "여행지, 기간, 예산 등 나만의 여행 조건을 입력합니다.",
                  },
                  {
                    n: "02",
                    title: "시나리오 생성",
                    desc: "예산이나 여행 기간을 바꾼 여러 상황을 계산합니다.",
                  },
                  {
                    n: "03",
                    title: "결과 비교",
                    desc: "각 상황에서 달라지는 비용과 선택지를 비교합니다.",
                  },
                ].map((item) => (
                  <div key={item.n} className="flex gap-5">
                    <span className="text-[12px] font-bold text-[#7185FF]">
                      {item.n}
                    </span>
                    <div>
                      <p className="text-[14px] font-semibold">{item.title}</p>
                      <p className="mt-2 text-[12px] leading-6 text-white/40">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-l-2 border-[#526BFF] py-2 pl-5">
              <p className="text-[12px] leading-6 text-white/45">
                WHAT IF LAB은 단순히 최저가를 찾는 서비스가 아닙니다.
                <br />
                조건이 달라졌을 때 가능한 선택과 결과를 탐색하는 실험실입니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experiment Controls */}
      {baseline && (
        <section
          ref={experimentRef}
          className="experiment-section scroll-mt-0 border-t border-white/10 bg-[#151820] px-6 py-16 md:px-12 md:py-20"
        >
          <div className="mx-auto max-w-[1200px]">
            <p className="text-[10px] font-bold tracking-[2px] text-[#7185FF]">
              STEP 02 — CHANGE YOUR CONDITIONS
            </p>

            <h2 className="mt-4 text-[clamp(30px,4vw,46px)] font-bold tracking-[-2px]">
              만약 조건을 바꾼다면?
            </h2>

            <p className="mt-4 text-[13px] leading-7 text-white/45">
              처음 설정한 여행 계획을 기준으로 원하는 조건을 변경해 보세요.
              <br />
              새로운 조건에 따라 예상 비용과 여행의 구성이 달라집니다.
            </p>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {/* Days */}
              <div className="rounded-xl border border-white/10 bg-[#1B1F29] p-6">
                <p className="text-[11px] font-semibold text-white/50">
                  여행 기간
                </p>

                <div className="mt-5 flex items-end justify-between">
                  <span className="text-[34px] font-bold tracking-[-1px]">
                    {experimentDays}
                    <span className="ml-1 text-[15px] text-white/45">일</span>
                  </span>
                  <span className="text-[10px] text-white/30">
                    기본 {baseline.days}일
                  </span>
                </div>

                <input
                  type="range"
                  min="1"
                  max="30"
                  value={experimentDays}
                  onChange={(e) => setExperimentDays(Number(e.target.value))}
                  className="mt-7 w-full cursor-pointer accent-[#526BFF]"
                />

                <div className="mt-2 flex justify-between text-[10px] text-white/30">
                  <span>1일</span>
                  <span>30일</span>
                </div>
              </div>

              {/* Travelers */}
              <div className="rounded-xl border border-white/10 bg-[#1B1F29] p-6">
                <p className="text-[11px] font-semibold text-white/50">
                  여행 인원
                </p>

                <div className="mt-5 flex items-end justify-between">
                  <span className="text-[34px] font-bold tracking-[-1px]">
                    {experimentTravelers}
                    <span className="ml-1 text-[15px] text-white/45">명</span>
                  </span>
                  <span className="text-[10px] text-white/30">
                    기본 {baseline.travelers}명
                  </span>
                </div>

                <input
                  type="range"
                  min="1"
                  max="20"
                  value={experimentTravelers}
                  onChange={(e) =>
                    setExperimentTravelers(Number(e.target.value))
                  }
                  className="mt-7 w-full cursor-pointer accent-[#526BFF]"
                />

                <div className="mt-2 flex justify-between text-[10px] text-white/30">
                  <span>1명</span>
                  <span>20명</span>
                </div>
              </div>

              {/* Budget */}
              <div className="rounded-xl border border-white/10 bg-[#1B1F29] p-6">
                <p className="text-[11px] font-semibold text-white/50">
                  총 여행 예산
                </p>

                <div className="mt-5 flex items-end justify-between">
                  <span className="text-[34px] font-bold tracking-[-1px]">
                    {experimentBudget.toLocaleString("ko-KR")}
                    <span className="ml-1 text-[15px] text-white/45">만 원</span>
                  </span>
                  <span className="text-[10px] text-white/30">
                    기본 {baseline.budget.toLocaleString("ko-KR")}만 원
                  </span>
                </div>

                <input
                  type="range"
                  min="10"
                  max="1000"
                  step="10"
                  value={experimentBudget}
                  onChange={(e) =>
                    setExperimentBudget(Number(e.target.value))
                  }
                  className="mt-7 w-full cursor-pointer accent-[#526BFF]"
                />

                <div className="mt-2 flex justify-between text-[10px] text-white/30">
                  <span>10만 원</span>
                  <span>1,000만 원</span>
                </div>

                <input
                  type="number"
                  min="1"
                  value={experimentBudget}
                  onChange={(e) =>
                    setExperimentBudget(Number(e.target.value))
                  }
                  className="mt-5 w-full rounded-md border border-white/10 bg-[#111111] px-3 py-3 text-[13px] outline-none focus:border-[#526BFF]"
                />
              </div>
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-7 md:flex-row md:items-center">
              <div>
                <p className="text-[13px] font-semibold">
                  현재 계획과 변경된 계획을 비교해 보세요.
                </p>
                <p className="mt-2 text-[11px] text-white/35">
                  조건을 원하는 만큼 조절한 후 실험을 실행할 수 있습니다.
                </p>
              </div>

              <button
                onClick={runExperiment}
                disabled={
                  !Number.isFinite(experimentBudget) ||
                  experimentBudget <= 0
                }
                className="group flex w-full items-center justify-between gap-10 rounded-lg bg-[#526BFF] px-6 py-5 text-[13px] font-bold transition hover:bg-[#667CFF] disabled:cursor-not-allowed disabled:opacity-40 md:w-auto"
              >
                <span>변경한 조건으로 다시 실험하기</span>
                <span className="text-xl transition group-hover:translate-y-1">
                  ↓
                </span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Comparison Results */}
      {baseline && appliedExperiment && (
        <section
          ref={comparisonRef}
          className="comparison-section scroll-mt-0 border-t border-white/10 bg-[#111111] px-6 py-16 md:px-12 md:py-20"
        >
          <div className="mx-auto max-w-[1200px]">
            <p className="text-[10px] font-bold tracking-[2px] text-[#7185FF]">
              STEP 03 — SCENARIO COMPARISON
            </p>

            <h2 className="mt-4 text-[clamp(30px,4vw,46px)] font-bold tracking-[-2px]">
              선택에 따라 달라진 결과
            </h2>

            <p className="mt-3 text-[13px] text-white/40">
              {baseline.destination} 여행의 두 가지 계획을 비교합니다.
            </p>

            {/* Plan Diagnosis */}
            <div className="mt-9 overflow-hidden rounded-xl border border-white/10 bg-[#191D27]">
              <div className="border-b border-white/10 px-6 py-5 md:px-8">
                <p className="text-[10px] font-bold tracking-[2px] text-[#8498FF]">
                  YOUR TRAVEL PLAN
                </p>
                <h3 className="mt-3 text-[21px] font-bold tracking-[-0.7px]">
                  먼저, 현재 여행 계획을 살펴볼게요.
                </h3>
                <p className="mt-2 text-[12px] leading-6 text-white/40">
                  입력한 예산을 여행 인원과 기간으로 나눠 계획의 규모를 확인합니다.
                  실제 항공권·숙박 요금이나 여행지 평균 물가를 조회한 값은 아닙니다.
                </p>
              </div>

              <div className="grid gap-px bg-white/10 md:grid-cols-3">
                <div className="bg-[#191D27] p-6">
                  <p className="text-[11px] text-white/40">1인당 총예산</p>
                  <p className="mt-3 text-[25px] font-bold tracking-[-1px]">
                    {formatBudget(baseline.budget / baseline.travelers)}
                  </p>
                  <p className="mt-2 text-[11px] text-white/30">
                    총 {baseline.travelers}명 기준
                  </p>
                </div>
                <div className="bg-[#191D27] p-6">
                  <p className="text-[11px] text-white/40">1인 1일 예산</p>
                  <p className="mt-3 text-[25px] font-bold tracking-[-1px]">
                    {formatPreciseBudget(perPersonDailyBudget)}
                  </p>
                  <p className="mt-2 text-[11px] text-white/30">
                    {baseline.days}일 일정 기준
                  </p>
                </div>
                <div className="bg-[#191D27] p-6">
                  <p className="text-[11px] text-white/40">선택한 여행 스타일</p>
                  <p className="mt-3 text-[25px] font-bold tracking-[-1px]">
                    {baseline.style}
                  </p>
                  <p className="mt-2 text-[11px] text-white/30">
                    지출 구성에 반영
                  </p>
                </div>
              </div>

              <div className="grid gap-8 px-6 py-6 md:grid-cols-[0.8fr_1.2fr] md:px-8 md:py-8">
                <div>
                  <p className="text-[10px] font-bold tracking-[2px] text-[#8498FF]">
                    PLAN CHECK
                  </p>
                  <h4 className="mt-3 text-[17px] font-bold">
                    예산을 실제 비용과 대조해 보세요.
                  </h4>
                  <p className="mt-3 text-[12px] leading-6 text-white/45">
                    현재 입력값만으로 예산이 충분하다고 단정할 수는 없습니다.
                    항공권과 숙박비를 먼저 확인한 뒤, 남은 금액으로 식비와
                    현지 활동 예산을 조정하는 것이 좋습니다.
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-[2px] text-[#8498FF]">
                    PERSONALIZED TIPS
                  </p>
                  <ul className="mt-3 space-y-3">
                    {planAdvice.map((advice, index) => (
                      <li key={index} className="flex gap-3 text-[12px] leading-6 text-white/65">
                        <span className="mt-[1px] font-bold text-[#8498FF]">0{index + 1}</span>
                        <span>{advice}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="border-t border-white/10 px-6 py-4 md:px-8">
                <p className="text-[10px] leading-5 text-white/30">
                  현재 추천은 입력한 조건과 여행 스타일을 바탕으로 한 기본 가이드입니다.
                  여행지별 평균 비용·실시간 가격·AI 분석 기능은 외부 데이터 및 AI 연결이 필요합니다.
                </p>
              </div>
            </div>

            {/* Difference Summary */}
            <div className="mt-9 grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-[#191D27] p-6">
                <p className="text-[11px] text-white/40">총예산 변화</p>
                <p
                  className={`mt-3 text-[24px] font-bold ${
                    budgetDifference > 0
                      ? "text-[#FFB18A]"
                      : budgetDifference < 0
                        ? "text-[#8BE0B5]"
                        : "text-white"
                  }`}
                >
                  {formatDifference(budgetDifference)}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#191D27] p-6">
                <p className="text-[11px] text-white/40">여행 기간 변화</p>
                <p className="mt-3 text-[24px] font-bold">
                  {appliedExperiment.days - baseline.days > 0 ? "+" : ""}
                  {appliedExperiment.days - baseline.days}일
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#191D27] p-6">
                <p className="text-[11px] text-white/40">인원 변화</p>
                <p className="mt-3 text-[24px] font-bold">
                  {appliedExperiment.travelers - baseline.travelers > 0
                    ? "+"
                    : ""}
                  {appliedExperiment.travelers - baseline.travelers}명
                </p>
              </div>
            </div>

            {/* Comparison Cards */}
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <ComparisonCard
                title="처음 설정한 여행"
                tag="BASELINE"
                conditions={baseline}
              />

              <ComparisonCard
                title="조건을 변경한 여행"
                tag="WHAT IF"
                conditions={appliedExperiment}
              />
            </div>

            {/* Analysis */}
            <div className="mt-8 rounded-xl border border-[#526BFF]/30 bg-[#526BFF]/[0.07] p-6 md:p-8">
              <p className="text-[10px] font-bold tracking-[2px] text-[#8498FF]">
                EXPERIMENT INSIGHT
              </p>

              <h3 className="mt-4 text-[20px] font-bold">
                조건을 바꾸자 다음과 같은 변화가 생겼습니다.
              </h3>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-white/10 bg-black/10 p-4">
                  <p className="text-[10px] text-white/40">기존 1인 1일 예산</p>
                  <p className="mt-2 text-[20px] font-bold">{formatPreciseBudget(perPersonDailyBudget)}</p>
                  <p className="mt-1 text-[10px] text-white/30">{baseline.travelers}명 · {baseline.days}일 기준</p>
                </div>
                <div className="rounded-lg border border-[#7185FF]/30 bg-[#526BFF]/10 p-4">
                  <p className="text-[10px] text-white/50">변경 후 1인 1일 예산</p>
                  <p className="mt-2 text-[20px] font-bold">{formatPreciseBudget(changedPerPersonDailyBudget)}</p>
                  <p className="mt-1 text-[10px] text-white/35">{appliedExperiment.travelers}명 · {appliedExperiment.days}일 기준</p>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-[12px] leading-7 text-white/65">
                {scenarioInsights.map((insight, index) => (
                  <div key={index} className="flex gap-3">
                    <span className="shrink-0 font-bold text-[#8498FF]">0{index + 1}</span>
                    <p>{insight}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 text-[11px] leading-6 text-white/30">
              ※ 이 결과는 입력한 총예산을 기준으로 항목별 지출 비율을 배분한
              가상 시뮬레이션입니다. 실제 항공권, 숙박, 관광지 가격이나 인원별
              할인 효과를 조회한 결과는 아닙니다.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() =>
                  experimentRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  })
                }
                className="rounded-lg bg-[#526BFF] px-6 py-4 text-[13px] font-bold transition hover:bg-[#667CFF]"
              >
                다른 조건으로 다시 실험하기 ↗
              </button>

              <button
                onClick={resetConditions}
                className="rounded-lg border border-white/15 px-6 py-4 text-[13px] text-white/60 transition hover:border-white/40 hover:text-white"
              >
                처음부터 다시 설정하기
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="flex items-center justify-between border-t border-white/10 px-6 py-8 md:px-12">
        <Link href="/" className="text-[13px] font-black">
          WHAT IF<span className="text-[#526BFF]"> LAB.</span>
        </Link>
        <span className="text-[10px] tracking-[1px] text-white/30">
          TRAVEL EXPERIMENT / 01
        </span>
      </footer>

      {/* Animations */}
      <style jsx>{`
        .experiment-section,
        .comparison-section {
          animation: sectionAppear 0.7s ease-out both;
        }

        @keyframes sectionAppear {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .experiment-section,
          .comparison-section {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}