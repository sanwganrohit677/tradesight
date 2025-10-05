# API Documentation

## REST Endpoints

### Auth
- POST /auth/signup: {email, password, name} -> {token, user}
- POST /auth/login: {email, password} -> {token, user}
- POST /auth/demo: -> {token, user}

### Watchlist
- GET /watchlist: -> [symbols]
- POST /watchlist: {symbol} -> updated list
- DELETE /watchlist/:symbol: -> updated list

### Orders
- POST /orders: {symbol, type, side, quantity, price?} -> {id}
- DELETE /orders/:id: -> success
- GET /orders: -> [orders]

### Layouts
- POST /layouts: {data} -> success
- GET /layouts: -> {data}

## WebSocket Messages

### Trade
{
  type: "trade",
  symbol: "BTCUSDT",
  price: 57321.25,
  size: 0.05,
  side: "buy",
  timestamp: 1728328410000
}

### Kline
{
  type: "kline",
  symbol: "BTCUSDT",
  tf: "1m",
  k: { t: 1728328380000, o: 57300, h: 57350, l: 57280, c: 57321, v: 4.21, is_closed: true }
}

### Depth
{
  type: "depth",
  symbol: "BTCUSDT",
  bids: [[57320, 0.4], [57310, 0.2]],
  asks: [[57330, 0.5], [57340, 0.3]],
  timestamp: 1728328410000
}

## Switching to Real Data

Replace mock generators with real API calls. Update schemas if needed.
