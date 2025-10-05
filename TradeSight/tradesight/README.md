# TradeSight

A professional TradingView-style real-time trading charting platform for educational and demo use.

## Features

- Interactive candlestick chart with multiple timeframes
- Indicators: SMA, EMA, RSI, MACD, Bollinger Bands
- Drawing tools: trendline, horizontal/vertical, Fibonacci
- Live mock WebSocket data for trades, candles, orderbook
- Demo trading with market/limit orders
- User authentication (JWT)
- Watchlist and chart layouts persistence
- Dark theme, responsive design
- Keyboard shortcuts and chart export

## Local Development

1. Clone the repo
2. Run `docker-compose up` to start both frontend and backend
3. Open http://localhost:3000

## Setup without Docker

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Switching to Real Market Data

1. Replace mock data generators in `backend/ws/mockData.js` with API calls to a real provider (e.g., Binance API)
2. Update WebSocket messages to match real data schemas
3. Set environment variables for API keys (ensure not committed to repo)

## Deploy

Use Docker for production. Frontend deploys to static host, backend to containerized service.

## Contributing

Fork, create feature branch, submit PR.

## License

MIT

## Disclaimer

Educational use only. Not financial advice. No real trading.
