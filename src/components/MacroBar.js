import React from 'react';

const MacroBar = ({ label, value, goal, color, icon: Icon }) => {
  const percentage = Math.min((value / goal) * 100, 100);
  
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <Icon size={16} style={{ color }} />
          <span className="text-sm font-medium">{label}</span>
        </div>
        <span className="text-sm font-bold">{value}г / {goal}г</span>
      </div>
      <div className="h-2 rounded-full bg-gray-700 overflow-hidden">
        <div 
          className="h-full rounded-full transition-all duration-500"
          style={{ 
            width: `${percentage}%`,
            background: `linear-gradient(90deg, ${color}, ${color}dd)`
          }}
        />
      </div>
    </div>
  );
};

export default MacroBar;