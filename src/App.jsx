import React, { useState } from 'react';
import { PortfolioProvider } from './context/PortfolioContext';
import { DashboardSummary } from './components/DashboardSummary';
import { AllocationCharts } from './components/AllocationCharts';
import { HoldingsList } from './components/HoldingsList';
import { AddHolding } from './components/AddHolding';
import { Settings } from './components/Settings';
import './App.css';

function AppContent() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  return (
    <div className="app-container">
      <header className="header">
        <h1>Portfolio</h1>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="outline" onClick={() => setShowSettingsModal(true)}>Settings</button>
          <button onClick={() => setShowAddModal(true)}>+ Add Investment</button>
        </div>
      </header>
      
      <main className="main-content">
        <DashboardSummary />
        <HoldingsList />
        <AllocationCharts />
      </main>

      {showAddModal && <AddHolding onClose={() => setShowAddModal(false)} />}
      {showSettingsModal && <Settings onClose={() => setShowSettingsModal(false)} />}
    </div>
  );
}

function App() {
  return (
    <PortfolioProvider>
      <AppContent />
    </PortfolioProvider>
  );
}

export default App;
