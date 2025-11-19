import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  Menu,
  X,
} from "lucide-react";

const Sidebar2 = ({ isExpanded, setIsExpanded }) => {
  const [hoveredItem, setHoveredItem] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const handleMenuItemClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Hamburger Menu Button - Mobile Only */}
      {!mobileMenuOpen && (
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="md:hidden fixed top-4 right-4 z-50 p-2 bg-none"
        >
          <Menu size={24} className="text-gray-900" />
        </button>
      )}
      {/* Backdrop Overlay - Mobile Only */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="md:hidden fixed inset-0 bg-black/50 z-40"
          />
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <motion.div
        className="hidden md:flex bg-white h-screen flex-col border-r border-gray-200 fixed left-0 top-0 overflow-hidden z-50"
        initial={{ width: "80px" }}
        animate={{ width: isExpanded ? "256px" : "80px" }}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        {/* Logo Section */}
        <motion.div className="p-6 flex items-center gap-3">
          <motion.div
            className="w-9 h-9 bg-gray-900 rounded-lg flex items-center justify-center cursor-pointer flex-shrink-0"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <span className="text-white font-bold text-lg">A</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{
              opacity: isExpanded ? 1 : 0,
              display: isExpanded ? "block" : "none",
            }}
            transition={{ duration: 0.2 }}
          >
            <h1 className="text-xl font-semibold text-gray-900 whitespace-nowrap">
              AB Tech
            </h1>
            <p className="text-xs text-gray-500 whitespace-nowrap">
              ab_tech@gmail.com
            </p>
          </motion.div>
        </motion.div>

        {/* Menu Container */}
        <div className="flex-1 flex flex-col justify-between px-4 pb-6">
          {/* Main Menu */}
          <div>
            <motion.p
              className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider px-3"
              animate={{
                opacity: isExpanded ? 1 : 0,
                display: isExpanded ? "block" : "none",
              }}
              transition={{ duration: 0.2 }}
            >
              Main Menu
            </motion.p>

            <ul className="space-y-1">
              {mainMenuItems.map((item) => {
                const Icon = item.icon;
                const isHovered = hoveredItem === item.label;

                return (
                  <motion.li
                    key={item.label}
                    whileHover={{ x: 5 }}
                    onHoverStart={() => setHoveredItem(item.label)}
                    onHoverEnd={() => setHoveredItem(null)}
                  >
                    <motion.div
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer relative overflow-hidden text-gray-600"
                      whileTap={{ scale: 0.98 }}
                    >
                      {isHovered && (
                        <motion.div
                          className="absolute inset-0 bg-gray-900"
                          layoutId="activeBackground"
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 30,
                          }}
                        />
                      )}
                      <motion.div
                        className={`relative z-10 flex-shrink-0 ${
                          isHovered ? "text-white" : ""
                        }`}
                        animate={{
                          scale: isHovered ? 1.1 : 1,
                          rotate: isHovered ? 5 : 0,
                        }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <Icon size={18} />
                      </motion.div>
                      <motion.span
                        className={`text-sm font-medium relative z-10 whitespace-nowrap ${
                          isHovered ? "text-white" : ""
                        }`}
                        animate={{
                          opacity: isExpanded ? 1 : 0,
                          display: isExpanded ? "inline-block" : "none",
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        {item.label}
                      </motion.span>
                    </motion.div>
                  </motion.li>
                );
              })}
            </ul>
          </div>

          {/* Other Section */}
          <div>
            <motion.p
              className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider px-3"
              animate={{
                opacity: isExpanded ? 1 : 0,
                display: isExpanded ? "block" : "none",
              }}
              transition={{ duration: 0.2 }}
            >
              Other
            </motion.p>

            <ul className="space-y-1">
              {otherMenuItems.map((item) => {
                const Icon = item.icon;
                const isHovered = hoveredItem === item.label;

                return (
                  <motion.li
                    key={item.label}
                    whileHover={{ x: 5 }}
                    onHoverStart={() => setHoveredItem(item.label)}
                    onHoverEnd={() => setHoveredItem(null)}
                  >
                    <motion.div
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer relative overflow-hidden text-gray-600"
                      whileTap={{ scale: 0.98 }}
                    >
                      {isHovered && (
                        <motion.div
                          className="absolute inset-0 bg-gray-900"
                          layoutId="activeBackground"
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 30,
                          }}
                        />
                      )}
                      <motion.div
                        className={`relative z-10 flex-shrink-0 ${
                          isHovered ? "text-white" : ""
                        }`}
                        animate={{
                          scale: isHovered ? 1.1 : 1,
                          rotate: isHovered ? 5 : 0,
                        }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <Icon size={18} />
                      </motion.div>
                      <motion.span
                        className={`text-sm font-medium relative z-10 whitespace-nowrap ${
                          isHovered ? "text-white" : ""
                        }`}
                        animate={{
                          opacity: isExpanded ? 1 : 0,
                          display: isExpanded ? "inline-block" : "none",
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        {item.label}
                      </motion.span>
                    </motion.div>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="md:hidden fixed left-0 top-0 h-screen w-[280px] bg-white border-r border-gray-200 z-50 overflow-y-auto"
          >
            {/* Close Button */}
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={24} className="text-gray-900" />
            </button>

            {/* Logo Section */}
            <div className="p-6 flex items-center gap-3">
              <div className="w-9 h-9 bg-gray-900 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">AB Tech</h1>
                <p className="text-xs text-gray-500">ab_tech@gmail.com</p>
              </div>
            </div>

            {/* Menu Container */}
            <div className="px-4 pb-6">
              {/* Main Menu */}
              <div className="mb-8">
                <p className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider px-3">
                  Main Menu
                </p>
                <ul className="space-y-1">
                  {mainMenuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.label} onClick={handleMenuItemClick}>
                        <div className="flex items-center gap-3 px-3 py-3 rounded-lg cursor-pointer text-gray-600 hover:bg-gray-900 hover:text-white transition-colors">
                          <Icon size={18} />
                          <span className="text-sm font-medium">
                            {item.label}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Other Section */}
              <div>
                <p className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider px-3">
                  Other
                </p>
                <ul className="space-y-1">
                  {otherMenuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.label} onClick={handleMenuItemClick}>
                        <div className="flex items-center gap-3 px-3 py-3 rounded-lg cursor-pointer text-gray-600 hover:bg-gray-900 hover:text-white transition-colors">
                          <Icon size={18} />
                          <span className="text-sm font-medium">
                            {item.label}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar2;
