const { setInterval } = require('timers');

function startMockData(wss) {
  // This function will broadcast mock trade, kline, and depth messages to all connected clients every second.

  function broadcast(data) {
    const message = JSON.stringify(data);
    wss.clients.forEach(client => {
      if (client.readyState === 1) {
        client.send(message);
      }
    });
  }

  // Simple mock data generators
  function generateTrade() {
    return {
      type: "trade",
      symbol: "BTCUSDT",
      price: 57321.25 + (Math.random() - 0.5) * 100,
      size: +(Math.random() * 0.1).toFixed(4),
      side: Math.random() > 0.5 ? "buy" : "sell",
      timestamp: Date.now()
    };
  }

  function generateKline() {
    const base = 57300;
    const open = base + (Math.random() - 0.5) * 100;
    const close = open + (Math.random() - 0.5) * 50;
    const high = Math.max(open, close) + Math.random() * 20;
    const low = Math.min(open, close) - Math.random() * 20;
    return {
      type: "kline",
      symbol: "BTCUSDT",
      tf: "1m",
      k: {
        t: Date.now(),
        o: +open.toFixed(2),
        h: +high.toFixed(2),
        l: +low.toFixed(2),
        c: +close.toFixed(2),
        v: +(Math.random() * 10).toFixed(2),
        is_closed: true
      }
    };
  }

  function generateDepth() {
    const mid = 57320;
    const bids = [];
    const asks = [];
    for (let i = 0; i < 10; i++) {
      bids.push([mid - i * 10, +(Math.random() * 5).toFixed(2)]);
      asks.push([mid + i * 10, +(Math.random() * 5).toFixed(2)]);
    }
    return {
      type: "depth",
      symbol: "BTCUSDT",
      bids,
      asks,
      timestamp: Date.now()
    };
  }

  setInterval(() => {
    broadcast(generateTrade());
    broadcast(generateKline());
    broadcast(generateDepth());
  }, 1000);
}

module.exports = { startMockData };
