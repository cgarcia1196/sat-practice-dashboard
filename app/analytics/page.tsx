// app/analytics/page.tsx
import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card } from "@/components/ui/Card";
import { LineChart, Zap, TrendingUp, BarChart3 } from "lucide-react";
import { mockPerformance } from "@/lib/mockData";

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800">
      <Sidebar activeTab="analytics" />
      <main className="flex-1 md:ml-64 p-8">
        <h1 className="text-3xl font-bold mb-6 text-slate-900">
          📈 Performance Analytics
        </h1>
        <p className="text-slate-600 mb-8">
          Visualize your progress and identify the areas that need the most focus.
        </p>

        {/* Top Charts Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-3">
              <LineChart size={20} className="text-blue-600" />
              <h2 className="font-bold text-xl">Score Trend Over Time</h2>
            </div>
            <p className="text-slate-500 mb-4">
              Your projected score has increased by **60 points** since the diagnostic.
            </p>
            {/* Placeholder for Chart */}
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-2 mb-3">
              <BarChart3 size={20} className="text-purple-600" />
              <h2 className="font-bold text-xl">Math vs. Reading/Writing Breakdown</h2>
            </div>
            <p className="text-slate-500 mb-4">
              Math performance is spiking, focus on Reading/Writing next.
            </p>
            {/* Placeholder for Chart */}
          </Card>
        </div>

        {/* Detailed Weakness Table */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Zap size={20} className="text-red-600" />
            <h2 className="font-bold text-xl">Top Weakness Areas</h2>
          </div>
          <table className="min-w-full divide-y divide-slate-200">
            <thead>
              <tr className="text-left text-sm font-medium text-slate-500 uppercase tracking-wider">
                <th className="py-3">Topic Area</th>
                <th className="py-3">Mastery (%)</th>
                <th className="py-3">Accuracy (%)</th>
                <th className="py-3">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-100">
              {mockPerformance.map((item, index) => (
                <tr key={index} className={item.mastery < 50 ? "bg-red-50" : ""}>
                  <td className="py-3 font-medium">{item.area}</td>
                  <td className="py-3">
                    <span
                      className={`font-bold ${
                        item.mastery < 50 ? "text-red-700" : "text-green-700"
                      }`}
                    >
                      {item.mastery}%
                    </span>
                  </td>
                  <td className="py-3">
                    {item.accuracy}% ({item.attempts} questions)
                  </td>
                  <td className="py-3">
                    <button className="text-blue-600 hover:underline text-sm">
                      Review & Practice
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </main>
    </div>
  );
}
