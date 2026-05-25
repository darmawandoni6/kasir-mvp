import DataSummary from './components/data-summary';
import QuickAction from './components/quick-action';
import StockAlert from './components/stock-alert';

const Dashboard = () => {
  return (
    <div className="h-full flex-1 space-y-6">
      <DataSummary />
      <QuickAction />
      <StockAlert />
    </div>
  );
};

export default Dashboard;
