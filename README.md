# SAT Prep Dashboard - UX Facade

## Overview

This project is a React/Next.js mock-up representing the "Logged In" view for a student who is approximately 50% through their SAT preparation journey.

## Design Philosophy & UX Decisions

The design addresses the specific anxiety and cognitive load associated with standardized testing.

### 1. The "Halfway There" State

A fresh account looks very different from an active one. This dashboard assumes:

- **Data Density:** The user has generated data (scores, strengths, weaknesses). The UI prioritizes _trends_ over empty states.
- **Sunk Cost/Motivation:** The user is deep in the process. We use a "Streak" counter and a "Projected Score" to maintain momentum and validate their effort so far.

### 2. Cognitive Load Reduction

SAT prep is overwhelming. I utilized the **"Next Action" pattern** in the Hero section.

- Instead of showing a library of 500 possible lessons, the biggest element on the page is a single button: _Resume Learning_.
- This removes decision paralysis. The system decides what the student should study next based on their weakest area (simulated here as Linear Equations).

### 3. Visual Hierarchy

1.  **Blue Hero Section:** Immediate call to action.
2.  **Dark Stats Card:** The "North Star" metric (Projected Score). This is separated visually because it is the number the student cares about most.
3.  **Subject Breakdown:** Split clearly between Math and Reading/Writing, mirroring the actual SAT structure.

### 4. Technical Stack Choices

- **Next.js App Router:** For server-side rendering capability (future-proofing for when we need to fetch heavy analytics data).
- **Tailwind CSS:** For rapid iteration of layout and consistent spacing/typography system.
- **Lucide React:** Chosen for its clean, academic aesthetic which builds trust compared to more playful icon sets.

## Running the Project

1. Install dependencies: `npm install`
2. Run development server: `npm run dev`
3. Open `http://localhost:3000`
