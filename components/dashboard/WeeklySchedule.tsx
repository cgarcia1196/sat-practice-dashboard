// components/dashboard/WeeklySchedule.tsx

import React from "react";
import { Card } from "@/components/ui/Card"; // Assuming path

export function WeeklySchedule() {
  return (
    <Card>
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold">This Week</h3>
        <span className="text-xs text-blue-600 font-medium cursor-pointer">
          View Schedule
        </span>
      </div>
      <div className="flex justify-between text-center">
        {/* Mocking a 7-day calendar view */}
        {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            <span className="text-xs text-slate-400">{day}</span>
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                i === 2
                  ? "bg-blue-600 text-white"
                  : i < 2
                  ? "bg-green-100 text-green-700"
                  : "bg-slate-50 text-slate-400"
              }`}
            >
              {20 + i}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
        <div className="flex gap-2">
          <div className="w-1 bg-blue-500 rounded-full"></div>
          <div>
            <p className="text-sm font-bold text-blue-900">Practice Exam #3</p>
            <p className="text-xs text-blue-700">Saturday • 9:00 AM</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
