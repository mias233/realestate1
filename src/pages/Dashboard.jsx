import { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { calculateTotals, formatCurrency } from '../utils/helpers';
import { TrendingUp, TrendingDown, Wallet, Plus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { transactions } = useAppContext();
  const { income, expense, balance } = calculateTotals(transactions);
  
  const recentTransactions = transactions.slice(0, 5);

  const StatCard = ({ title, amount, icon: Icon, type, delay = '0ms' }) => (
    <div 
      className="glass p-6 flex items-center gap-4 hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300 animate-fade-in-up opacity-0"
      style={{ animationDelay: delay }}
    >
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg ${
        type === 'income' ? 'bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-emerald-500/30' : 
        type === 'expense' ? 'bg-gradient-to-br from-rose-400 to-rose-600 shadow-rose-500/30' : 
        'bg-gradient-to-br from-primary-400 to-primary-600 shadow-primary-500/30'
      }`}>
        <Icon size={26} />
      </div>
      <div>
        <p className="text-sm text-textMuted font-medium mb-1 uppercase tracking-wider">{title}</p>
        <h3 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-textMain to-slate-500">{formatCurrency(amount)}</h3>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-textMain">Financial Overview</h1>
          <p className="text-textMuted mt-1">Here is a summary of your current finances.</p>
        </div>
        <Link to="/transactions" className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          <span>Add Transaction</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Balance" amount={balance} icon={Wallet} type="balance" delay="100ms" />
        <StatCard title="Total Income" amount={income} icon={TrendingUp} type="income" delay="200ms" />
        <StatCard title="Total Expenses" amount={expense} icon={TrendingDown} type="expense" delay="300ms" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in-up opacity-0" style={{ animationDelay: '400ms' }}>
        {/* Recent Transactions */}
        <div className="lg:col-span-2 glass p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-textMain">Recent Transactions</h2>
            <Link to="/transactions" className="text-sm font-medium text-primary-600 hover:text-primary-700 flex items-center gap-1">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          
          {recentTransactions.length > 0 ? (
            <div className="space-y-4">
              {recentTransactions.map(t => (
                <div key={t.id} className="flex items-center justify-between p-4 rounded-xl border border-border hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      t.type === 'income' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'
                    }`}>
                      {t.type === 'income' ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                    </div>
                    <div>
                      <h4 className="font-semibold text-textMain">{t.title}</h4>
                      <p className="text-xs text-textMuted">{t.category} • {new Date(t.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className={`font-bold ${t.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-textMuted">
              <p>No transactions yet.</p>
              <Link to="/transactions" className="text-primary-500 hover:underline mt-2 inline-block">Add your first transaction</Link>
            </div>
          )}
        </div>

        {/* Quick Insights (Placeholder for actual AI Insights on dashboard) */}
        <div className="glass rounded-2xl p-6 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-indigo-500/20">
          <h2 className="text-lg font-bold text-textMain mb-4 flex items-center gap-2">
            <span className="text-indigo-500">✨</span> Smart Insight
          </h2>
          <div className="p-4 bg-surface rounded-xl border border-border shadow-sm">
            <p className="text-sm text-textMain leading-relaxed">
              Your spending is on track this month! However, we noticed your <span className="font-semibold text-rose-500">Food</span> expenses are 15% higher than usual.
            </p>
            <div className="mt-4 pt-4 border-t border-border flex justify-between items-center">
              <span className="text-xs font-semibold text-textMuted uppercase tracking-wider">Health Score</span>
              <span className="text-lg font-bold text-emerald-500">85/100</span>
            </div>
          </div>
          <Link to="/insights" className="w-full mt-4 btn-secondary flex justify-center items-center gap-2">
            View Full Analysis
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
