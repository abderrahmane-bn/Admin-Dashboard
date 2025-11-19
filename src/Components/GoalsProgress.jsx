
import React from "react";

const goalsData = [
  {
    title: "Monthly Revenue Goal",
    current: 45231,
    target: 50000,
    percentage: 90.5,
    label: "90.5% Complete",
    color   : "#2a51ce", 
  },
  {
    title: "New Users Target",
    current: 2543,
    target: 3000,
    percentage: 84.8,
    label: "84.8% Complete",
    color   : "#22c55e",
  },
  {
    title: "Orders Processed",
    current: 1234,
    target: 1500,
    percentage: 82.3,
    label: "82.3% Complete",
    color   : "#e81620",
  },
  {
    title: "Customer Satisfaction",
    current: 88,
    target: 90,
    percentage: 97.8,
    label: "97.8% Complete",
    color   : "#facc15",
  },
];

const GoalsProgress = () => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm col-span-1 lg:col-span-3">
      <h3 className="text-lg font-semibold text-(--color-text) mb-6">
        Goals & Progress
      </h3>

      <div className="space-y-6">
        {goalsData.map((goal, index) => (
          <div key={index}>
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-sm font-medium text-(--color-text-medium)">{goal.title}</h4>
              <span className="text-xs font-semibold text-(--color-text-medium)">
                {goal.current.toLocaleString()} / {goal.target.toLocaleString()}
              </span>
            </div>
            <div className="relative w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`absolute left-0 top-0 h-full rounded-full transition-all duration-500`}
                style={{ width: `${goal.percentage}%`, backgroundColor: goal.color  }}
              ></div>
            </div>
            <p className="text-xs text-(--color-text-light) mt-1">{goal.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GoalsProgress;