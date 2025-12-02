// app/study/page.tsx
import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card } from "@/components/ui/Card";
import { ArrowRight } from "lucide-react";
import { mockUnits } from "@/lib/mockData";

export default function StudyPlanPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800">
      <Sidebar activeTab="study" />
      <main className="flex-1 md:ml-64 p-8">
        <h1 className="text-3xl font-bold mb-6 text-slate-900">📚 Study Plan Overview</h1>
        <p className="text-slate-600 mb-8">
          Your personalized 8-week guide to test day. Focus on the units marked **In
          Progress** based on your diagnostic results.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Unit Progress (2/3 width) */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-semibold mb-2">Upcoming Units</h2>
            {mockUnits.map((unit) => (
              <Card
                key={unit.id}
                className="p-5 flex items-center justify-between hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <unit.icon size={24} className={unit.color} />
                  <div>
                    <p className="font-medium text-lg">{unit.title}</p>
                    <p className={`text-sm ${unit.color}`}>{unit.status}</p>
                  </div>
                </div>
                <button
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium ${
                    unit.status === "Completed"
                      ? "bg-green-50 text-green-700"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                >
                  {unit.status === "Completed" ? "Review" : "Start Module"}{" "}
                  <ArrowRight size={16} />
                </button>
              </Card>
            ))}
          </div>

          {/* Quick Stats Sidebar (1/3 width) */}
          <div className="space-y-6">
            <Card>
              <h3 className="font-bold text-lg mb-3">Goal Check</h3>
              <p className="text-sm text-slate-600 mb-4">
                You are currently projected to finish the syllabus in 10 weeks. Adjust
                pace?
              </p>
              <button className="w-full bg-slate-100 text-slate-700 px-4 py-2 rounded-lg font-medium hover:bg-slate-200">
                Adjust Schedule
              </button>
            </Card>
            <Card>
              <h3 className="font-bold text-lg mb-3">Study Time Log</h3>
              <ul className="text-sm space-y-2">
                <li className="flex justify-between">
                  <span>Last Week:</span>{" "}
                  <span className="font-medium">12 hrs 30 min</span>
                </li>
                <li className="flex justify-between">
                  <span>Target:</span> <span className="font-medium">15 hrs 00 min</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
