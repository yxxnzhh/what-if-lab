
const topics = [
  {
    number: "01",
    title: "여행 계획",
    description: "예산과 시간이 바뀐다면\n여행은 어떻게 달라질까?",
    tag: "TRAVEL",
    icon: "✈",
  },
  {
    number: "02",
    title: "소비 계획",
    description: "지금과 다른 소비를 한다면\n미래의 자산은 어떻게 달라질까?",
    tag: "FINANCE",
    icon: "₩",
  },
  {
    number: "03",
    title: "시간 관리",
    description: "하루를 다시 설계하면\n무엇이 달라질까?",
    tag: "LIFESTYLE",
    icon: "◷",
  },
  {
    number: "04",
    title: "나만의 시나리오",
    description: "상상 속 상황을 직접 설정하고\n새로운 가능성을 실험해 보세요.",
    tag: "CUSTOM",
    icon: "✳",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#111111] text-[#F2F0E9]">
      {/* Header */}
      <header className="relative z-10 flex h-[72px] items-center justify-between border-b border-white/20 px-6 md:px-12">
        <a href="#" className="text-[17px] font-black tracking-[-1px]">
          WHAT IF<span className="text-[#526BFF]"> LAB.</span>
        </a>

        <div className="hidden text-[10px] tracking-[2px] text-white/40 md:block">
          AN EXPERIMENTAL THINKING SPACE
        </div>

        <a
          href="#topics"
          className="flex items-center gap-3 text-[11px] font-semibold tracking-[1px] transition hover:text-[#7185FF]"
        >
          EXPLORE THE LAB
          <span className="text-lg">↗</span>
        </a>
      </header>

      {/* Main Poster */}
      <section className="relative mx-auto flex min-h-[680px] max-w-[1600px] flex-col justify-between px-6 pb-12 pt-12 md:min-h-[750px] md:px-12 md:pt-14">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-[10px] tracking-[2px] text-[#7185FF]">
              QUESTION EVERYTHING.
            </p>
            <p className="text-[11px] text-white/40">
              익숙한 선택에 새로운 질문을
            </p>
          </div>
        </div>

        <div className="relative z-10 my-auto py-14">
          <div className="relative">
            <h1 className="select-none text-[clamp(68px,12.5vw,185px)] font-black leading-[0.8] tracking-[-0.105em]">
              WHAT
            </h1>

            <div className="relative mt-5 flex items-center">
              <h1 className="select-none text-[clamp(90px,15.5vw,225px)] font-black leading-[0.8] tracking-[-0.11em] text-[#526BFF]">
                IF<span className="text-[#F2F0E9]">?</span>
              </h1>

              <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 md:block">
                <p className="text-[clamp(17px,1.5vw,21px)] font-medium leading-[1.8] tracking-[-0.5px] text-white/75">
                  만약 다른 선택을 했다면
                  <br />
                  지금의 결과도 달라졌을까?
                </p>
                <div className="mt-5 h-[2px] w-20 bg-[#526BFF]" />
              </div>
            </div>

            <div className="mt-12 flex flex-col gap-5 border-t border-white/20 pt-7 md:mt-14 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="whitespace-nowrap text-[clamp(20px,2.8vw,36px)] font-bold leading-tight tracking-[-1.5px]">
                  다른 선택을 상상하고,
                  <span className="text-[#7185FF]"> 결과를 확인하다.</span>
                </p>
              </div>

              <p className="max-w-[300px] text-[13px] leading-7 text-white/50 md:text-right">
                조건을 바꾸고 결과를 비교해 보세요.
                <br />
                데이터와 AI로 새로운 가능성을 실험합니다.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-end justify-between border-t border-white/25 pt-5">
          <p className="text-[10px] tracking-[2px] text-white/35">
            CHANGE ONE THING. SEE EVERYTHING.
          </p>
          <p className="text-[10px] tracking-[1px] text-white/35">
            EXPLORE YOUR POSSIBILITIES ↗
          </p>
        </div>

        <div className="pointer-events-none absolute -right-40 top-1/3 h-[500px] w-[500px] rounded-full bg-[#526BFF]/10 blur-[150px]" />
        <div className="pointer-events-none absolute left-0 top-1/2 h-px w-full bg-white/[0.04]" />
      </section>

      {/* Topic Selection */}
      <section
        id="topics"
        className="border-y border-white/[0.08] bg-[#10131A] px-6 py-24 md:px-12"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="mb-4 text-[11px] font-bold tracking-[2px] text-[#7185FF]">
                SELECT YOUR EXPERIMENT
              </p>
              <h2 className="text-[clamp(32px,4vw,48px)] font-bold tracking-[-2px]">
                무엇을 바꿔볼까요?
              </h2>
              <p className="mt-3 text-[14px] text-[#9299A8]">
                궁금한 상황을 선택하고 새로운 가능성을 탐색해 보세요.
              </p>
            </div>

            <span className="hidden text-[11px] tracking-[1px] text-white/30 md:block">
              EXPLORE 01 — 04
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {topics.map((topic) => (
              <a
                key={topic.number}
                href={
                  topic.number === "01"
                    ? "/travel"
                    : topic.number === "02"
                      ? "/consumption"
                      : topic.number === "03"
                        ? "/time"
                        : topic.number === "04"
                          ? "/custom"
                          : "#"
                }
                className="group rounded-xl border border-white/[0.08] bg-[#151922] p-7 transition duration-200 hover:-translate-y-1 hover:border-[#526BFF]/60 hover:bg-[#191F2B] hover:shadow-[0_12px_30px_rgba(0,0,0,0.2)] md:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold tracking-[1px] text-[#727B8B]">
                    {topic.number} / {topic.tag}
                  </span>

                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B2C4D] text-[21px] font-semibold text-[#78A5FF] transition group-hover:bg-[#526BFF] group-hover:text-white">
                    {topic.icon}
                  </span>
                </div>

                <h3 className="mt-7 text-[23px] font-bold tracking-[-0.7px] text-white transition group-hover:text-[#8BA2FF]">
                  {topic.title}
                </h3>

                <p className="mt-3 whitespace-pre-line text-[14px] leading-7 text-[#9299A8]">
                  {topic.description}
                </p>

                <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-5">
                  <span className="text-[12px] text-[#727B8B]">
                    시나리오 살펴보기
                  </span>
                  <span className="text-[19px] text-[#7185FF] transition group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="flex items-center justify-between px-6 py-8 md:px-12">
        <span className="text-[13px] font-black tracking-[-0.5px]">
          WHAT IF<span className="text-[#526BFF]"> LAB.</span>
        </span>
        <span className="text-[10px] tracking-[1px] text-white/35">
          MAKE YOUR OWN POSSIBILITY.
        </span>
      </footer>
    </main>
  );
}
