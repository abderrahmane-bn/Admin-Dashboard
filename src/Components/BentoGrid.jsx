import { twMerge } from "tailwind-merge";
import React from "react";
import { motion } from "framer-motion";
export const BentoGrid = ({ className, children }) => {
  return (
    <div
      className={twMerge(
        "mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 auto-rows-auto",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({ 
  title, 
  description, 
  value, 
  rate, 
  rateColor, 
  icon,
  span,
   
}) => {
  // Render default stat card with animated icon
  return (
    <div className={`bg-white rounded-xl p-6 shadow-sm ${span || ""}`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm text-gray-500 mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
        </div>
        <motion.div 
          className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center cursor-pointer"
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          {icon && React.cloneElement(icon, { className: "w-5 h-5 text-blue-600" })}
        </motion.div>
      </div>
      <div className="flex items-center gap-2">
        <span className={`text-sm font-medium ${rateColor}`}>{rate}</span>
        <span className="text-xs text-gray-500">{description}</span>
      </div>
    </div>
  );
};

