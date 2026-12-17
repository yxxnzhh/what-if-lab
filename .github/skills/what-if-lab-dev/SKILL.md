
---
name: what-if-lab-dev
description: Develop, improve, debug, and validate the WHAT IF LAB web application. Use when modifying its travel, consumption, time management, or other decision simulation features, UI, calculations, navigation, and project structure.
---

# WHAT IF LAB Development Skill

## 1. Project Overview

WHAT IF LAB is a browser-based daily decision simulation web application.

Its core concept is:

"만약 다른 선택을 했다면, 지금의 결과도 달라졌을까?"

The application allows users to modify everyday decision conditions and explore how different choices affect their outcomes.

Main simulation areas:
- Travel planning
- Consumption planning
- Time management
- Additional decision simulation features

## 2. Development Environment

- Framework: Next.js
- Library: React
- Language: TypeScript
- Styling: Tailwind CSS
- Development tool: Visual Studio Code
- AI coding assistant: GitHub Copilot

Always inspect the existing project structure and package.json before making changes.

Do not assume that a dependency, component, or feature exists without checking the project.

## 3. UI and Design Principles

- Use Korean as the primary interface language.
- Keep the existing WHAT IF LAB visual identity.
- Maintain a modern, clean, and consistent interface.
- Use the established black background and bright blue accent color.
- Maintain consistent typography, spacing, buttons, and cards.
- Avoid unnecessary decorative elements.
- Ensure that every section has a clear visual hierarchy.
- Avoid designs that look like generic AI-generated templates.

Do not redesign existing pages unless explicitly requested.

## 4. Simulation Logic

Every simulation must provide meaningful changes based on user input.

- Input values must affect the actual results.
- Results must be logically consistent with the selected conditions.
- Display useful comparisons when appropriate.
- Explain the implications of changed conditions.
- Avoid meaningless numerical changes or arbitrary recommendations.
- Validate empty, invalid, negative, and unusually large inputs.
- Prevent calculation errors and unexpected application behavior.

A simulation should help users understand their choices, not merely display numbers.

## 5. Coding Rules

- Preserve the existing Next.js architecture and routing.
- Reuse existing components when appropriate.
- Avoid unnecessary dependencies.
- Do not remove existing features while implementing new ones.
- Keep TypeScript types accurate.
- Avoid duplicated logic.
- Keep code readable and maintainable.
- Do not replace an entire file unless necessary.

Before modifying code:
1. Inspect the relevant files.
2. Understand the existing implementation.
3. Identify the cause of the problem.
4. Make the smallest appropriate change.

## 6. Testing and Validation

After making changes:

1. Check for TypeScript and compilation errors.
2. Run the available project checks defined in package.json.
3. Verify the affected page in the browser.
4. Test navigation and interactive elements.
5. Test different input conditions.
6. Check that existing features still work.

Never claim that a feature has been tested unless it has actually been executed and verified.

If an error occurs, identify its cause before proposing a fix.

## 7. AI-Assisted Development

Use AI as a development assistant, not as an unquestioned source of truth.

- Review generated code before accepting it.
- Compare the implementation with the original requirements.
- Verify calculations and UI behavior.
- Reject suggestions that conflict with the project's design or architecture.
- Correct inaccurate AI-generated code through testing and iterative refinement.

## 8. Response and Code Delivery

When the user requests code modifications:

- Provide the complete revised file whenever practical.
- Do not split a requested complete file into multiple fragments.
- Clearly identify the file path.
- Explain important changes briefly.
- Never invent file contents or project structure.
- Ask for the relevant source code if the required implementation cannot be verified.

Prioritize project stability, functional correctness, and submission readiness over unnecessary new features.