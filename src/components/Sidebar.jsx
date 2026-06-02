import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Receipt, PieChart, Wallet, BrainCircuit, Settings, X } from 'lucide-react';

const Sidebar = ({ onClose }) => {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Transactions', path: '/transactions', icon: Receipt },
    { name: 'Analytics', path: '/analytics', icon: PieChart },
    { name: 'Budget Planner', path: '/budget', icon: Wallet },
    { name: 'AI Insights', path: '/insights', icon: BrainCircuit },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside className="h-full bg-surface border-r border-border flex flex-col">
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary-500 flex items-center justify-center text-white">
            <BrainCircuit size={20} />
          </div>
          <span className="font-bold text-xl text-textMain">AI Expense</span>
        </div>
        <button className="lg:hidden p-1 rounded-md text-textMuted hover:bg-slate-100 dark:hover:bg-slate-800" onClick={onClose}>
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-semibold shadow-sm'
                    : 'text-textMuted hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-textMain'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={20} className={isActive ? 'text-primary-500' : ''} />
                  <span>{item.name}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 m-4 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-lg">
        <h4 className="font-semibold mb-1">Go Premium</h4>
        <p className="text-sm text-primary-100 mb-3 opacity-90">Unlock advanced AI analysis and unlimited history.</p>
        <button className="w-full py-2 bg-white text-primary-600 rounded-lg text-sm font-medium hover:bg-primary-50 transition-colors shadow-sm">
          Upgrade Now
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
