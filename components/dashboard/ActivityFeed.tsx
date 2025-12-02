// components/dashboard/ActivityFeed.tsx

import React from "react";
import { CheckCircle2, Target } from "lucide-react";
import { Card } from "@/components/ui/Card"; // Assuming you create this file path

// Assuming types/index.ts is available
interface Activity {
  id: number;
  title: string;
  score: string;
  date: string;
  type: "exam" | "drill";
}

interface Props {
  activities: Activity[];
}

export function ActivityFeed({ activities }: Props) {
  return (
    <Card>
      <h3 className="font-bold text-lg mb-4">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0"
          >
            <div className="flex items-center gap-4">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  activity.type === "exam"
                    ? "bg-amber-100 text-amber-700"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {activity.type === "exam" ? (
                  <Target size={18} />
                ) : (
                  <CheckCircle2 size={18} />
                )}
              </div>
              <div>
                <p className="font-medium text-slate-900">{activity.title}</p>
                <p className="text-xs text-slate-500">{activity.date}</p>
              </div>
            </div>
            <div className="text-right">
              <span className="block font-bold text-slate-900">{activity.score}</span>
              <span className="text-xs text-slate-500">Score</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
