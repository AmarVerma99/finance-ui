import React from 'react';
import { FinanceProvider, useFinance } from './context/FinanceContext';
import { DashboardCharts } from './components/DashboardCharts';
import { TransactionTable } from './components/TransactionTable';
import { StatCard } from './components/StatCard';
import { LayoutDashboard, Wallet, ArrowUpCircle, ArrowDownCircle, Shield } from 'lucide-react';

const Layout = () => {
  const { stats, role, setRole } = useFinance();

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-6 flex flex-col">
        <div className="flex items-center gap-3 mb-10 text-blue-400">
          <LayoutDashboard size={28} />
          <h1 className="text-xl font-bold tracking-tight text-white">FINANCE</h1>
        </div>
        <div className="mt-auto p-4 bg-gray-800 rounded-xl">
          <div className="flex items-center gap-2 mb-3 text-xs text-gray-400 font-bold uppercase"><Shield size={14} /> Role</div>
          <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full bg-gray-700 border-none rounded p-2 text-sm text-white">
            <option value="Admin">Admin</option>
            <option value="Viewer">Viewer</option>
          </select>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-10">
          <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
          <p className="text-gray-500">Welcome to your financial overview.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard title="Total Balance" val={stats.balance} icon={<Wallet />} colorClass="bg-blue-50 text-blue-600" />
          <StatCard title="Total Income" val={stats.income} icon={<ArrowUpCircle />} colorClass="bg-green-50 text-green-600" />
          <StatCard title="Total Expenses" val={stats.expense} icon={<ArrowDownCircle />} colorClass="bg-red-50 text-red-600" />
        </div>

        <DashboardCharts />
        <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
        <TransactionTable />
      </main>
    </div>
  );
};

export default function App() {
  return (
    <FinanceProvider>
      <Layout />
    </FinanceProvider>
  );
}