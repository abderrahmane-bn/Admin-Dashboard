import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

const productsData = [
  {
    name: "Wireless Headphones",
    sales: "1234 sales",
    revenue: "$24,680",
    trend: "+12.5%",
    trendUp: true,
  },
  {
    name: "Smart Watch Pro",
    sales: "982 sales",
    revenue: "$17,940",
    trend: "+8.3%",
    trendUp: true,
  },
  {
    name: "Laptop Stand",
    sales: "845 sales",
    revenue: "$11,980",
    trend: "-3.2%",
    trendUp: false,
  },
  {
    name: "USB-C Cable",
    sales: "543 sales",
    revenue: "$5,410",
    trend: "+5.7%",
    trendUp: true,
  },
  {
    name: "Phone Case",
    sales: "437 sales",
    revenue: "$4,330",
    trend: "-1.8%",
    trendUp: false,
  },
];

const TopProducts = () => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm col-span-1 lg:col-span-2">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Top Products</h3>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {productsData.map((product, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
          >
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-gray-800 mb-1">
                {product.name}
              </h4>
              <p className="text-xs text-gray-500">{product.sales} • {product.revenue}</p>
            </div>
            <div className="flex items-center gap-2">
              {product.trendUp ? (
                <TrendingUp size={16} className="text-green-600" />
              ) : (
                <TrendingDown size={16} className="text-red-600" />
              )}
              <span
                className={`text-sm font-semibold ${
                  product.trendUp ? "text-green-600" : "text-red-600"
                }`}
              >
                {product.trend}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopProducts;