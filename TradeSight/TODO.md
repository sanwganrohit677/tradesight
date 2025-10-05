# TradeSight Implementation TODO

## Phase 1: Project Setup
- [x] Create folder structure: tradesight/{frontend/src/{components,pages,hooks,context,assets,utils},backend/{routes,controllers,models,ws,config},database}
- [x] Initialize package.json for frontend and backend
- [x] Create docker-compose.yml

## Phase 2: Backend Implementation
- [x] Set up Express server (backend/app.js)
- [x] Implement auth routes (JWT, signup/login)
- [x] Create models for users, watchlists, orders, portfolios, layouts
- [x] Set up SQLite database
- [x] Implement WebSocket server for mock data (trade, kline, depth)
- [x] Add mock data generators
- [x] Create controllers for watchlist, orders, layouts

## Phase 3: Frontend Implementation
- [x] Set up Vite + React app
- [x] Install TailwindCSS
- [x] Create main layout (header, sidebar, chart area)
- [x] Implement chart component with lightweight-charts
- [ ] Add indicators (SMA, EMA, RSI, MACD, Bollinger)
- [ ] Implement drawing tools
- [ ] Create symbol search and watchlist components
- [ ] Build orderbook and trade feed panels
- [ ] Implement demo trading panel with order matching
- [x] Add auth pages (login/register)
- [ ] Implement theme toggle and responsive design
- [ ] Add keyboard shortcuts and export functionality

## Phase 4: Integration and Testing
- [ ] Connect frontend to backend via REST and WS
- [ ] Add unit tests with Jest
- [ ] Add E2E tests with Cypress
- [ ] Test full docker-compose run

## Phase 5: Documentation
- [ ] Create README.md
- [ ] Create DESIGN.md
- [ ] Create API_DOCS.md
- [ ] Create TEST_PLAN.md
- [ ] Create DISCLAIMER.md

## Phase 6: Final Polish
- [ ] Ensure responsive and dark theme
- [ ] Add comments for real data integration
- [ ] Verify all acceptance criteria
