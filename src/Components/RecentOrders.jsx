import React from "react";
import { Eye, Download } from "lucide-react";

const ordersData = [
  {
    id: "#ORD-2341",
    customer: "John Doe",
    product: "Wireless Headphones",
    amount: "$129.99",
    status: "Completed",
    statusColor: "bg-green-100 text-green-700",
    date: "Oct 23, 2023",
  },
  {
    id: "#ORD-2340",
    customer: "Jane Smith",
    product: "Smart Watch Pro",
    amount: "$299.99",
    status: "Processing",
    statusColor: "bg-blue-100 text-blue-700",
    date: "Oct 23, 2023",
  },
  {
    id: "#ORD-2339",
    customer: "Mike Johnson",
    product: "Laptop Stand",
    amount: "$49.99",
    status: "Completed",
    statusColor: "bg-green-100 text-green-700",
    date: "Oct 22, 2023",
  },
  {
    id: "#ORD-2338",
    customer: "Sarah Williams",
    product: "USB-C Cable",
    amount: "$19.99",
    status: "Shipped",
    statusColor: "bg-purple-100 text-purple-700",
    date: "Oct 22, 2023",
  },
  {
    id: "#ORD-2337",
    customer: "Tom Brown",
    product: "Phone Case",
    amount: "$24.99",
    status: "Cancelled",
    statusColor: "bg-red-100 text-red-700",
    date: "Oct 21, 2023",
  },
];

const RecentOrders = () => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm col-span-1 lg:col-span-4">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Recent Orders</h3>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left text-xs font-semibold text-gray-600 pb-3 uppercase">
                Order ID
              </th>
              <th className="text-left text-xs font-semibold text-gray-600 pb-3 uppercase">
                Customer
              </th>
              <th className="text-left text-xs font-semibold text-gray-600 pb-3 uppercase">
                Product
              </th>
              <th className="text-left text-xs font-semibold text-gray-600 pb-3 uppercase">
                Amount
              </th>
              <th className="text-left text-xs font-semibold text-gray-600 pb-3 uppercase">
                Status
              </th>
              <th className="text-left text-xs font-semibold text-gray-600 pb-3 uppercase">
                Date
              </th>
              <th className="text-left text-xs font-semibold text-gray-600 pb-3 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {ordersData.map((order, index) => (
              <tr
                key={index}
                className="border-b border-gray-100 hover:bg-gray-50 transition"
              >
                <td className="py-4 text-sm font-medium text-gray-800">
                  {order.id}
                </td>
                <td className="py-4 text-sm text-gray-600">{order.customer}</td>
                <td className="py-4 text-sm text-gray-600">{order.product}</td>
                <td className="py-4 text-sm font-medium text-gray-800">
                  {order.amount}
                </td>
                <td className="py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${order.statusColor}`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="py-4 text-sm text-gray-600">{order.date}</td>
                <td className="py-4">
                  <div className="flex gap-2">
                    <button className="p-1.5 hover:bg-gray-100 rounded-lg transition">
                      <Eye size={16} className="text-gray-600" />
                    </button>
                    <button className="p-1.5 hover:bg-gray-100 rounded-lg transition">
                      <Download size={16} className="text-gray-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentOrders;