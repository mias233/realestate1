import { useAppContext } from '../context/AppContext';
import { calculateTotals, groupByCategory } from '../utils/helpers';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const Analytics = () => {
  const { transactions, theme } = useAppContext();
  
  const textColor = theme === 'dark' ? '#f8fafc' : '#0f172a';
  const gridColor = theme === 'dark' ? '#334155' : '#e2e8f0';

  // Prepare data for Pie Chart (Expenses by Category)
  const categoryTotals = groupByCategory(transactions);
  const pieData = {
    labels: Object.keys(categoryTotals),
    datasets: [
      {
        data: Object.values(categoryTotals),
        backgroundColor: [
          '#0ea5e9', '#f43f5e', '#8b5cf6', '#10b981', '#f59e0b',
          '#ec4899', '#6366f1', '#14b8a6', '#64748b'
        ],
        borderWidth: 0,
      },
    ],
  };

  const pieOptions = {
    plugins: {
      legend: { position: 'bottom', labels: { color: textColor } }
    },
    cutout: '60%',
  };

  // Prepare data for Bar Chart (Monthly Income vs Expense)
  // Simplified for demo: Just showing totals for now, realistically needs date grouping
  const { income, expense } = calculateTotals(transactions);
  const barData = {
    labels: ['Total'],
    datasets: [
      {
        label: 'Income',
        data: [income],
        backgroundColor: '#10b981',
        borderRadius: 6,
      },
      {
        label: 'Expense',
        data: [expense],
        backgroundColor: '#f43f5e',
        borderRadius: 6,
      }
    ]
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top', labels: { color: textColor } },
    },
    scales: {
      y: { ticks: { color: textColor }, grid: { color: gridColor } },
      x: { ticks: { color: textColor }, grid: { display: false } }
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-textMain">Analytics</h1>
        <p className="text-textMuted mt-1">Visualize your financial data.</p>
      </div>

      {transactions.length === 0 ? (
        <div className="glass p-10 rounded-2xl text-center text-textMuted">
          <p>Not enough data to display analytics. Add some transactions first!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-textMain mb-6">Expenses by Category</h3>
            <div className="aspect-square flex items-center justify-center max-h-[400px]">
              <Pie data={pieData} options={pieOptions} />
            </div>
          </div>
          
          <div className="glass p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-textMain mb-6">Income vs Expenses</h3>
            <div className="aspect-square flex items-center justify-center max-h-[400px]">
               <Bar data={barData} options={barOptions} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analytics;
