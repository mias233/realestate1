import { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { EXPENSE_CATEGORIES, groupByCategory, formatCurrency } from '../utils/helpers';
import { Target, AlertTriangle, CheckCircle2 } from 'lucide-react';

const BudgetPlanner = () => {
  const { budgets, setBudget, transactions } = useAppContext();
  const [editingCategory, setEditingCategory] = useState(null);
  const [tempAmount, setTempAmount] = useState('');

  const categoryTotals = groupByCategory(transactions);

  const handleSaveBudget = (category) => {
    if (tempAmount && !isNaN(tempAmount)) {
      setBudget(category, parseFloat(tempAmount));
    }
    setEditingCategory(null);
    setTempAmount('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-textMain">Budget Planner</h1>
        <p className="text-textMuted mt-1">Set limits for your expense categories.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {EXPENSE_CATEGORIES.map(category => {
          const budgetAmount = budgets[category] || 0;
          const spentAmount = categoryTotals[category] || 0;
          const progress = budgetAmount > 0 ? (spentAmount / budgetAmount) * 100 : 0;
          const isOverBudget = spentAmount > budgetAmount && budgetAmount > 0;
          const isNearBudget = progress >= 80 && !isOverBudget;

          let progressColor = 'bg-primary-500';
          if (isOverBudget) progressColor = 'bg-rose-500';
          else if (isNearBudget) progressColor = 'bg-amber-500';

          return (
            <div key={category} className="glass p-5 rounded-2xl">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-textMain">{category}</h3>
                {editingCategory === category ? (
                  <div className="flex gap-2">
                    <input
                      type="number"
                      className="input-field py-1.5 px-3 w-28 text-sm"
                      autoFocus
                      placeholder="Amount"
                      value={tempAmount}
                      onChange={(e) => setTempAmount(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSaveBudget(category)}
                    />
                    <button onClick={() => handleSaveBudget(category)} className="btn-primary px-3 py-1.5 text-sm">Save</button>
                  </div>
                ) : (
                  <button 
                    onClick={() => {
                      setEditingCategory(category);
                      setTempAmount(budgetAmount ? budgetAmount.toString() : '');
                    }}
                    className="btn-secondary px-3 py-1.5 text-sm whitespace-nowrap"
                  >
                    {budgetAmount > 0 ? formatCurrency(budgetAmount) : 'Set Budget'}
                  </button>
                )}
              </div>

              {budgetAmount > 0 && (
                <>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-textMuted">Spent: {formatCurrency(spentAmount)}</span>
                    <span className={isOverBudget ? 'text-rose-500 font-medium' : 'text-textMuted'}>
                      {isOverBudget ? 'Over Budget' : `${formatCurrency(budgetAmount - spentAmount)} left`}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden">
                    <div 
                      className={`h-2.5 rounded-full ${progressColor} transition-all duration-500`}
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    ></div>
                  </div>
                  
                  {isOverBudget && (
                    <div className="mt-3 flex items-center gap-1.5 text-xs text-rose-500">
                      <AlertTriangle size={14} /> Exceeded by {formatCurrency(spentAmount - budgetAmount)}
                    </div>
                  )}
                  {isNearBudget && (
                    <div className="mt-3 flex items-center gap-1.5 text-xs text-amber-500">
                      <Target size={14} /> Nearing budget limit
                    </div>
                  )}
                  {progress < 80 && (
                    <div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-500">
                      <CheckCircle2 size={14} /> On track
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BudgetPlanner;
