import { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { calculateTotals, groupByCategory } from '../utils/helpers';

export const useAIInsights = () => {
  const { transactions, budgets } = useAppContext();

  const insights = useMemo(() => {
    if (transactions.length === 0) return null;

    const { income, expense, balance } = calculateTotals(transactions);
    const categoryTotals = groupByCategory(transactions);
    
    // 1. Health Score (0-100)
    let healthScore = 50; 
    if (income > 0) {
      const savingsRate = ((income - expense) / income) * 100;
      if (savingsRate >= 20) healthScore += 30;
      else if (savingsRate > 0) healthScore += 15;
      else healthScore -= 20;
    }

    // 2. Spending Patterns & Warnings
    const warnings = [];
    const recommendations = [];

    // Check against budgets
    Object.entries(categoryTotals).forEach(([category, amount]) => {
      const budget = budgets[category];
      if (budget) {
        if (amount > budget) {
          warnings.push(`You have exceeded your budget for ${category} by $${(amount - budget).toFixed(2)}.`);
        } else if (amount > budget * 0.8) {
          warnings.push(`You are nearing your budget limit for ${category}.`);
        }
      }
    });

    // Detect highest expense category
    let highestCategory = '';
    let maxExpense = 0;
    Object.entries(categoryTotals).forEach(([category, amount]) => {
      if (amount > maxExpense) {
        maxExpense = amount;
        highestCategory = category;
      }
    });

    if (highestCategory) {
      recommendations.push(`A significant portion of your spending is on ${highestCategory}. Consider reviewing these expenses.`);
    }

    if (balance > 0) {
      recommendations.push(`Great job! You saved $${balance.toFixed(2)} this period. Consider investing it or putting it in a high-yield savings account.`);
    } else if (balance < 0) {
      recommendations.push(`You are currently running a deficit of $${Math.abs(balance).toFixed(2)}. Try to reduce non-essential expenses.`);
    }

    return {
      healthScore: Math.max(0, Math.min(100, healthScore)),
      warnings,
      recommendations,
      topCategory: { name: highestCategory, amount: maxExpense }
    };
  }, [transactions, budgets]);

  return insights;
};
