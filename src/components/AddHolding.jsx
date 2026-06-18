import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export const AddHolding = ({ onClose }) => {
  const { addHolding } = usePortfolio();
  const [formData, setFormData] = useState({
    symbol: '',
    quantity: '',
    avgPrice: '',
    platform: 'Zerodha'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.symbol || !formData.quantity || !formData.avgPrice) return;
    
    addHolding({
      symbol: formData.symbol.toUpperCase(),
      quantity: Number(formData.quantity),
      avgPrice: Number(formData.avgPrice),
      platform: formData.platform
    });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Add Holding</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Stock Symbol</label>
            <input 
              type="text" 
              value={formData.symbol} 
              onChange={e => setFormData({...formData, symbol: e.target.value})}
              placeholder="e.g. RELIANCE.NS, AAPL"
              required
            />
          </div>
          <div className="form-group">
            <label>Quantity</label>
            <input 
              type="number" 
              min="0.01" step="0.01"
              value={formData.quantity} 
              onChange={e => setFormData({...formData, quantity: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>Average Buy Price</label>
            <input 
              type="number" 
              min="0.01" step="0.01"
              value={formData.avgPrice} 
              onChange={e => setFormData({...formData, avgPrice: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>Platform</label>
            <select 
              value={formData.platform}
              onChange={e => setFormData({...formData, platform: e.target.value})}
            >
              <option value="Zerodha">Zerodha</option>
              <option value="Groww">Groww</option>
              <option value="Upstox">Upstox</option>
              <option value="Angel One">Angel One</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="form-actions">
            <button type="button" className="outline" onClick={onClose}>Cancel</button>
            <button type="submit">Save Holding</button>
          </div>
        </form>
      </div>
    </div>
  );
};
