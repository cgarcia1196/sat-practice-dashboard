// app/practice/page.tsx
import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card } from "@/components/ui/Card";
import { Search, Clock, Users, ArrowRight } from "lucide-react";
import { mockTopics } from "@/lib/mockData";

export default function PracticeBankPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800">
      <Sidebar activeTab="practice" />
      <main className="flex-1 md:ml-64 p-8">
        <h1 className="text-3xl font-bold mb-6 text-slate-900">🎯 Practice Bank</h1>
        <p className="text-slate-600 mb-8">
          Access targeted drills, custom quizzes, and untimed practice. **782** questions
          available.
        </p>

        <div className="flex gap-4 mb-8">
          <div className="relative flex-grow">
            <Search
              size={20}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Search by topic, keyword, or question ID..."
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700">
            Custom Quiz
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Topic List (2/3 width) */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-semibold mb-2">Recommended Practice Sets</h2>
            {mockTopics.map((topic) => (
              <Card key={topic.id} className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <topic.icon size={24} className="text-slate-600" />
                  <div>
                    <p className="font-medium text-lg">{topic.title}</p>
                    <p className="text-sm text-slate-500">
                      {topic.questions} questions available
                    </p>
                  </div>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-green-500 text-white hover:bg-green-600">
                  Start Drill <ArrowRight size={16} />
                </button>
              </Card>
            ))}
          </div>

          {/* Leaderboard/Challenge Sidebar (1/3 width) */}
          <div className="space-y-6">
            <Card className="bg-amber-50 border-amber-200">
              <div className="flex items-center gap-2 mb-3">
                <Clock size={20} className="text-amber-600" />
                <h3 className="font-bold text-lg text-amber-800">Timed Challenges</h3>
              </div>
              <p className="text-sm text-amber-700 mb-4">
                Join a live 20-question, 15-minute challenge against other students!
              </p>
              <button className="w-full bg-amber-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-amber-700 flex items-center justify-center gap-2">
                <Users size={16} /> Join Live Challenge
              </button>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
