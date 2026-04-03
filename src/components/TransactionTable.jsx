import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Search, Plus } from 'lucide-react';

export const TransactionTable = () => {
  const { transactions, role, addTransaction } = useFinance();
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = transactions.filter(t => t.category.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-4 flex justify-between items-center bg-gray-50/50">
        <div className="relative w-64">
          <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
          <input className="pl-10 pr-4 py-2 w-full border rounded-xl text-sm" placeholder="Search..." onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
        {role === 'Admin' && (
          <button onClick={() => addTransaction({ date: '2026-04-03', amount: 100, category: 'Misc', type: 'expense' })} className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm flex items-center gap-2 hover:bg-blue-700 transition">
            <Plus size={16} /> Add Entry
          </button>
        )}
      </div>
      <table className="w-full text-left">
        <thead className="text-xs font-semibold text-gray-400 uppercase bg-gray-50">
          <tr><th className="px-6 py-4">Date</th><th className="px-6 py-4">Category</th><th className="px-6 py-4">Type</th><th className="px-6 py-4 text-right">Amount</th></tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {filtered.map(t => (
            <tr key={t.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm">{t.date}</td>
              <td className="px-6 py-4 font-medium">{t.category}</td>
              <td className="px-6 py-4"><span className={`px-2 py-1 rounded-full text-[10px] font-bold ${t.type === 'income' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{t.type}</span></td>
              <td className={`px-6 py-4 text-right font-bold ${t.type === 'income' ? 'text-green-600' : 'text-gray-900'}`}>${t.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};