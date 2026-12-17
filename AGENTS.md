# WHAT IF LAB - Project Instructions

## 1. Project Overview

WHAT IF LAB is a browser-based daily decision simulation application.

Its core concept is:

"만약 다른 선택을 했다면, 지금의 결과도 달라졌을까?"

Users can change conditions in everyday situations, simulate alternative scenarios, compare outcomes, and explore different possibilities.

The project interprets "Unprecedented" as creating a new way for users to explore and compare their everyday decisions through interactive simulations.

## 2. Core Requirements

- This project must run in a desktop web browser.
- Do not develop a native smartphone application.
- Prioritize desktop browser usability.
- Mobile and tablet responsive optimization is not a priority.
- Use natural Korean for all user-facing content.
- Keep the brand name "WHAT IF LAB" in English.

## 3. Main Features

The application consists of four simulation areas:

1. Travel Planning
   - Compare travel conditions such as destination, duration, number of travelers, and budget.
   - Calculate and compare estimated budget allocations.

2. Consumption Planning
   - Compare different purchasing decisions.
   - Calculate spending, remaining budget, and potential savings.

3. Time Management
   - Compare daily time allocation scenarios.
   - Calculate accumulated time changes across different periods.

4. Custom Decision Simulation
   - Allow users to define their own decision situations.
   - Compare two alternatives using weighted evaluation criteria.

Each feature should provide meaningful results based on user input.

## 4. Design System

Maintain the established WHAT IF LAB visual identity.

- Main background: Black / near-black.
- Primary accent: Bright blue.
- Use strong, clear typography.
- Maintain consistent spacing, buttons, cards, and visual hierarchy.
- Use a clean and modern interface.
- Keep the design visually consistent across all simulation pages.
- Use Korean as the primary interface language.
- Avoid generic AI-generated website aesthetics.
- Avoid unnecessary decorative elements and excessive visual effects.

Do not redesign existing pages unless explicitly requested.

## 5. Technical Stack

- Framework: Next.js
- Architecture: App Router
- Library: React
- Language: TypeScript
- Styling: Tailwind CSS
- Development environment: Visual Studio Code
- AI coding assistant: GitHub Copilot

Inspect the existing project files and package.json before making changes.

Do not assume that a dependency or feature exists without verification.

## 6. Simulation Logic

- Use deterministic code for numerical calculations.
- Input values must affect the actual simulation results.
- Keep calculations logically consistent.
- Display comparisons that help users understand alternative choices.
- Validate empty, invalid, negative, and unusually large inputs.
- Prevent calculation errors and unexpected behavior.
- Do not generate arbitrary numerical results.
- Clearly distinguish calculated values from estimates or assumptions.

The purpose of each simulation is to help users understand how different choices affect their outcomes.

## 7. Coding Principles

- Preserve the existing Next.js project architecture.
- Follow the existing routing and component structure.
- Reuse components where appropriate.
- Avoid unnecessary dependencies.
- Do not remove existing features when implementing new ones.
- Maintain accurate TypeScript types.
- Keep code readable and maintainable.
- Avoid modifying unrelated files.
- Prefer minimal and targeted changes.

Before modifying code:
1. Inspect the relevant files.
2. Understand the existing implementation.
3. Identify the cause of the issue.
4. Make the smallest appropriate change.

## 8. AI-Assisted Development

Use AI as a development assistant, not as an unquestioned source of truth.

- Review generated code before accepting it.
- Check whether the implementation matches the requested requirements.
- Verify calculations and interactive behavior.
- Reject suggestions that conflict with the project's architecture or design.
- Correct inaccurate AI-generated code through testing and iterative refinement.

Do not claim that the application uses an AI API or AI-powered analysis unless such functionality is actually implemented.

## 9. Testing and Validation

After making changes:

1. Check for TypeScript and compilation errors.
2. Run available project checks.
3. Verify affected pages in the browser.
4. Test navigation and interactive elements.
5. Test different input conditions.
6. Confirm that existing features still work.
7. Check that direct page access and browser refresh work correctly.

Never claim that a feature has been tested unless it has actually been executed and verified.

## 10. Submission

Before submission:

- Verify all four simulation areas.
- Check the production build.
- Deploy the application for external access.
- Update README.md to reflect the actual implementation.
- Include project purpose, key features, technology stack, AI tool usage, and execution instructions.
- Ensure the GitHub repository is organized and ready for submission.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.