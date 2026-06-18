import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export const HoldingsList = () => {
  const { holdings, prices, deleteHolding, isLoadingPrices } = usePortfolio();

  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(val);

  if (holdings.length === 0) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
        <p style={{ color: 'var(--text-secondary)' }}>No holdings yet. Add your first stock to get started.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="section-header">
        <h2>Your Holdings</h2>
        {isLoadingPrices && <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Refreshing prices...</span>}
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table>
          <thead>
            <tr>
              <th>Stock</th>
              <th>Platform</th>
              <th>Qty</th>
              <th>Avg Price</th>
              <th>CMP</th>
              <th>Invested</th>
              <th>Current</th>
              <th>P&L</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map(h => {
              const currentPrice = prices[h.symbol] || h.avgPrice;
              const invested = h.quantity * h.avgPrice;
              const currentVal = h.quantity * currentPrice;
              const pnl = currentVal - invested;
              const pnlPercent = (invested > 0) ? (pnl / invested) * 100 : 0;
              const isPositive = pnl >= 0;

              return (
                <tr key={h.id}>
                  <td style={{ fontWeight: 500 }}>{h.symbol}</td>
                  <td>{h.platform}</td>
                  <td>{h.quantity}</td>
                  <td>{formatCurrency(h.avgPrice)}</td>
                  <td>{formatCurrency(currentPrice)}</td>
                  <td>{formatCurrency(invested)}</td>
                  <td>{formatCurrency(currentVal)}</td>
                  <td className={isPositive ? 'positive' : 'negative'}>
                    {isPositive ? '+' : ''}{formatCurrency(pnl)}<br/>
                    <small>{isPositive ? '+' : ''}{pnlPercent.toFixed(2)}%</small>
                  </td>
                  <td>
                    <button className="outline" style={{ padding: '4px 8px', fontSize: '12px', borderColor: 'var(--brand-red)', color: 'var(--brand-red)' }} onClick={() => deleteHolding(h.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
