// components/dashboard/SubjectBreakdown.tsx

import React from "react";
import { TrendingUp, BookOpen } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { USER_STATE } from "@/lib/mockData";

export function SubjectBreakdown() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card>
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="font-bold text-lg">Math</h3>
            <p className="text-slate-500 text-sm">
              {USER_STATE.progress.math} / 800 estimated
            </p>
          </div>
          <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
            <TrendingUp size={20} />
          </div>
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1">
            <span className="font-medium text-slate-700">Syllabus Progress</span>
            <span className="text-slate-500">
              {Math.round(USER_STATE.progress.math / 8)}%
            </span>
          </div>
          <ProgressBar value={USER_STATE.progress.math / 8} colorClass="bg-purple-600" />
        </div>
      </Card>

      <Card>
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="font-bold text-lg">Reading & Writing</h3>
            <p className="text-slate-500 text-sm">
              {USER_STATE.progress.reading} / 800 estimated
            </p>
          </div>
          <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
            <BookOpen size={20} />
          </div>
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1">
            <span className="font-medium text-slate-700">Syllabus Progress</span>
            <span className="text-slate-500">
              {Math.round(USER_STATE.progress.reading / 8)}%
            </span>
          </div>
          <ProgressBar
            value={USER_STATE.progress.reading / 8}
            colorClass="bg-emerald-500"
          />
        </div>
      </Card>
    </div>
  );
}
