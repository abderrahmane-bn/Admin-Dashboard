import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

const chartData = [
  { month: "Jan", Revenue: 2000, Profit: 1500, Expenses: 1200 },
  { month: "Feb", Revenue: 3000, Profit: 2200, Expenses: 1800 },
  { month: "Mar", Revenue: 4500, Profit: 3000, Expenses: 2500 },
  { month: "Apr", Revenue: 5000, Profit: 3500, Expenses: 2800 },
  { month: "May", Revenue: 6000, Profit: 4200, Expenses: 3200 },
  { month: "Jun", Revenue: 7000, Profit: 5000, Expenses: 3500 },
  { month: "Jul", Revenue: 7500, Profit: 5500, Expenses: 3800 },
  { month: "Aug", Revenue: 8000, Profit: 6000, Expenses: 4000 },
  { month: "Sep", Revenue: 9000, Profit: 6800, Expenses: 4500 },
  { month: "Oct", Revenue: 10000, Profit: 7500, Expenses: 5000 },
];

const RevenueChart = () => {
  return (
    <div className="min-h-[350px] md:min-h-[400px] lg:min-h-[450px] bg-white rounded-xl p-4 md:p-6 shadow-sm md:col-span-1 lg:col-span-2">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4 md:mb-6">
        <h3 className="text-base md:text-lg font-semibold text-(--color-text)">
          Revenue Overview
        </h3>
        
        {/* Legend Buttons */}
        <div className="flex flex-wrap gap-3 md:gap-4 text-xs md:text-sm">
          <button className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors">
            <span className="w-2 h-2 rounded-full bg-blue-600"></span>
            <span className="whitespace-nowrap">Revenue</span>
          </button>
          <button className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors">
            <span className="w-2 h-2 rounded-full bg-gray-600"></span>
            <span className="whitespace-nowrap">Profit</span>
          </button>
          <button className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors">
            <span className="w-2 h-2 rounded-full bg-gray-300"></span>
            <span className="whitespace-nowrap">Expenses</span>
          </button>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height="100%" minHeight={250}>
        <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="month" 
            stroke="#888" 
            fontSize={11}
            tickMargin={8}
            className="md:text-xs"
          />
          <YAxis 
            stroke="#888" 
            fontSize={11}
            tickMargin={8}
            className="md:text-xs"
          />
          <Tooltip 
            contentStyle={{ 
              fontSize: '12px',
              borderRadius: '8px',
              border: '1px solid #e5e7eb'
            }}
          />
          <Area 
            type="monotone" 
            dataKey="Revenue" 
            stroke="#3b82f6" 
            fill="#3b82f6" 
            fillOpacity={0.1}
            strokeWidth={2}
          />
          <Area 
            type="monotone" 
            dataKey="Profit" 
            stroke="#6b7280" 
            fill="#6b7280" 
            fillOpacity={0.1}
            strokeWidth={2}
          />
          <Area 
            type="monotone" 
            dataKey="Expenses" 
            stroke="#d1d5db" 
            fill="#d1d5db" 
            fillOpacity={0.1}
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RevenueChart;