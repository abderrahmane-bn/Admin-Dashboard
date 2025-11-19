import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const salesData = [
  { category: "Electronics", sales: 5200 },
  { category: "Clothing", sales: 3100 },
  { category: "Home", sales: 2900 },
  { category: "Sports", sales: 2400 },
  { category: "Books", sales: 1600 },
];

const SalesByCategory = () => {
  return (
    <div className="h-[400px] bg-white rounded-xl p-6 shadow-sm md:col-span-2">
      <h3 className="text-lg font-semibold text-(--color-text) mb-6">Sales by Category</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={salesData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#64748b" vertical={false} />
          <XAxis 
            dataKey="category" 
            stroke="#475569" 
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="#475569" 
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}`}
          />
          <Tooltip 
            cursor={{ fill: 'rgba(0, 0, 0, 0.05)' }}
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '8px 12px'
            }}
          />
          <Bar 
            dataKey="sales" 
            fill="#22c55e" 
            radius={[8, 8, 0, 0]}
            maxBarSize={60}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesByCategory;