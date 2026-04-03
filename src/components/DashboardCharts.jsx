import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { TrendingUp, PieChart as PieIcon } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export const DashboardCharts = () => {
  const { transactions } = useFinance();
  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

  const categoryData = Object.values(
    transactions.reduce((acc, item) => {
      if (item.type === 'expense') {
        acc[item.category] = { name: item.category, value: (acc[item.category]?.value || 0) + item.amount };
      }
      return acc;
    }, {})
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center gap-2 mb-6"><TrendingUp className="text-blue-500 w-5 h-5" /><h3 className="font-bold text-gray-800">Balance Flow</h3></div>
        <div className="h-64"><ResponsiveContainer><AreaChart data={transactions}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="date" hide /><YAxis hide /><Tooltip /><Area type="monotone" dataKey="amount" stroke="#3b82f6" fill="#dbeafe" /></AreaChart></ResponsiveContainer></div>
      </div>
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center gap-2 mb-6"><PieIcon className="text-purple-500 w-5 h-5" /><h3 className="font-bold text-gray-800">Expenses</h3></div>
        <div className="h-64"><ResponsiveContainer><PieChart><Pie data={categoryData} innerRadius={60} outerRadius={80} dataKey="value">{categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div>
      </div>
    </div>
  );
};