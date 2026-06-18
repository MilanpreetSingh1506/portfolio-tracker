import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { usePortfolio } from '../context/PortfolioContext';

const COLORS = ['#00D09C', '#5B86E5', '#EB5B3C', '#F5A623', '#9B51E0', '#4A90E2'];

export const AllocationCharts = () => {
  const { holdings, prices } = usePortfolio();

  const { assetData, platformData } = useMemo(() => {
    const assets = {};
    const platforms = {};

    holdings.forEach(h => {
      const currentPrice = prices[h.symbol] || h.avgPrice;
      const value = h.quantity * currentPrice;

      if (assets[h.symbol]) {
        assets[h.symbol] += value;
      } else {
        assets[h.symbol] = value;
      }

      if (platforms[h.platform]) {
        platforms[h.platform] += value;
      } else {
        platforms[h.platform] = value;
      }
    });

    const formatData = (obj) => Object.keys(obj)
      .map(key => ({ name: key, value: obj[key] }))
      .sort((a, b) => b.value - a.value); // Sort descending

    return {
      assetData: formatData(assets),
      platformData: formatData(platforms)
    };
  }, [holdings, prices]);

  if (holdings.length === 0) return null;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
      <div className="card">
        <h3 style={{ fontSize: '16px', marginBottom: '16px' }}>Asset Allocation</h3>
        <div style={{ height: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={assetData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {assetData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value)} />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontSize: '16px', marginBottom: '16px' }}>Platform Allocation</h3>
        <div style={{ height: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={platformData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {platformData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value)} />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
