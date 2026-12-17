"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";

type ScenarioId = "now" | "wait" | "alternative" | "skip";

type Scenario = {
  id: ScenarioId;
  title: string;
  subtitle: string;
  description: string;
  cost: number;
  timing: string;
};

const money = (value: number) =>
  `${Math.round(Math.abs(value)).toLocaleString("ko-KR")}원`;

export default function ConsumptionPage() {
  const [item, setItem] = useState("무선 이어폰");
  const [price, setPrice] = useState("180000");
  const [monthlyBudget, setMonthlyBudget] = useState("500000");
  const [availableMoney, setAvailableMoney] = useState("800000");
  const [alternativePrice, setAlternativePrice] = useState("120000");
  const [priority, setPriority] = useState("필요한 소비");
  const [submitted, setSubmitted] = useState(false);
  const [selectedScenario, setSelectedScenario] = useState<ScenarioId>("wait");

  const values = {
    price: Number(price),
    monthlyBudget: Number(monthlyBudget),
    availableMoney: Number(availableMoney),
    alternativePrice: Number(alternativePrice),
  };

  const valid =
    item.trim().length > 0 &&
    Object.values(values).every(
      (value) => Number.isFinite(value) && value >= 0
    ) &&
    values.price > 0 &&
    values.monthlyBudget > 0;

  const scenarios: Scenario[] = useMemo(
    () => [
      {
        id: "now",
        title: "지금 구매",
        subtitle: "원하는 제품을 바로 선택",
        description: "구매를 미루지 않는 대신 현재 자금에서 제품 가격만큼 지출합니다.",
        cost: values.price,
        timing: "즉시 지출",
      },
      {
        id: "wait",
        title: "구매 미루기",
        subtitle: "한 달 뒤 다시 판단",
        description: "당장 지출하지 않고, 시간이 지난 뒤에도 필요한지 다시 확인합니다.",
        cost: 0,
        timing: "현재 지출 없음",
      },
      {
        id: "alternative",
        title: "저렴한 대안 선택",
        subtitle: "비용을 낮춰 구매",
        description: "대체 제품이 목적과 조건에 맞는다면 초기 지출을 줄일 수 있습니다.",
        cost: values.alternativePrice,
        timing: "대안 제품 구매",
      },
      {
        id: "skip",
        title: "이번에는 구매하지 않기",
        subtitle: "자금을 다른 곳에 사용",
        description: "구매를 진행하지 않고 해당 금액을 다른 소비나 저축에 남겨둡니다.",
        cost: 0,
        timing: "지출 없음",
      },
    ],
    [values.alternativePrice, values.price]
  );

  const chosen = scenarios.find((scenario) => scenario.id === selectedScenario) ?? scenarios[1];
  const remaining = values.availableMoney - chosen.cost;
  const savingsVsNow = values.price - chosen.cost;
  const budgetUse = (chosen.cost / values.monthlyBudget) * 100;
  const alternativeIsCheaper = values.alternativePrice < values.price;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!valid) return;

    setSubmitted(true);
    setSelectedScenario("wait");

    requestAnimationFrame(() => {
      document.getElementById("consumption-experiment")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  const showResult = () => {
    document.getElementById("consumption-result")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const reset = () => {
    setSubmitted(false);
    setSelectedScenario("wait");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const priorityInsight = () => {
    if (priority === "필요한 소비") {
      return "필요한 소비라면 구매 여부뿐 아니라 필요한 시점도 중요합니다. 당장 사용해야 하는 물건인지, 한 달 정도 미뤄도 불편이 없는지 먼저 구분해 보세요.";
    }
    if (priority === "갖고 싶은 소비") {
      return "갖고 싶은 소비라면 원하는 제품에서 얻을 만족과 추가 지출을 함께 비교해 보세요. 대안 제품으로도 원하는 목적을 충분히 달성할 수 있는지가 판단 기준이 됩니다.";
    }
    return "충동적인 소비라고 느껴진다면 구매를 잠시 보류하는 선택도 비교해 볼 만합니다. 시간이 지난 뒤에도 같은 제품을 원한다면 그때 예산과 필요성을 다시 확인할 수 있습니다.";
  };

  const chosenAnalysis = () => {
    if (selectedScenario === "now") {
      if (remaining < 0) {
        return `현재 사용 가능 자금보다 ${money(Math.abs(remaining))} 더 큰 지출입니다. 구매를 진행하려면 다른 자금 마련이나 지출 조정이 필요합니다.`;
      }
      if (chosen.cost > values.monthlyBudget) {
        return `구매 금액이 이번 달 소비 예산을 ${money(chosen.cost - values.monthlyBudget)} 초과합니다. 월 예산을 조정할 수 있는지 먼저 확인해 보세요.`;
      }
      return `현재 입력한 사용 가능 자금 안에서 구매할 수 있으며, 구매 후 ${money(remaining)}이 남습니다. 다만 남은 금액이 다른 예정 지출까지 감당할 수 있는지는 별도로 확인해야 합니다.`;
    }

    if (selectedScenario === "alternative") {
      if (!alternativeIsCheaper) {
        return "입력한 대안 가격이 원래 제품보다 저렴하지 않습니다. 가격 외에 기능이나 품질 차이를 비교할 근거가 없다면 대안 선택의 비용상 이점은 크지 않습니다.";
      }
      return `원래 제품을 구매하는 경우보다 ${money(savingsVsNow)} 적게 지출하고, 사용 가능 자금은 ${money(remaining)} 남습니다. 다만 대안 제품이 실제로 필요한 기능을 충족하는지 확인해야 합니다.`;
    }

    if (selectedScenario === "wait") {
      return `현재 지출을 보류하면 ${money(values.price)}을 당장 사용하지 않고 남겨둘 수 있습니다. 한 달 뒤에도 필요성이 유지되는지, 그때의 예산 상황은 어떤지 다시 판단하는 방식입니다.`;
    }

    return `이번 구매를 진행하지 않으면 ${money(values.price)}을 다른 목적에 사용할 수 있습니다. 다만 구매하지 않기로 한 결정이 실제 필요를 해결하는지는 함께 생각해 보세요.`;
  };

  const differenceLabel =
    savingsVsNow > 0
      ? `지금 구매보다 ${money(savingsVsNow)} 덜 지출`
      : savingsVsNow < 0
        ? `지금 구매보다 ${money(Math.abs(savingsVsNow))} 더 지출`
        : "지금 구매와 지출 금액 동일";

  return (
    <main className="min-h-screen bg-[#111111] text-[#F2F0E9]">
      <header className="flex h-[72px] items-center justify-between border-b border-white/15 px-6 md:px-12">
        <Link href="/" className="text-[17px] font-black tracking-[-1px]">
          WHAT IF<span className="text-[#526BFF]"> LAB.</span>
        </Link>
        <span className="hidden text-[10px] tracking-[2px] text-white/35 md:block">
          DAILY DECISION / 02
        </span>
        <Link href="/" className="text-[11px] tracking-[1px] text-white/55 transition hover:text-white">
          ← BACK TO HOME
        </Link>
      </header>

      <section className="relative overflow-hidden border-b border-white/10 px-6 py-14 md:px-12 md:py-20">
        <div className="relative z-10 mx-auto max-w-[1200px]">
          <p className="mb-5 text-[11px] font-bold tracking-[2px] text-[#7185FF]">
            EXPERIMENT 02 — CONSUMPTION
          </p>
          <h1 className="text-[clamp(38px,6vw,68px)] font-black leading-[1.1] tracking-[-3px]">
            지금 사는 게 좋을까,
            <br />
            <span className="text-[#526BFF]">다른 선택은 어떨까?</span>
          </h1>
          <p className="mt-6 max-w-[640px] text-[14px] leading-7 text-white/50">
            구매하려는 물건과 현재 소비 여력을 입력해 보세요.
            <br />
            선택하지 않은 대안까지 비교해 결정의 차이를 살펴봅니다.
          </p>
        </div>
        <div className="pointer-events-none absolute -right-20 top-0 h-[350px] w-[350px] rounded-full bg-[#526BFF]/10 blur-[120px]" />
      </section>

      <section className="px-6 py-14 md:px-12 md:py-20">
        <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-9 flex items-center justify-between">
              <div>
                <p className="text-[10px] tracking-[2px] text-[#7185FF]">STEP 01</p>
                <h2 className="mt-2 text-[25px] font-bold tracking-[-1px]">소비 상황 설정</h2>
              </div>
              <span className="text-[11px] text-white/30">YOUR CONDITIONS</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-7">
              <div>
                <label className="mb-3 block text-[12px] font-semibold text-white/75">구매하려는 제품</label>
                <input value={item} onChange={(e) => setItem(e.target.value)} placeholder="예: 무선 이어폰, 운동화, 화장품" className="w-full rounded-lg border border-white/15 bg-[#191919] px-5 py-4 text-[14px] outline-none transition placeholder:text-white/25 focus:border-[#526BFF]" required />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-3 block text-[12px] font-semibold text-white/75">구매 가격</label>
                  <div className="flex items-center rounded-lg border border-white/15 bg-[#191919] px-4 focus-within:border-[#526BFF]">
                    <input type="number" min="1" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full bg-transparent py-4 text-[15px] outline-none" required />
                    <span className="text-[12px] text-white/35">원</span>
                  </div>
                </div>
                <div>
                  <label className="mb-3 block text-[12px] font-semibold text-white/75">저렴한 대안 가격</label>
                  <div className="flex items-center rounded-lg border border-white/15 bg-[#191919] px-4 focus-within:border-[#526BFF]">
                    <input type="number" min="0" value={alternativePrice} onChange={(e) => setAlternativePrice(e.target.value)} className="w-full bg-transparent py-4 text-[15px] outline-none" />
                    <span className="text-[12px] text-white/35">원</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-3 block text-[12px] font-semibold text-white/75">이번 달 소비 예산</label>
                  <div className="flex items-center rounded-lg border border-white/15 bg-[#191919] px-4 focus-within:border-[#526BFF]">
                    <input type="number" min="1" value={monthlyBudget} onChange={(e) => setMonthlyBudget(e.target.value)} className="w-full bg-transparent py-4 text-[15px] outline-none" required />
                    <span className="text-[12px] text-white/35">원</span>
                  </div>
                </div>
                <div>
                  <label className="mb-3 block text-[12px] font-semibold text-white/75">현재 사용 가능한 자금</label>
                  <div className="flex items-center rounded-lg border border-white/15 bg-[#191919] px-4 focus-within:border-[#526BFF]">
                    <input type="number" min="0" value={availableMoney} onChange={(e) => setAvailableMoney(e.target.value)} className="w-full bg-transparent py-4 text-[15px] outline-none" required />
                    <span className="text-[12px] text-white/35">원</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-3 block text-[12px] font-semibold text-white/75">이번 소비에서 가장 중요한 기준</label>
                <div className="grid grid-cols-3 gap-2">
                  {["필요한 소비", "갖고 싶은 소비", "충동적인 소비"].map((option) => (
                    <button key={option} type="button" onClick={() => setPriority(option)} className={`rounded-lg border px-2 py-4 text-[12px] transition ${priority === option ? "border-[#526BFF] bg-[#526BFF]/15 text-white" : "border-white/10 bg-[#191919] text-white/45 hover:border-white/30"}`}>
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" disabled={!valid} className="group flex w-full items-center justify-between rounded-lg bg-[#526BFF] px-6 py-5 text-[14px] font-bold transition hover:bg-[#667CFF] disabled:cursor-not-allowed disabled:opacity-40">
                <span>선택지 비교하기</span>
                <span className="text-xl transition group-hover:translate-y-1">↓</span>
              </button>
            </form>
          </div>

          <aside className="flex flex-col justify-between gap-8">
            <div className="rounded-xl border border-white/10 bg-[#17191F] p-7 md:p-9">
              <p className="text-[10px] font-bold tracking-[2px] text-[#7185FF]">ABOUT THIS EXPERIMENT</p>
              <h3 className="mt-5 text-[23px] font-bold leading-snug tracking-[-1px]">
                하나의 구매 결정,
                <br />
                네 가지 다른 결과.
              </h3>
              <p className="mt-5 text-[13px] leading-7 text-white/45">
                가격만 비교하는 대신 구매 시점과 대안까지 바꿔 봅니다. 선택에 따라 달라지는 지출과 남는 자금을 확인하고, 결정 전에 고려할 점을 정리합니다.
              </p>
              <div className="mt-8 space-y-5 border-t border-white/10 pt-7">
                {[
                  ["01", "상황 입력", "제품 가격과 현재 소비 여력을 설정합니다."],
                  ["02", "선택지 탐색", "지금 구매, 보류, 대안, 구매 포기를 비교합니다."],
                  ["03", "차이 분석", "네 선택의 비용과 각 선택이 갖는 의미를 확인합니다."],
                ].map(([number, title, description]) => (
                  <div key={number} className="flex gap-5">
                    <span className="text-[12px] font-bold text-[#7185FF]">{number}</span>
                    <div>
                      <p className="text-[14px] font-semibold">{title}</p>
                      <p className="mt-2 text-[12px] leading-6 text-white/40">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="border-l-2 border-[#526BFF] py-2 pl-5">
              <p className="text-[12px] leading-6 text-white/45">
                WHAT IF LAB은 구매를 대신 결정하지 않습니다.
                <br />
                선택하지 않은 대안의 결과까지 비교할 수 있도록 돕습니다.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {submitted && (
        <section id="consumption-experiment" className="scroll-mt-6 border-t border-white/10 bg-[#151820] px-6 py-16 md:px-12 md:py-20">
          <div className="mx-auto max-w-[1200px]">
            <p className="text-[10px] font-bold tracking-[2px] text-[#7185FF]">STEP 02 — EXPLORE YOUR OPTIONS</p>
            <h2 className="mt-4 text-[clamp(30px,4vw,46px)] font-bold tracking-[-2px]">어떤 선택이 가능할까요?</h2>
            <p className="mt-4 text-[13px] leading-7 text-white/45">
              <span className="text-white">{item}</span>을 구매하는 네 가지 방법입니다. 카드를 선택해 비교하고 싶은 상황을 골라보세요.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {scenarios.map((scenario, index) => (
                <button key={scenario.id} type="button" onClick={() => setSelectedScenario(scenario.id)} className={`rounded-xl border p-5 text-left transition ${selectedScenario === scenario.id ? "border-[#7185FF] bg-[#526BFF]/15" : "border-white/10 bg-[#1B1F29] hover:border-white/30"}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-[1px] text-[#8498FF]">OPTION 0{index + 1}</span>
                    {selectedScenario === scenario.id && <span className="text-[10px] font-semibold text-[#AAB5FF]">선택됨</span>}
                  </div>
                  <h3 className="mt-5 text-[16px] font-bold">{scenario.title}</h3>
                  <p className="mt-2 text-[11px] font-medium text-white/55">{scenario.subtitle}</p>
                  <p className="mt-4 min-h-[60px] text-[11px] leading-5 text-white/40">{scenario.description}</p>
                  <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="text-[10px] text-white/35">{scenario.timing}</p>
                    <p className="mt-1 text-[19px] font-bold">{money(scenario.cost)}</p>
                    <p className="mt-1 text-[10px] text-white/35">현재 발생하는 지출</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-7 md:flex-row md:items-center">
              <div>
                <p className="text-[13px] font-semibold">비교할 선택: {chosen.title}</p>
                <p className="mt-2 text-[11px] text-white/35">선택을 바꾸면 아래 분석 내용도 함께 달라집니다.</p>
              </div>
              <button type="button" onClick={showResult} className="w-full rounded-lg bg-[#526BFF] px-6 py-5 text-[13px] font-bold transition hover:bg-[#667CFF] md:w-auto">
                선택 차이 분석하기 ↓
              </button>
            </div>
          </div>
        </section>
      )}

      {submitted && (
        <section id="consumption-result" className="scroll-mt-6 border-t border-white/10 px-6 py-16 md:px-12 md:py-20">
          <div className="mx-auto max-w-[1200px]">
            <p className="text-[10px] font-bold tracking-[2px] text-[#7185FF]">STEP 03 — DECISION ANALYSIS</p>
            <h2 className="mt-4 text-[clamp(30px,4vw,46px)] font-bold tracking-[-2px]">선택에 따라 무엇이 달라질까?</h2>
            <p className="mt-3 text-[13px] text-white/40">{item} · {priority}</p>

            <div className="mt-9 rounded-xl border border-[#7185FF]/30 bg-[#526BFF]/10 p-6 md:p-8">
              <p className="text-[10px] font-bold tracking-[2px] text-[#AAB5FF]">YOUR SELECTED OPTION</p>
              <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div>
                  <h3 className="text-[25px] font-bold">{chosen.title}</h3>
                  <p className="mt-2 text-[13px] leading-6 text-white/55">{chosenAnalysis()}</p>
                </div>
                <div className="shrink-0 md:text-right">
                  <p className="text-[11px] text-white/40">현재 발생하는 지출</p>
                  <p className="mt-1 text-[28px] font-bold">{money(chosen.cost)}</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <div className="mb-5">
                <p className="text-[10px] font-bold tracking-[2px] text-[#7185FF]">SIDE-BY-SIDE COMPARISON</p>
                <h3 className="mt-2 text-[20px] font-bold">네 가지 선택의 비용 비교</h3>
                <p className="mt-2 text-[12px] text-white/40">현재 입력한 사용 가능 자금을 기준으로 계산한 금액입니다.</p>
              </div>
              <div className="overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full min-w-[620px] text-left text-[12px]">
                  <thead className="bg-white/[0.04] text-white/45">
                    <tr>
                      <th className="px-5 py-4 font-medium">선택지</th>
                      <th className="px-5 py-4 font-medium">현재 지출</th>
                      <th className="px-5 py-4 font-medium">남는 사용 가능 자금</th>
                      <th className="px-5 py-4 font-medium">지금 구매 대비 지출 차이</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scenarios.map((scenario) => {
                      const scenarioRemaining = values.availableMoney - scenario.cost;
                      const difference = values.price - scenario.cost;
                      return (
                        <tr key={scenario.id} className={`border-t border-white/10 ${selectedScenario === scenario.id ? "bg-[#526BFF]/10" : ""}`}>
                          <td className="px-5 py-4 font-semibold">
                            {scenario.title}
                            {selectedScenario === scenario.id && <span className="ml-2 text-[10px] text-[#AAB5FF]">현재 선택</span>}
                          </td>
                          <td className="px-5 py-4">{money(scenario.cost)}</td>
                          <td className={`px-5 py-4 ${scenarioRemaining < 0 ? "text-orange-300" : ""}`}>
                            {scenarioRemaining < 0 ? `-${money(Math.abs(scenarioRemaining))}` : money(scenarioRemaining)}
                          </td>
                          <td className="px-5 py-4 text-white/60">
                            {difference > 0 ? `${money(difference)} 덜 지출` : difference < 0 ? `${money(Math.abs(difference))} 더 지출` : "차이 없음"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-[#191D27] p-6 md:p-7">
                <p className="text-[10px] font-bold tracking-[2px] text-[#7185FF]">OPPORTUNITY COST</p>
                <h3 className="mt-3 text-[18px] font-bold">이 선택으로 달라지는 금액</h3>
                <p className="mt-4 text-[24px] font-bold">{differenceLabel}</p>
                <p className="mt-3 text-[12px] leading-6 text-white/45">
                  지금 구매하는 경우와 비교했을 때 선택한 시나리오에서 발생하는 지출 차이입니다. 절약한 금액이 곧 만족도나 제품 가치의 차이를 뜻하지는 않습니다.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#191D27] p-6 md:p-7">
                <p className="text-[10px] font-bold tracking-[2px] text-[#7185FF]">YOUR PRIORITY</p>
                <h3 className="mt-3 text-[18px] font-bold">{priority}에 따른 판단 기준</h3>
                <p className="mt-4 text-[12px] leading-7 text-white/55">{priorityInsight()}</p>
              </div>
            </div>

            <div className="mt-8 border-l-2 border-[#526BFF] py-2 pl-5">
              <p className="text-[10px] font-bold tracking-[2px] text-[#AAB5FF]">BEFORE YOU DECIDE</p>
              <p className="mt-3 text-[14px] font-semibold">마지막으로 확인해 보세요.</p>
              <p className="mt-2 text-[12px] leading-6 text-white/50">
                {selectedScenario === "now"
                  ? "구매 후 남는 자금으로 이번 달의 다른 예정 지출도 감당할 수 있나요?"
                  : selectedScenario === "alternative"
                    ? "대안 제품이 원래 제품에서 중요하게 생각한 기능과 조건을 충족하나요?"
                    : selectedScenario === "wait"
                      ? "한 달 뒤에도 이 제품이 필요할 것이라고 생각하나요?"
                      : "구매하지 않기로 했을 때 이 물건이 필요했던 목적은 다른 방법으로 해결할 수 있나요?"}
              </p>
            </div>

            <p className="mt-8 text-[11px] leading-6 text-white/30">
              ※ 입력한 금액을 바탕으로 계산한 단순 시뮬레이션입니다. 미래 소득, 할인 가능성, 실제 상품의 품질이나 만족도는 반영하지 않습니다. 한 달 뒤 구매 시나리오는 현재 지출을 보류하는 것으로 계산하며, 다음 달 예산이나 가격 변동은 예측하지 않습니다.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => document.getElementById("consumption-experiment")?.scrollIntoView({ behavior: "smooth", block: "start" })} className="rounded-lg bg-[#526BFF] px-6 py-4 text-[13px] font-bold transition hover:bg-[#667CFF]">
                다른 선택 비교하기 ↗
              </button>
              <button type="button" onClick={reset} className="rounded-lg border border-white/15 px-6 py-4 text-[13px] text-white/60 transition hover:border-white/40 hover:text-white">
                처음부터 다시 설정하기
              </button>
            </div>
          </div>
        </section>
      )}

      <footer className="flex items-center justify-between border-t border-white/10 px-6 py-8 md:px-12">
        <Link href="/" className="text-[13px] font-black">WHAT IF<span className="text-[#526BFF]"> LAB.</span></Link>
        <span className="text-[10px] tracking-[1px] text-white/30">DAILY DECISION / 02</span>
      </footer>
    </main>
  );
}
