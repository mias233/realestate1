import { useState } from 'react';
import { EXPENSE_CATEGORIES, INCOME_SOURCES } from '../utils/helpers';
import { X } from 'lucide-react';

const TransactionForm = ({ onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(
    initialData || {
      title: '',
      amount: '',
      category: EXPENSE_CATEGORIES[0],
      type: 'expense',
      notes: ''
    }
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.amount || isNaN(formData.amount)) return;
    
    onSubmit({
      ...formData,
      amount: parseFloat(formData.amount)
    });
    onClose();
  };

  const categories = formData.type === 'expense' ? EXPENSE_CATEGORIES : INCOME_SOURCES;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-surface rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center p-6 border-b border-border">
          <h2 className="text-xl font-bold text-textMain">
            {initialData ? 'Edit Transaction' : 'Add Transaction'}
          </h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-textMuted">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="flex gap-4 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
            <button
              type="button"
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                formData.type === 'expense' ? 'bg-surface shadow-sm text-rose-500' : 'text-textMuted hover:text-textMain'
              }`}
              onClick={() => setFormData({ ...formData, type: 'expense', category: EXPENSE_CATEGORIES[0] })}
            >
              Expense
            </button>
            <button
              type="button"
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                formData.type === 'income' ? 'bg-surface shadow-sm text-emerald-500' : 'text-textMuted hover:text-textMain'
              }`}
              onClick={() => setFormData({ ...formData, type: 'income', category: INCOME_SOURCES[0] })}
            >
              Income
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-textMuted mb-1">Title</label>
            <input
              type="text"
              required
              className="input-field"
              placeholder="E.g., Groceries"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-textMuted mb-1">Amount</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-textMuted">$</span>
              <input
                type="number"
                required
                step="0.01"
                min="0.01"
                className="input-field pl-8"
                placeholder="0.00"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-textMuted mb-1">Category</label>
            <select
              className="input-field"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-textMuted mb-1">Notes (Optional)</label>
            <textarea
              className="input-field min-h-[80px] resize-none"
              placeholder="Add details..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            />
          </div>

          <div className="pt-4 flex gap-3">
            <button type="button" onClick={onClose} className="flex-1 btn-secondary">
              Cancel
            </button>
            <button type="submit" className="flex-1 btn-primary">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionForm;
