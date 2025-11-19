import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Users,
  ShoppingCart,
  Package,
  TrendingUp,
  FileText,
  MessageSquare,
  Calendar,
  HelpCircle,
  Settings,
  LogOut,
} from "lucide-react";

const Sidebar = () => {
  const [activeItem, setActiveItem] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const mainMenuItems = [
    { icon: BarChart3, label: "Dashboard" },
    { icon: Users, label: "Users" },
    { icon: ShoppingCart, label: "Orders" },
    { icon: Package, label: "Products" },
    { icon: TrendingUp, label: "Analytics" },
    { icon: FileText, label: "Reports" },
    { icon: MessageSquare, label: "Messages" },
    { icon: Calendar, label: "Calendar" },
  ];

  const otherMenuItems = [
    { icon: HelpCircle, label: "Help & Support" },
    { icon: Settings, label: "Settings" },
    { icon: LogOut, label: "Logout" },
  ];

  return (
    <motion.div className="bg-(--bg-secondary) w-64 h-screen flex flex-col border-r border-gray-200 fixed left-0 top-0 overflow-hidden z-50"
    >
      {/* Logo Section */}
      <motion.div
        className="p-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3">
          <motion.div
            className="w-9 h-9 bg-gray-900 rounded-lg flex items-center justify-center cursor-pointer"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <span className="text-white font-bold text-lg">A</span>
          </motion.div>
          <div>
            <h1 className="text-xl font-semibold text-(--color-text)">
              AB Tech
            </h1>
            <p className="text-xs text-gray-500">ab_tech@gmail.com</p>
          </div>
        </div>
      </motion.div>

      {/* Menu Container */}
      <div className="flex-1 flex flex-col justify-between px-4 pb-6">
        {/* Main Menu */}
        <div>
          <motion.p
            className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Main Menu
          </motion.p>

          <ul className="space-y-1">
            {mainMenuItems.map((item) => {
              const Icon = item.icon;

              return (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.05 }}
                  whileHover={{ x: 5 }}
                  onClick={() => setActiveItem(item.label)}
                  onHoverStart={() => {
                    setActiveItem(item.label);
                    setHoveredItem(item.label);
                  }}
                  onHoverEnd={() => {
                    setActiveItem(null);
                    setHoveredItem(null);
                  }}
                >
                  <motion.div
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer relative overflow-hidden text-(--color-text-medium)`}
                    whileTap={{ scale: 0.98 }}
                  >
                    {activeItem === item.label && (
                      <motion.div
                        className="absolute inset-0 bg-gray-900"
                        layoutId="activeBackground"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    <motion.div
                      className={`relative z-10 ${activeItem === item.label ? 'text-white' : ''}`}
                      animate={{ 
                        scale: hoveredItem === item.label ? 1.1 : 1,
                        rotate: hoveredItem === item.label ? 5 : 0
                      }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      <Icon size={18} />
                    </motion.div>
                    <span className={`text-sm font-medium relative z-10 ${activeItem === item.label ? 'text-white' : ''}`}>
                      {item.label}
                    </span>
                  </motion.div>
                </motion.li>
              );
            })}
          </ul>
        </div>

        {/* Other Section */}
        <div>
          <motion.p
            className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            Other
          </motion.p>

          <ul className="space-y-1">
            {otherMenuItems.map((item) => {
              const Icon = item.icon;

              return (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.05 }}
                  whileHover={{ x: 5 }}
                  onHoverStart={() => {
                    setActiveItem(item.label);
                    setHoveredItem(item.label);
                  }}
                  onHoverEnd={() => {
                    setActiveItem(null);
                    setHoveredItem(null);
                  }}
                >
                  <motion.div
                    className="flex items-center gap-3 px-3 py-2.5 text-(--color-text-medium) rounded-lg cursor-pointer relative overflow-hidden"
                    whileTap={{ scale: 0.98 }}
                  >
                    {activeItem === item.label && (
                      <motion.div
                        className="absolute inset-0 bg-gray-900"
                        layoutId="activeBackground"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    <motion.div
                      className={`relative z-10 ${activeItem === item.label ? 'text-white' : ''}`}
                      animate={{ 
                        scale: hoveredItem === item.label ? 1.1 : 1,
                        rotate: hoveredItem === item.label ? 5 : 0
                      }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      <Icon size={18} />
                    </motion.div>
                    <span className={`text-sm font-medium relative z-10 ${activeItem === item.label ? 'text-white' : ''}`}>
                      {item.label}
                    </span>
                  </motion.div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

export default Sidebar;