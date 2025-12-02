// lib/mockData.ts
import { UserState, Activity } from "@/types";
import { CheckCircle2, Zap, BookOpen, Hash } from "lucide-react";

export const USER_STATE: UserState = {
  name: "Carlos",
  examDate: "2026-06-01",
  streakDays: 12,
  projectedScore: 1340,
  targetScore: 1550,
  progress: {
    math: 640,
    reading: 400,
  },
  nextUp: {
    topic: "Heart of Algebra: Linear Equations",
    estimatedTime: "15 min",
    type: "Practice Set",
  },
  recentActivity: [
    { id: 1, title: "Practice Exam #2", score: "1280", date: "2 days ago", type: "exam" },
    { id: 2, title: "Advanced Grammar", score: "8/10", date: "Yesterday", type: "drill" },
    { id: 3, title: "Geometry Basics", score: "10/10", date: "Today", type: "drill" },
  ] as Activity[],
};

export const mockUnits = [
  {
    id: 1,
    title: "Heart of Algebra (65% complete)",
    status: "In Progress",
    color: "text-blue-600",
    icon: Zap,
  },
  {
    id: 2,
    title: "Problem Solving and Data Analysis",
    status: "Starting Next",
    color: "text-amber-600",
    icon: BookOpen,
  },
  {
    id: 3,
    title: "Expression of Ideas",
    status: "Not Started",
    color: "text-slate-400",
    icon: BookOpen,
  },
  {
    id: 4,
    title: "Command of Evidence",
    status: "Completed",
    color: "text-green-600",
    icon: CheckCircle2,
  },
];

export const mockExams = [
  {
    id: 1,
    title: "Practice Exam #3",
    date: "Saturday, April 20th",
    time: "9:00 AM",
    status: "Scheduled",
    score: null,
  },
  {
    id: 2,
    title: "Practice Exam #2",
    date: "Last Week",
    time: "1:00 PM",
    status: "Completed",
    score: 1280,
  },
  {
    id: 3,
    title: "Official SAT Test Date",
    date: "June 1st, 2026",
    time: "8:00 AM",
    status: "Confirmed",
    score: null,
  },
];

export const mockTopics = [
  { id: 1, title: "Advanced Grammar Rules", questions: 45, type: "Writing", icon: Hash },
  { id: 2, title: "Quadratic Equations", questions: 72, type: "Math", icon: Hash },
  { id: 3, title: "Inference & Conclusion", questions: 30, type: "Reading", icon: Hash },
];

export const mockPerformance = [
  { area: "Linear Equations", mastery: 85, accuracy: 78, attempts: 250 },
  { area: "Passage Inference", mastery: 42, accuracy: 65, attempts: 180 },
  { area: "Geometry & Trig", mastery: 73, accuracy: 40, attempts: 90 },
];

export const MOCK_ACTIVITIES: Activity[] = USER_STATE.recentActivity;
