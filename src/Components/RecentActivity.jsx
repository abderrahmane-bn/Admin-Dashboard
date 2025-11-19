import React from "react";

const activityData = [
  {
    user: "John Doe",
    action: "Completed order",
    status: "success",
    statusColor: "bg-green-500",
    time: "5 min ago",
  },
  {
    user: "Jane Smith",
    action: "Registered account",
    status: "info",
    statusColor: "bg-blue-500",
    time: "12 min ago",
  },
  {
    user: "Mike Johnson",
    action: "Payment failed",
    status: "error",
    statusColor: "bg-red-500",
    time: "28 min ago",
  },
  {
    user: "Sarah Williams",
    action: "Updated profile",
    status: "info",
    statusColor: "bg-blue-500",
    time: "1 hour ago",
  },
  {
    user: "Tom Brown",
    action: "Completed order",
    status: "success",
    statusColor: "bg-green-500",
    time: "2 hours ago",
  },
];

const RecentActivity = () => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm col-span-1 lg:col-span-1">
      <h3 className="text-lg font-semibold text-gray-800 mb-6">
        Recent Activity
      </h3>

      <div className="space-y-4">
        {activityData.map((activity, index) => (
          <div key={index} className="flex items-start gap-4">
            <div className="relative">
              <div className={`w-2 h-2 rounded-full ${activity.statusColor} mt-2`}></div>
              {index !== activityData.length - 1 && (
                <div className="absolute left-1/2 top-4 w-0.5 h-12 bg-gray-200 -translate-x-1/2"></div>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-medium text-gray-800">
                  {activity.user}
                </p>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
              <p className="text-sm text-gray-600">{activity.action}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;