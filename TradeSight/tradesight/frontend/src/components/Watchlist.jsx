import { useState, useEffect } from 'react';
import axios from 'axios';

const Watchlist = () => {
  const [symbols, setSymbols] = useState([]);
  const [newSymbol, setNewSymbol] = useState('');

  useEffect(() => {
    fetchWatchlist();
  }, []);

  const fetchWatchlist = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/watchlist`);
      setSymbols(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addSymbol = async () => {
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/watchlist`, { symbol: newSymbol });
      setNewSymbol('');
      fetchWatchlist();
    } catch (err) {
      console.error(err);
    }
  };

  const removeSymbol = async (symbol) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/watchlist/${symbol}`);
      fetchWatchlist();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h3 className="text-lg mb-2">Watchlist</h3>
      <div className="mb-2">
        <input
          type="text"
          value={newSymbol}
          onChange={(e) => setNewSymbol(e.target.value)}
          placeholder="Add symbol"
          className="w-full p-1 bg-gray-700 text-white"
        />
        <button onClick={addSymbol} className="w-full bg-tradesight-accent p-1 mt-1">Add</button>
      </div>
      <ul>
        {symbols.map((symbol) => (
          <li key={symbol} className="flex justify-between items-center mb-1">
            {symbol}
            <button onClick={() => removeSymbol(symbol)} className="text-red-500">X</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Watchlist;
