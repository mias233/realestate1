import { useAppContext } from '../context/AppContext';
import { Trash2, Shield, Bell, Moon, Sun, Download } from 'lucide-react';

const Settings = () => {
  const { theme, toggleTheme } = useAppContext();

  const handleResetData = () => {
    if (window.confirm('WARNING: This will permanently delete all your transactions and budgets. Are you sure?')) {
      window.localStorage.removeItem('ai-tracker-transactions');
      window.localStorage.removeItem('ai-tracker-budgets');
      window.location.reload();
    }
  };

  const SettingRow = ({ icon: Icon, title, description, action }) => (
    <div className="flex items-center justify-between p-4 border-b border-border last:border-0 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-textMuted">
          <Icon size={20} />
        </div>
        <div>
          <h4 className="font-medium text-textMain">{title}</h4>
          <p className="text-sm text-textMuted">{description}</p>
        </div>
      </div>
      <div>{action}</div>
    </div>
  );

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-textMain">Settings</h1>
        <p className="text-textMuted mt-1">Manage your application preferences.</p>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <SettingRow 
          icon={theme === 'dark' ? Moon : Sun}
          title="Appearance"
          description="Toggle between light and dark mode"
          action={
            <button onClick={toggleTheme} className="btn-secondary whitespace-nowrap">
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </button>
          }
        />
        <SettingRow 
          icon={Bell}
          title="Notifications"
          description="Manage budget alerts and insights (Demo)"
          action={
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked onChange={(e) => alert("Notifications " + (e.target.checked ? "Enabled" : "Disabled"))} />
              <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all border-gray-600 peer-checked:bg-primary-500"></div>
            </label>
          }
        />
        <SettingRow 
          icon={Shield}
          title="Privacy & Security"
          description="Your data is stored locally on your device"
          action={<span className="text-xs font-medium px-3 py-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-xl">Secure</span>}
        />
      </div>

      <div className="glass rounded-2xl overflow-hidden mt-6">
        <div className="p-4 border-b border-rose-500/20 bg-rose-500/10">
          <h3 className="font-bold text-rose-500 flex items-center gap-2">
            <Trash2 size={18} /> Danger Zone
          </h3>
        </div>
        <div className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h4 className="font-medium text-textMain">Reset Application Data</h4>
            <p className="text-sm text-textMuted mt-1 max-w-md">
              This will permanently delete all your transactions, budgets, and settings. This action cannot be undone.
            </p>
          </div>
          <button 
            onClick={handleResetData}
            className="px-5 py-2.5 bg-black hover:bg-rose-950 text-rose-500 hover:text-rose-400 border border-rose-500 rounded-xl font-medium transition-all duration-300 shadow-[0_0_10px_rgba(244,63,94,0.2)] hover:shadow-[0_0_20px_rgba(244,63,94,0.4)] active:scale-[0.97] whitespace-nowrap"
          >
            Reset All Data
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
