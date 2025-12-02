// app/page.tsx

import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { HeroSection } from "@/components/dashboard/HeroSection";
import { ScoreTracker } from "@/components/dashboard/ScoreTracker";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { SubjectBreakdown } from "@/components/dashboard/SubjectBreakdown"; // New component to add
import { WeeklySchedule } from "@/components/dashboard/WeeklySchedule"; // New component to add
import { USER_STATE } from "@/lib/mockData"; // Import all strictly typed data

// Note: You must create SubjectBreakdown.tsx and WeeklySchedule.tsx next!

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800">
      {/* 1. SIDEBAR NAVIGATION (fixed position) */}
      <Sidebar activeTab="dashboard" />

      {/* 2. MAIN CONTENT AREA */}
      <main className="flex-1 md:ml-64 p-8">
        {/* HEADER: Welcome Back Section */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Welcome back, {USER_STATE.name} 👋
            </h1>
            <p className="text-slate-500 mt-1">
              You're on a {USER_STATE.streakDays} day streak. Keep it up!
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <div className="flex items-center gap-2 bg-orange-50 text-orange-700 px-4 py-2 rounded-full text-sm font-medium">
              🔥 {USER_STATE.streakDays} Day Streak
            </div>
            <div className="text-slate-500 text-sm">
              Exam in <span className="font-bold text-slate-900">24 Days</span>
            </div>
          </div>
        </header>

        {/* MAIN GRID LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT COLUMN (2/3 width) */}
          <div className="lg:col-span-2 space-y-6">
            {/* HERO: Next Action */}
            <HeroSection nextUp={USER_STATE.nextUp} />

            {/* SUBJECT BREAKDOWN (Math & R/W Cards) */}
            <SubjectBreakdown />

            {/* RECENT ACTIVITY LIST */}
            <ActivityFeed activities={USER_STATE.recentActivity} />
          </div>

          {/* RIGHT COLUMN (1/3 width) - Stats & Tips */}
          <div className="space-y-6">
            {/* SCORE TRACKER */}
            <ScoreTracker
              current={USER_STATE.progress.math + USER_STATE.progress.reading}
              target={USER_STATE.targetScore}
            />

            {/* WEEKLY CALENDAR MINI-VIEW */}
            <WeeklySchedule />
          </div>
        </div>
      </main>
    </div>
  );
}
