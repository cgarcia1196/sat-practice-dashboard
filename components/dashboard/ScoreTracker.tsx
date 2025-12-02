import { Card } from "@/components/ui/Card";

interface Props {
  current: number;
  target: number;
}

export function ScoreTracker({ current, target }: Props) {
  const percentage = Math.min(100, (current / target) * 100);

  return (
    <Card className="bg-slate-900 text-white border-slate-800">
      <h3 className="text-slate-600 text-sm font-medium mb-2">Projected Total</h3>
      <div className="flex items-baseline gap-2">
        <span className="text-slate-700 text-4xl font-bold">{current}</span>
        <span className="text-slate-700">/ {target}</span>
      </div>
      <div className="mt-6 pt-6 border-t border-slate-700">
        <div className="flex justify-between items-center text-sm">
          <span className="text-slate-500">Goal Score</span>
          <span className="font-bold text-slate-700">{target}</span>
        </div>
        <div className="w-full bg-slate-700 h-1.5 rounded-full mt-3">
          <div
            className="bg-green-400 h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${percentage}%` }}
          ></div>{" "}
        </div>
        <p className="text-xs text-slate-400 mt-2">{target - current} points to go!</p>
      </div>
    </Card>
  );
}
