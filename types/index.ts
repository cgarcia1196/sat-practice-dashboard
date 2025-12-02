// types/index.ts
export interface NextUp {
  topic: string;
  estimatedTime: string;
  type: string;
}

export interface Activity {
  id: number;
  title: string;
  score: string;
  date: string;
  type: "exam" | "drill";
}

export interface UserState {
  name: string;
  examDate: string;
  streakDays: number;
  projectedScore: number;
  targetScore: number;
  progress: {
    math: number;
    reading: number;
  };
  nextUp: NextUp;
  recentActivity: Activity[];
}
