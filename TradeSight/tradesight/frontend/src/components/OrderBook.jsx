import { useState, useEffect } from 'react';

const OrderBook = () => {
  const [bids, setBids] = useState([]);
  const [asks, setAsks] = useState([]);

  useEffect(() => {
    // Mock data for now
    setBids([
      [57320, 0.4],
      [57310, 0.2],
    ]);
    setAsks([
      [57330, 0.5],
      [57340, 0.3],
    ]);
  }, []);

  return (
    <div className="mb-4">
      <h3 className="text-lg mb-2">Order Book</h3>
      <div className="flex">
        <div className="w-1/2">
          <h4 className="text-green-500">Bids</h4>
          {bids.map(([price, size], i) => (
            <div key={i} className="flex justify-between">
              <span>{price}</span>
              <span>{size}</span>
            </div>
          ))}
        </div>
        <div className="w-1/2">
          <h4 className="text-red-500">Asks</h4>
          {asks.map(([price, size], i) => (
            <div key={i} className="flex justify-between">
              <span>{price}</span>
              <span>{size}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrderBook;
