import React from 'react';

export const StatCard = ({ title, val, icon, colorClass }) => (
  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
    <div>
      <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
      <h2 className="text-3xl font-bold text-gray-900">${val.toLocaleString()}</h2>
    </div>
    <div className={`p-4 rounded-xl ${colorClass}`}>{icon}</div>
  </div>
);