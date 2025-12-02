// app/schedule/page.tsx
import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card } from "@/components/ui/Card";
import { Target, Calendar, Clock, ArrowRight, CheckCircle2 } from "lucide-react";
import { mockExams } from "@/lib/mockData";

export default function ExamSchedulePage() {
  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800">
      <Sidebar activeTab="schedule" />
      <main className="flex-1 md:ml-64 p-8">
        <h1 className="text-3xl font-bold mb-6 text-slate-900">🗓️ Exam Schedule</h1>
        <p className="text-slate-600 mb-8">
          Manage your official test dates and practice exam timeline.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Exam List (2/3 width) */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-semibold mb-2">Practice Exams</h2>
            {mockExams.map((exam) => (
              <Card key={exam.id} className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Target
                    size={24}
                    className={
                      exam.status === "Completed" ? "text-green-600" : "text-blue-600"
                    }
                  />
                  <div>
                    <p className="font-medium text-lg">{exam.title}</p>
                    <p className="text-sm text-slate-500 flex items-center gap-2">
                      <Calendar size={14} /> {exam.date} <Clock size={14} /> {exam.time}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  {exam.status === "Completed" ? (
                    <>
                      <p className="font-bold text-xl text-green-700">{exam.score}</p>
                      <span className="text-xs text-slate-500">Score Achieved</span>
                    </>
                  ) : (
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-700">
                      Take Exam <ArrowRight size={16} />
                    </button>
                  )}
                </div>
              </Card>
            ))}
          </div>

          {/* Add Official Test Date Card (1/3 width) */}
          <div className="space-y-6">
            <Card className="bg-blue-50 border-blue-200">
              <h3 className="font-bold text-lg mb-3 flex items-center gap-2 text-blue-800">
                <CheckCircle2 size={20} /> Official Test Day
              </h3>
              <p className="text-sm text-blue-700 mb-4">
                Your confirmed SAT test date is **June 1st, 2026**.
              </p>
              <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700">
                View Details & Check-In
              </button>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
