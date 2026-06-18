import React, { createContext, useContext, useState, useEffect } from 'react';

const PortfolioContext = createContext();

export const usePortfolio = () => useContext(PortfolioContext);

export const PortfolioProvider = ({ children }) => {
  const [holdings, setHoldings] = useState(() => {
    const saved = localStorage.getItem('portfolio_holdings');
    if (saved && JSON.parse(saved).length > 0) return JSON.parse(saved);
    
    // Default test data for checking API connection and UI
    return [
      { id: '1', symbol: 'AAPL', quantity: 10, avgPrice: 150.00, platform: 'Zerodha' },
      { id: '2', symbol: 'TSLA', quantity: 5, avgPrice: 200.00, platform: 'Groww' },
      { id: '3', symbol: 'MSFT', quantity: 15, avgPrice: 350.00, platform: 'Upstox' }
    ];
  });

  const [apiKey, setApiKeyValue] = useState(() => {
    return localStorage.getItem('finnhub_api_key') || '';
  });

  const [prices, setPrices] = useState({});
  const [isLoadingPrices, setIsLoadingPrices] = useState(false);

  useEffect(() => {
    localStorage.setItem('portfolio_holdings', JSON.stringify(holdings));
  }, [holdings]);

  const setApiKey = (key) => {
    setApiKeyValue(key);
    localStorage.setItem('finnhub_api_key', key);
  };

  const addHolding = (holding) => {
    setHoldings([...holdings, { ...holding, id: Date.now().toString() }]);
  };

  const deleteHolding = (id) => {
    setHoldings(holdings.filter(h => h.id !== id));
  };

  const importHoldings = (newHoldings) => {
    if (Array.isArray(newHoldings)) {
      setHoldings(newHoldings);
    }
  };

  const fetchPrices = async () => {
    if (!apiKey) return;
    
    setIsLoadingPrices(true);
    const symbols = [...new Set(holdings.map(h => h.symbol.toUpperCase()))];
    const newPrices = { ...prices };

    try {
      for (const symbol of symbols) {
        // Finnhub API rate limit is 30/sec for free tier, so this is safe for small portfolios
        const res = await fetch(`https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${apiKey}`);
        if (res.ok) {
          const data = await res.json();
          if (data && data.c) {
            newPrices[symbol] = data.c; // 'c' is current price in Finnhub
          }
        }
      }
      setPrices(newPrices);
    } catch (error) {
      console.error("Error fetching prices:", error);
    } finally {
      setIsLoadingPrices(false);
    }
  };

  useEffect(() => {
    if (holdings.length > 0 && apiKey) {
      fetchPrices();
    }
  }, [holdings.length, apiKey]);

  return (
    <PortfolioContext.Provider value={{
      holdings,
      addHolding,
      deleteHolding,
      apiKey,
      setApiKey,
      prices,
      isLoadingPrices,
      fetchPrices,
      importHoldings
    }}>
      {children}
    </PortfolioContext.Provider>
  );
};
