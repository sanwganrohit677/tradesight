# Test Plan

## Unit Tests
- Indicator calculations (SMA, EMA, RSI)
- Auth token validation
- Mock data generation accuracy

## Integration Tests
- API endpoints return correct data
- WS messages update frontend

## E2E Tests
- User signup, login, place order
- Chart loads and updates

## Run Tests
- Backend: npm test
- Frontend: npm test
- E2E: npx cypress run
