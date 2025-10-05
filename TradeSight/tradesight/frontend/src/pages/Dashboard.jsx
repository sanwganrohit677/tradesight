import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Chart from '../components/Chart';
import Watchlist from '../components/Watchlist';
import OrderBook from '../components/OrderBook';
import TradePanel from '../components/TradePanel';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div className="flex flex-col h-screen">
      <header className="bg-tradesight-surface p-4 flex justify-between items-center">
        <h1 className="text-2xl">TradeSight</h1>
        <button onClick={logout} className="bg-red-600 p-2 rounded">Logout</button>
      </header>
      <div className="flex flex-1">
        <div className="w-1/4 bg-tradesight-surface p-4">
          <Watchlist />
        </div>
        <div className="w-1/2 p-4">
          <Chart />
        </div>
        <div className="w-1/4 bg-tradesight-surface p-4 flex flex-col">
          <OrderBook />
          <TradePanel />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
