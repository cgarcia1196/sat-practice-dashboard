// components/dashboard/HeroSection.tsx

import React from "react";
import { Clock, ArrowRight } from "lucide-react";

interface NextUp {
  topic: string;
  estimatedTime: string;
  type: string;
}

interface Props {
  nextUp: NextUp;
}

export function HeroSection({ nextUp }: Props) {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
      <div className="relative z-10">
        <div className="flex items-center gap-2 text-blue-100 text-sm font-medium mb-2">
          <Clock size={16} />
          <span>Up Next • {nextUp.estimatedTime}</span>
        </div>
        <h2 className="text-3xl font-bold mb-2">{nextUp.topic}</h2>
        <p className="text-blue-100 mb-6 max-w-md">
          Continue your mastery of {nextUp.topic.split(":")[0]}. You've completed 2 of 5
          modules in this section.
        </p>
        <button className="bg-white text-blue-700 px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors flex items-center gap-2">
          Resume Learning <ArrowRight size={18} />
        </button>
      </div>
      {/* Decorative Circle */}
      <div className="absolute -right-10 -bottom-20 w-64 h-64 bg-white opacity-10 rounded-full blur-2xl"></div>
    </div>
  );
}
