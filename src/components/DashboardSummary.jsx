import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export const DashboardSummary = () => {
  const { holdings, prices } = usePortfolio();

  let totalInvested = 0;
  let currentValue = 0;

  holdings.forEach(h => {
    const invested = h.quantity * h.avgPrice;
    totalInvested += invested;
    const currentPrice = prices[h.symbol] || h.avgPrice; // Fallback to avgPrice if not fetched
    currentValue += h.quantity * currentPrice;
  });

  const totalPnL = currentValue - totalInvested;
  const pnlPercent = totalInvested > 0 ? (totalPnL / totalInvested) * 100 : 0;
  
  const isPositive = totalPnL >= 0;

  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(val);

  return (
    <div className="dashboard-summary">
      <div className="card summary-card">
        <h3>Total Invested</h3>
        <div className="value">{formatCurrency(totalInvested)}</div>
      </div>
      <div className="card summary-card">
        <h3>Current Value</h3>
        <div className="value">{formatCurrency(currentValue)}</div>
      </div>
      <div className="card summary-card">
        <h3>Total Returns</h3>
        <div className={`value ${isPositive ? 'positive' : 'negative'}`}>
          {isPositive ? '+' : ''}{formatCurrency(totalPnL)}
        </div>
        <div className={`sub-value ${isPositive ? 'positive' : 'negative'}`}>
          {isPositive ? '+' : ''}{pnlPercent.toFixed(2)}%
        </div>
      </div>
    </div>
  );
};
