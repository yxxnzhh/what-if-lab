# WHAT IF LAB

### 다른 선택을 했다면, 지금의 결과도 달라졌을까?

<br />

<p>
  Developer | 윤지호<br />
  Student ID | 컴퓨터공학과 2023108115<br />
  Course | 인공지능 프로그래밍<br />
  Project Type | 기말고사 개인 프로젝트
</p>
<br />

**WHAT IF LAB**은 일상 속 다양한 의사결정 상황을 직접 설정하고, 조건과 선택을 변경했을 때 달라지는 결과를 시뮬레이션하는 인터랙티브 웹 애플리케이션입니다.
**WHAT IF LAB**은 일상 속 다양한 의사결정 상황을 직접 설정하고, 조건과 선택을 변경했을 때 달라지는 결과를 시뮬레이션하는 인터랙티브 웹 애플리케이션입니다.

여행, 소비, 시간 관리부터 사용자가 직접 정의하는 의사결정 상황까지 총 4가지 시뮬레이션을 제공합니다.

단순히 정보를 확인하는 것을 넘어, 사용자가 직접 변수를 조정하고 결과를 비교함으로써 선택에 따른 차이와 새로운 가능성을 탐색할 수 있도록 설계했습니다.

**Live Demo**

https://what-if-lab-five.vercel.app/

**GitHub Repository**

https://github.com/yxxnzhh/what-if-lab

---

## 1. Project Overview

| 구분 | 내용 |
|---|---|
| Project | WHAT IF LAB |
| Type | Interactive Web Application |
| Development | Individual Project |
| Framework | Next.js 16 |
| Language | TypeScript |
| Library | React 19 |
| Styling | Tailwind CSS 4 |
| AI Development Tool | GitHub Copilot |
| Deployment | Vercel |

### Project Concept

일상에서 우리는 수많은 선택을 내립니다. 여행 예산을 조금 더 늘린다면, 소비를 한 달 미룬다면, 하루의 시간을 다르게 배분한다면 결과는 어떻게 달라질까요?

WHAT IF LAB은 이러한 가정에서 출발합니다.

'Unprecedented'라는 주제를 일상적인 선택을 새로운 방식으로 탐색하는 경험으로 해석하고, 사용자가 직접 조건을 설정하여 다양한 가능성을 실험할 수 있는 공간을 구현했습니다.

### Core Objectives

- **Explore:** 익숙한 일상에서 다른 가능성을 발견합니다.
- **Simulate:** 사용자가 직접 조건을 변경하고 결과를 확인합니다.
- **Compare:** 서로 다른 선택이 가져오는 결과의 차이를 분석합니다.
- **Reflect:** 계산된 결과를 바탕으로 자신의 의사결정 기준을 돌아봅니다.

---

## 2. Screenshots

WHAT IF LAB의 실제 서비스 화면입니다.

### Main Page

프로젝트의 핵심 컨셉을 소개하고, 네 가지 시뮬레이터로 이동할 수 있는 메인 화면입니다.

![Main Page](./docs/screenshots/메인.png)

### Travel Planning Simulator

여행 조건과 예산을 설정하고, 변경된 조건에 따른 예상 지출 및 여행 계획을 비교합니다.

**Input & Configuration**

![Travel Simulator - Input](./docs/screenshots/여행1.png)

**Simulation Result**

![Travel Simulator - Result](./docs/screenshots/여행2.png)

### Consumption Planning Simulator

구매 시점과 대안 선택에 따른 소비 결과를 비교하고, 각 시나리오의 지출 차이를 확인합니다.

![Consumption Simulator](./docs/screenshots/소비.png)

### Time Management Simulator

현재의 시간 배분을 분석하고, 새로운 시간 계획을 설정하여 장기적인 시간 활용의 변화를 확인합니다.

![Time Management Simulator](./docs/screenshots/시간관리.png)

### Custom Decision Simulator

사용자가 직접 비교 기준과 중요도를 설정하고, 두 선택지의 가중치 기반 종합 점수를 비교합니다.

![Custom Decision Simulator](./docs/screenshots/시나리오.png)

---

## 3. Main Features

WHAT IF LAB은 서로 다른 의사결정 영역을 다루는 4개의 독립적인 시뮬레이터로 구성됩니다.

### 01. Travel Planning Simulator

**여행 조건이 달라지면, 여행의 예산과 계획은 어떻게 달라질까?**

여행지, 여행 기간, 인원, 총예산 및 여행 스타일을 설정하고, 조건을 변경했을 때 달라지는 여행 예산을 비교하는 시뮬레이터입니다.

**Key Features**

- 여행지, 여행 기간, 여행 인원, 총예산 및 여행 스타일 설정
- 최초 입력 조건을 기준 시나리오(Baseline)로 저장
- 여행 기간, 인원, 예산을 변경한 실험 시나리오 구성
- 변경 전후 총예산 및 1인당 예산 비교
- 1인 1일 예산을 기준으로 여행 조건 변화 분석
- 숙박, 식비, 교통, 관광·쇼핑 항목별 예상 지출 배분
- 변경된 조건에 따른 시나리오 분석 및 여행 계획 조언

**Simulation Logic**

여행 조건에 따른 1인 1일 예산을 다음과 같이 계산합니다.

```text
1인 1일 예산 = 총예산 / 여행 인원 / 여행 일수
```

여행 스타일에 따라 지출 항목별 배분 비율을 다르게 적용합니다.

| 여행 스타일 | 숙박 | 식비 | 교통 | 관광·쇼핑 |
|---|---:|---:|---:|---:|
| 가성비 | 30% | 28% | 17% | 25% |
| 균형형 | 35% | 25% | 15% | 25% |
| 여유롭게 | 40% | 25% | 15% | 20% |

기준 시나리오와 변경 시나리오의 1인 1일 예산 차이를 계산하고, 여행 기간과 인원 변화에 따른 영향을 함께 분석합니다.

이를 통해 단순한 총예산 비교를 넘어 여행 조건의 변화가 개인별 지출 여력에 미치는 영향을 확인할 수 있습니다.

※ 지출 배분 비율은 시뮬레이션을 위한 가정값이며, 실제 여행 상품 가격이나 현지 물가 데이터를 조회하는 기능은 아닙니다.

### 02. Consumption Planning Simulator

**지금 구매할까, 기다릴까? 다른 선택을 한다면 소비 결과는 어떻게 달라질까?**

구매를 앞둔 상황에서 다양한 소비 시나리오를 구성하고, 각 선택에 따른 지출 및 잔여 자금의 변화를 비교하는 시뮬레이터입니다.

**Key Features**

- 구매 제품 및 가격 설정
- 저렴한 대안 제품의 가격 설정
- 월간 소비 예산 및 현재 사용 가능 자금 입력
- 소비 목적에 따른 판단 기준 설정
- 4가지 구매 시나리오 구성
- 선택한 시나리오에 따른 지출 및 잔여 자금 계산
- 원래 제품 구매 대비 절감 또는 추가 지출 금액 확인
- 월간 예산 사용 비율 및 소비 관련 분석 제공

**Four Decision Scenarios**

| 시나리오 | 설명 |
|---|---|
| Buy Now | 원하는 제품을 즉시 구매 |
| Wait | 구매를 한 달 뒤로 미루고 재검토 |
| Alternative | 저렴한 대안 제품 선택 |
| Skip | 이번 구매를 진행하지 않음 |

**Simulation Logic**

각 시나리오의 선택에 따라 지출 금액을 계산하고, 현재 자금 및 월간 예산을 기준으로 결과를 비교합니다.

```text
잔여 자금 = 사용 가능 자금 - 선택한 시나리오의 지출액

절감 금액 = 원래 제품 가격 - 선택한 시나리오의 지출액

예산 사용률 = 선택한 시나리오의 지출액
             / 월간 소비 예산 × 100
```

선택한 시나리오에 따라 결과가 동적으로 변경되며, 구매 시점과 대안 선택 여부에 따른 경제적 차이를 확인할 수 있습니다.

또한 소비 목적을 '필요한 소비', '갖고 싶은 소비', '충동적인 소비'로 구분하여 각 상황에 적합한 판단 관점을 제공합니다.

### 03. Time Management Simulator

**하루를 다시 설계한다면, 나의 미래는 얼마나 달라질까?**

현재의 하루를 활동별로 분석하고, 시간 배분을 변경했을 때 자기계발 시간과 장기적인 시간 활용 결과가 어떻게 달라지는지 확인하는 시뮬레이터입니다.

**Key Features**

- 하루의 활동을 7가지 영역으로 분류
- 현재 시간 배분 입력
- 재설계할 시간 배분을 별도로 설정
- 활동별 시간 조절 및 시각적 비율 확인
- 하루 총 24시간 기준의 유효성 검증
- 자기계발 시간의 변경 전후 비교
- 일주일, 한 달, 6개월, 1년 단위의 누적 시간 변화 계산
- 개인 목표 및 목표 달성에 필요한 시간 설정
- 시간 재설계 결과 시각화 및 초기화 기능

**Activity Categories**

1. 수면
2. 학업 및 업무
3. 자기계발
4. 식사 및 이동
5. 여가 및 휴식
6. 스마트폰 및 SNS
7. 기타

**Simulation Logic**

현재 하루와 재설계한 하루를 독립적으로 관리하고, 각각의 활동 시간을 합산하여 24시간 충족 여부를 검증합니다.

```text
현재 하루 총시간 = Σ 현재 활동별 시간

재설계 하루 총시간 = Σ 계획 활동별 시간

하루 자기계발 시간 변화 =
재설계 후 자기계발 시간 - 기존 자기계발 시간
```

하루 단위의 변화는 다음 기간에 따라 누적 시간으로 확장됩니다.

| 기간 | 계산 기준 |
|---|---:|
| 일주일 | 7일 |
| 한 달 | 30일 |
| 6개월 | 180일 |
| 1년 | 365일 |

이를 통해 하루의 작은 시간 배분 변화가 장기적으로 얼마나 큰 차이를 만들어 낼 수 있는지 수치로 확인할 수 있습니다.

특히 현재 상태와 변경할 계획을 별도로 관리하여, 기존 생활 패턴을 유지하면서 새로운 시간 배분을 실험할 수 있도록 구현했습니다.

### 04. Custom Decision Simulator

**정해진 주제가 없어도 괜찮습니다. 나만의 고민을 직접 실험해 보세요.**

여행이나 소비처럼 미리 정의된 상황을 넘어, 사용자가 직접 의사결정 상황과 선택지를 구성하고 자신만의 평가 기준으로 결과를 비교하는 시뮬레이터입니다.

**Key Features**

- 자유로운 의사결정 상황 작성
- 두 가지 선택지 및 선택별 설명 입력
- 비교 기준 직접 추가 및 삭제
- 기준별 중요도 설정
- 선택지별 평가 점수 설정
- 중요도를 반영한 가중치 기반 종합 점수 계산
- 선택지별 종합 점수 및 기준별 결과 시각화
- 우세한 선택지와 동점 여부 표시
- 선택지별 강점과 상대적으로 아쉬운 기준 분석
- 결과 초기화 및 재설정

**Weighted Decision Model**

사용자가 설정한 비교 기준에 따라 두 선택지의 평가 점수를 계산합니다.

각 기준은 중요도(1~5)와 선택지별 평가 점수(1~5)로 구성됩니다.

종합 점수는 다음과 같은 가중 평균 방식으로 계산합니다.

```text
종합 점수 =

Σ (기준별 평가 점수 × 기준별 중요도)
────────────────────────────── × 100
Σ (기준별 중요도 × 5)
```

계산 결과는 100점 만점으로 정규화됩니다.

**Example**

| 비교 기준 | 중요도 | 선택 A | 선택 B |
|---|---:|---:|---:|
| 비용 부담 | 4 | 3 | 4 |
| 시간 효율 | 3 | 4 | 3 |
| 만족도 | 5 | 4 | 5 |
| 안정성 | 3 | 3 | 3 |

위와 같이 각 기준의 중요도를 다르게 적용하여 단순 점수 합산보다 사용자의 판단 우선순위를 반영할 수 있도록 구성했습니다.

**Result Analysis**

- 선택지별 종합 점수 비교
- 비교 기준별 점수 차이 시각화
- 선택지별 상대적 강점 분석
- 종합 점수가 동일한 경우 동점 결과 표시
- 선택에 따른 장점과 기회비용(Trade-off) 설명

이 기능의 핵심은 특정 선택을 정답으로 제시하는 것이 아니라, 사용자가 중요하게 생각하는 기준을 직접 설정하고 자신의 판단을 구조화할 수 있도록 돕는 것입니다.

※ 종합 점수는 사용자가 입력한 주관적 평가와 중요도를 기반으로 계산되며, 객관적으로 최선의 선택을 판정하는 알고리즘은 아닙니다.

---

## 4. Technical Architecture

### Application Structure

Next.js App Router를 기반으로 각 시뮬레이터를 독립적인 페이지로 구성했습니다.

```text
what-if-lab/
│
├── app/
│   ├── page.tsx                 # Main Landing Page
│   ├── layout.tsx               # Root Layout & Metadata
│   ├── globals.css              # Global Styles
│   │
│   ├── travel/
│   │   └── page.tsx             # Travel Simulator
│   │
│   ├── consumption/
│   │   └── page.tsx             # Consumption Simulator
│   │
│   ├── time/
│   │   └── page.tsx             # Time Management Simulator
│   │
│   └── custom/
│       └── page.tsx             # Custom Decision Simulator
│
├── docs/
│   └── screenshots/
│       ├── 메인.png
│       ├── 여행1.png
│       ├── 여행2.png
│       ├── 소비.png
│       ├── 시간관리.png
│       └── 시나리오.png
│
├── public/                      # Static Assets
│
├── .github/
│   └── skills/
│       └── what-if-lab-dev/
│           └── SKILL.md         # Project-specific AI Skill
│
├── AGENTS.md                    # Project Development Guidelines
├── package.json
├── package-lock.json
├── next.config.ts
└── README.md
```

### Architecture Design

**1. Routing**

Next.js App Router를 활용하여 메인 페이지와 4개의 시뮬레이터를 URL 경로별로 분리했습니다.

- `/` : Main Page
- `/travel` : Travel Planning
- `/consumption` : Consumption Planning
- `/time` : Time Management
- `/custom` : Custom Decision

각 시뮬레이터는 독립적인 페이지 단위로 구성되며, 메인 페이지를 통해 원하는 기능으로 이동할 수 있습니다.

**2. State Management**

React의 `useState`를 활용하여 사용자의 입력값과 시뮬레이션 상태를 관리합니다.

입력값이 변경되면 관련 계산 결과가 갱신되며, 사용자의 선택에 따라 화면에 표시되는 결과가 달라지도록 구현했습니다.

**3. Derived Data & Calculation**

`useMemo`를 활용하여 입력값과 상태에 기반한 계산 데이터를 관리합니다.

각 시뮬레이터의 계산 로직은 별도로 구성하여 사용자 입력에 따른 결과를 일관되게 산출하도록 설계했습니다.

**4. User Interaction**

React 이벤트 처리와 브라우저의 DOM 기능을 활용하여 입력, 결과 확인, 초기화, 페이지 내 이동 등의 상호작용을 구현했습니다.

**5. Styling**

Tailwind CSS를 활용하여 페이지별 레이아웃과 컴포넌트를 구성하고, 일관된 디자인 시스템을 적용했습니다.

---

## 5. Core Implementation

본 프로젝트는 외부 AI API나 임의의 결과 생성에 의존하지 않고, 사용자가 입력한 조건에 따라 결과가 산출되는 결정론적 시뮬레이션 구조를 채택했습니다.

각 기능은 서로 다른 계산 방식을 사용하지만, 다음과 같은 공통 흐름을 따릅니다.

```text
┌──────────────────────┐
│   User Input         │
│   사용자 조건 입력     │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│   State Management   │
│   입력 상태 관리       │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│   Input Validation   │
│   입력값 및 조건 검증  │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ Simulation Logic     │
│ 조건별 계산 및 분석   │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ Result Visualization │
│ 결과 비교 및 시각화   │
└──────────────────────┘
```

### Key Implementation Points

- 사용자 입력값이 실제 계산에 반영되도록 구성
- 기준 시나리오와 변경 시나리오의 비교 구조 구현
- 입력 범위와 조건에 따른 유효성 검증
- 계산 결과를 기반으로 비교 데이터 및 분석 정보 제공
- 결과 초기화 및 재실험 기능 제공

이를 통해 사용자가 단순히 결과를 확인하는 데 그치지 않고, 조건을 반복적으로 변경하면서 다양한 시나리오를 탐색할 수 있도록 했습니다.

---

## 6. AI-Assisted Development

### Vibe Coding Approach

본 프로젝트는 GitHub Copilot을 활용한 AI-assisted development 방식으로 진행했습니다.

AI를 단순한 코드 생성 도구로 사용하는 데 그치지 않고, 기획부터 구현, 디버깅, UI 개선까지 개발 과정 전반에서 보조 도구로 활용했습니다.

**AI Utilization Process**

| 단계 | 활용 내용 |
|---|---|
| Planning | 프로젝트 아이디어 구체화 및 기능 구조 설계 |
| Implementation | 페이지 및 인터랙션 코드 작성 보조 |
| Debugging | 오류 원인 분석 및 수정 방향 탐색 |
| UI/UX | 레이아웃, 타이포그래피 및 사용자 경험 개선 |
| Refinement | 기존 코드 검토 및 반복적인 기능 수정 |

### Project-specific AI Skill

AI의 코드 생성 결과가 프로젝트의 목적과 설계 방향에서 벗어나지 않도록 별도의 개발 지침을 구성했습니다.

프로젝트 루트에 `AGENTS.md`를 작성하고, `.github/skills/what-if-lab-dev/SKILL.md`에 WHAT IF LAB 전용 개발 Skill을 정의했습니다.

해당 지침에는 다음과 같은 내용이 포함됩니다.

- 프로젝트의 핵심 목적 및 주요 기능
- Next.js 프로젝트 구조와 기술 스택
- 기존 디자인 시스템 유지 원칙
- 시뮬레이션 계산의 정확성 및 입력값 검증 기준
- 코드 수정 시 기존 기능과 구조를 보존하는 원칙
- AI 생성 코드 검토 및 테스트 기준

특히 AI가 생성한 결과를 무조건 수용하지 않고, 실제 프로젝트 요구사항과 코드 구조에 맞는지 검토한 뒤 수정하는 방식을 지향했습니다.

이를 통해 AI 활용의 효율성을 높이는 동시에 프로젝트의 일관성과 구현 정확성을 유지하고자 했습니다.

---

## 7. Design & User Experience

WHAT IF LAB은 하나의 통일된 서비스 경험을 제공하기 위해 일관된 시각적 방향을 유지하도록 설계했습니다.

**Design Direction**

- Near-black 기반의 배경
- Bright Blue 중심의 포인트 컬러
- 명확한 타이포그래피와 시각적 위계
- 정보 단위별 카드 레이아웃
- 입력 및 결과 영역의 단계적 구성
- 시뮬레이터 간 일관된 내비게이션

각 시뮬레이터는 기능에 따라 입력 방식과 결과 표현을 다르게 구성하되, 전체적인 브랜드 아이덴티티는 유지하도록 했습니다.

이를 통해 서로 다른 주제의 시뮬레이션을 하나의 서비스 안에서 자연스럽게 경험할 수 있도록 구성했습니다.

---

## 8. Getting Started

### Requirements

- Node.js 22 이상 권장
- npm
- Web Browser

### Installation

**1. Clone Repository**

```bash
git clone https://github.com/yxxnzhh/what-if-lab.git
```

**2. Move to Project Directory**

```bash
cd what-if-lab
```

**3. Install Dependencies**

```bash
npm install
```

**4. Run Development Server**

```bash
npm run dev
```

**5. Open in Browser**

```text
http://localhost:3000
```

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 프로덕션 서버 실행 |
| `npm run lint` | ESLint 검사 |

---

## 9. Deployment

본 프로젝트는 Vercel을 통해 배포했습니다.

**Production URL**

https://what-if-lab-five.vercel.app/

별도의 설치 과정 없이 웹 브라우저에서 각 시뮬레이터에 접근하고 기능을 이용할 수 있습니다.

---

## 10. Future Improvements

현재 구현된 시뮬레이션 기능을 기반으로 다음과 같은 방향으로 확장할 수 있습니다.

- **External Data Integration:** 실제 여행 물가 및 소비 관련 데이터 연동
- **AI-powered Recommendation:** 사용자 상황과 선택 기준을 반영한 개인화된 분석 및 추천
- **Simulation History:** 이전 시뮬레이션 결과 저장 및 비교
- **Data Visualization:** 다양한 조건 변화에 따른 결과를 시각적으로 분석하는 기능
- **User Experience:** 다양한 디바이스 환경에서의 사용성 및 반응형 UI 개선

향후 확장을 통해 단순한 조건별 계산을 넘어 사용자의 의사결정을 더욱 폭넓게 지원하는 서비스로 발전시키고자 합니다.

---

## 11. Project Reflection

WHAT IF LAB은 추상적인 가정에서 출발한 아이디어를 실제로 작동하는 웹 애플리케이션으로 구체화한 프로젝트입니다.

여행, 소비, 시간 관리, 사용자 정의 의사결정이라는 서로 다른 영역을 하나의 서비스로 구성하면서 각 상황에 적합한 입력 구조와 계산 방식을 설계했습니다.

또한 AI 기반 개발 도구를 활용하는 과정에서 생성된 코드를 검토하고, 프로젝트의 요구사항에 맞게 수정하는 반복적인 개발 과정을 경험했습니다.

이번 프로젝트를 통해 AI를 활용한 개발 방식뿐만 아니라, 아이디어를 기능으로 구체화하고 사용자 입력을 실제 결과로 연결하는 웹 애플리케이션 구현 과정을 경험할 수 있었습니다.

---

**WHAT IF LAB**