# SAT Prep Dashboard

## Overview

This project is a React/Next.js mock-up representing the student view of an SAT preparation dashboard. It displays progress, study plans, upcoming exams, and performance analytics using mock data.

## Features

- Dynamic progress tracking (scores, completion percentages, study metrics)

- Study plan overview with actionable next steps

- Practice bank section for question review

- Exam scheduling view

- Performance analytics mock-up

- Modular, scalable component structure for future development

## Future Development

This project is designed to be open to future growth. The folder structure is organized by feature, and all mock data is isolated in a single file that can later be replaced with a real database or API. UI elements such as progress bars and percentages automatically update based on the data.

## Tech Stack

- Next.js/React
- TypeScript
- Tailwind

## Running the Project

1. Install dependencies: `npm install`
2. Run development server: `npm run dev`
3. Open `http://localhost:3000`

## Folder Structure

```text
/sat-dashboard
├── /app
│   ├── page.tsx          // Main Dashboard Page (Controller)
│   ├── /study            // Study Plan View
│   ├── /practice         // Practice Bank View
│   ├── /schedule         // Exam Schedule View
│   └── /analytics        // Performance Analytics View
│
├── /components
│   ├── /dashboard        // Feature Widgets (HeroSection, ScoreTracker, ActivityFeed)
│   ├── /layout           // Structural Elements (Sidebar)
│   └── /ui               // Atomic UI Elements (Card, ProgressBar)
│
├── /lib                  // Utilities
│   └── mockData.ts       // Hardcoded data with strict TypeScript types
│
└── /types
    └── index.ts          // Centralized TypeScript interfaces (UserState, Activity, NextUp)
```
