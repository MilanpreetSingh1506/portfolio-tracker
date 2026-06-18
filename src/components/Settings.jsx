import React, { useState, useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export const Settings = ({ onClose }) => {
  const { apiKey, setApiKey, holdings, importHoldings } = usePortfolio();
  const [key, setKey] = useState(apiKey);
  const fileInputRef = useRef(null);

  const handleSave = () => {
    setApiKey(key);
    onClose();
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(holdings, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'portfolio_backup.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        if (Array.isArray(imported)) {
          importHoldings(imported);
          alert('Data imported successfully!');
        } else {
          alert('Invalid file format. Must be an array of holdings.');
        }
      } catch (err) {
        alert('Error parsing JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = null;
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Settings & Data</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <div className="form-group">
          <label>Finnhub API Key</label>
          <input 
            type="text" 
            value={key} 
            onChange={(e) => setKey(e.target.value)} 
            placeholder="Enter your free Finnhub API Key"
          />
          <small style={{display:'block', marginTop:'8px', color:'var(--text-secondary)'}}>
            Get a free key from <a href="https://finnhub.io" target="_blank" rel="noreferrer">finnhub.io</a>
          </small>
        </div>

        <hr style={{ margin: '24px 0', border: 'none', borderTop: '1px solid var(--border-color)' }} />

        <div className="form-group">
          <label>Data Management</label>
          <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
            <button className="outline" onClick={handleExport} style={{ flex: 1 }}>Export Data</button>
            <button className="outline" onClick={() => fileInputRef.current.click()} style={{ flex: 1 }}>Import Data</button>
            <input 
              type="file" 
              accept=".json" 
              ref={fileInputRef} 
              style={{ display: 'none' }} 
              onChange={handleImport} 
            />
          </div>
          <small style={{display:'block', marginTop:'8px', color:'var(--text-secondary)'}}>
            Export your portfolio data to a JSON file to keep it safe, or import it to restore your holdings.
          </small>
        </div>

        <div className="form-actions">
          <button className="outline" onClick={onClose}>Close</button>
          <button onClick={handleSave}>Save Settings</button>
        </div>
      </div>
    </div>
  );
};
