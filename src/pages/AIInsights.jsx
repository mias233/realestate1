import { useAIInsights } from '../hooks/useAIInsights';
import { BrainCircuit, AlertCircle, Lightbulb, Activity, TrendingDown, CheckCircle2 } from 'lucide-react';

const AIInsights = () => {
  const insights = useAIInsights();

  if (!insights) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-textMain">AI Insights</h1>
          <p className="text-textMuted mt-1">Smart analysis of your spending habits.</p>
        </div>
        <div className="glass p-10 rounded-2xl flex flex-col items-center justify-center text-center">
          <BrainCircuit size={48} className="text-slate-300 dark:text-slate-700 mb-4" />
          <h3 className="text-xl font-bold text-textMain mb-2">Not enough data</h3>
          <p className="text-textMuted max-w-md">
            Add some transactions and set up your budget to receive personalized AI insights and health scores.
          </p>
        </div>
      </div>
    );
  }

  const { healthScore, warnings, recommendations, topCategory } = insights;

  let scoreColor = 'text-emerald-500';
  if (healthScore < 40) scoreColor = 'text-rose-500';
  else if (healthScore < 70) scoreColor = 'text-amber-500';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-textMain">AI Insights</h1>
        <p className="text-textMuted mt-1">Smart analysis of your spending habits.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Health Score Card */}
        <div className="glass p-6 rounded-2xl lg:col-span-1 flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <h3 className="text-lg font-bold text-textMain mb-6 flex items-center gap-2">
            <Activity className="text-primary-500" /> Financial Health
          </h3>
          <div className="relative w-40 h-40 flex items-center justify-center mb-4">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="80" cy="80" r="70" className="stroke-slate-200 dark:stroke-slate-700 fill-none" strokeWidth="12" />
              <circle 
                cx="80" cy="80" r="70" 
                className={`fill-none transition-all duration-1000 ease-out ${
                  healthScore < 40 ? 'stroke-rose-500' : healthScore < 70 ? 'stroke-amber-500' : 'stroke-emerald-500'
                }`} 
                strokeWidth="12"
                strokeDasharray={`${(healthScore / 100) * 440} 440`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className={`text-4xl font-bold ${scoreColor}`}>{healthScore}</span>
              <span className="text-xs font-medium text-textMuted uppercase tracking-wider mt-1">Score</span>
            </div>
          </div>
          <p className="text-sm text-textMuted px-4">
            {healthScore >= 80 ? 'Excellent! Your finances are in great shape.' : 
             healthScore >= 60 ? 'Good, but there is room for improvement.' : 
             'Warning: Your financial health needs attention.'}
          </p>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {/* Warnings */}
          <div className="glass p-6 rounded-2xl">
             <h3 className="text-lg font-bold text-textMain mb-4 flex items-center gap-2">
              <AlertCircle className="text-rose-500" /> Alerts & Warnings
            </h3>
            {warnings.length > 0 ? (
              <ul className="space-y-3">
                {warnings.map((warning, index) => (
                  <li key={index} className="flex items-start gap-3 p-4 bg-rose-50 dark:bg-rose-900/10 rounded-xl border border-rose-100 dark:border-rose-900/20">
                    <AlertCircle size={20} className="text-rose-500 shrink-0 mt-0.5" />
                    <p className="text-sm text-rose-700 dark:text-rose-300 leading-relaxed">{warning}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex items-center gap-3 p-4 bg-emerald-50 dark:bg-emerald-900/10 rounded-xl border border-emerald-100 dark:border-emerald-900/20">
                <CheckCircle2 size={20} className="text-emerald-500 shrink-0" />
                <p className="text-sm text-emerald-700 dark:text-emerald-300">No warnings at the moment. You're doing great!</p>
              </div>
            )}
          </div>

          {/* Recommendations */}
          <div className="glass p-6 rounded-2xl">
             <h3 className="text-lg font-bold text-textMain mb-4 flex items-center gap-2">
              <Lightbulb className="text-amber-500" /> Smart Recommendations
            </h3>
            {recommendations.length > 0 ? (
              <ul className="space-y-3">
                {recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start gap-3 p-4 bg-indigo-50 dark:bg-indigo-900/10 rounded-xl border border-indigo-100 dark:border-indigo-900/20">
                    <Lightbulb size={20} className="text-indigo-500 shrink-0 mt-0.5" />
                    <p className="text-sm text-indigo-700 dark:text-indigo-300 leading-relaxed">{rec}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-textMuted italic p-4 text-center">No specific recommendations right now. Keep up the good habits!</p>
            )}
          </div>
          
          {/* Spending Pattern */}
           {topCategory && topCategory.amount > 0 && (
             <div className="glass p-6 rounded-2xl bg-gradient-to-r from-primary-500 to-primary-600 text-white">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/20 rounded-xl">
                    <TrendingDown size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Top Expense Category: {topCategory.name}</h3>
                    <p className="text-primary-100 text-sm leading-relaxed">
                      You've spent the most on {topCategory.name} this period. Consider evaluating if these expenses align with your long-term financial goals.
                    </p>
                  </div>
                </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default AIInsights;
