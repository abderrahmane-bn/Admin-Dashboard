import React from "react";
import { dashboardCards } from "../dashboardData";
import { SlArrowDown } from "react-icons/sl";
import {
  Calendar,
  DollarSign,
  Users,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";
import { BentoGrid, BentoGridItem } from "../Components/BentoGrid";
import RevenueChart from "../Components/RevenueChart";
import SalesByCategory from "../Components/SaledByCategory";
import TrafficSources from "../Components/TrafficSources";
import RecentActivity from "../Components/RecentActivity";
import RecentOrders from "../Components/RecentOrders";
import TopProducts from "../Components/TopProducts";
import GoalsProgress from "../Components/GoalsProgress";

const iconMap = {
  DollarSign: DollarSign,
  Users: Users,
  ShoppingCart: ShoppingCart,
  TrendingUp: TrendingUp,
};

const Main = () => {
  return (
    <div className="bg-(--bg) min-h-screen w-full overflow-x-hidden">
      <div className="max-w-screen-3xl mx-auto p-4 md:p-6 lg:p-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl md:text-2xl lg:text-3xl text-(--color-text) font-semibold">
              Dashboard Overview
            </h2>
            <p className="text-sm md:text-base text-(--color-text-medium)">
              Welcome back, here's what's happening from this month
            </p>
          </div>
          <button className="w-full md:w-auto flex items-center justify-center gap-2 px-4 md:px-6 py-2.5 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-lg hover:from-gray-700 hover:to-gray-800 transition-all shadow-md">
            <Calendar size={16} />
            <span className="text-sm font-medium">This Month</span>
            <SlArrowDown size={12} />
          </button>
        </div>

        {/* Dashboard Grid */}
        <BentoGrid>
          {dashboardCards.map((card) => {
            const IconComponent = iconMap[card.icon];
            return (
              <BentoGridItem
                key={card.id}
                title={card.title}
                description={card.description}
                value={card.value}
                rate={card.rate}
                rateColor={card.rateColor}
                icon={<IconComponent />}
              />
            );
          })}

          {/* Add the new components */}
          <RevenueChart />
          <SalesByCategory />
          <TrafficSources />
          <TopProducts />
          <RecentActivity />
          <GoalsProgress />
          <RecentOrders />
        </BentoGrid>
      </div>
    </div>
  );
};

export default Main;