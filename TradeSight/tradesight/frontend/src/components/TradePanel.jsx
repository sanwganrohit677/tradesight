import { useState } from 'react';
import axios from 'axios';

const TradePanel = () => {
  const [type, setType] = useState('market');
  const [side, setSide] = useState('buy');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');

  const placeOrder = async () => {
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/orders`, {
        symbol: 'BTCUSDT',
        type,
        side,
        quantity: parseFloat(quantity),
        price: type === 'limit' ? parseFloat(price) : undefined,
      });
      alert('Order placed');
    } catch (err) {
      alert('Order failed');
    }
  };

  return (
    <div>
      <h3 className="text-lg mb-2">Trade</h3>
      <select value={type} onChange={(e) => setType(e.target.value)} className="w-full p-1 bg-gray-700 text-white mb-2">
        <option value="market">Market</option>
        <option value="limit">Limit</option>
      </select>
      <select value={side} onChange={(e) => setSide(e.target.value)} className="w-full p-1 bg-gray-700 text-white mb-2">
        <option value="buy">Buy</option>
        <option value="sell">Sell</option>
      </select>
      <input
        type="number"
        placeholder="Quantity"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
        className="w-full p-1 bg-gray-700 text-white mb-2"
      />
      {type === 'limit' && (
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full p-1 bg-gray-700 text-white mb-2"
        />
      )}
      <button onClick={placeOrder} className="w-full bg-tradesight-accent p-2 rounded">Place Order</button>
    </div>
  );
};

export default TradePanel;
