import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const trafficData = [
  { name: "Direct", value: 4500, color: "#2a51ce" },
  { name: "Email", value: 1500, color: "#e81620" },
  { name: "Organic Search", value: 3200, color: "#22c55e" },
  { name: "Referral", value: 2000, color: "#facc15" },
  { name: "Social Media", value: 2800, color: "#dbfce7" },
];

const TrafficSources = () => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm md:col-span-2">
      <h3 className="text-lg font-semibold text-(--color-text) mb-6">Traffic Sources</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={trafficData}
            cx="50%"
            cy="50%"
            innerRadius={80}
            outerRadius={120}
            paddingAngle={2}
            dataKey="value"
          >
            {trafficData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '8px 12px'
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      
      {/* Legend with values */}
      <div className="grid grid-cols-2 gap-3 mt-6">
        {trafficData.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: item.color }}
              ></span>
              <span className="text-sm text-gray-600">{item.name}</span>
            </div>
            <span className="text-sm font-semibold text-gray-800">
              {item.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrafficSources;