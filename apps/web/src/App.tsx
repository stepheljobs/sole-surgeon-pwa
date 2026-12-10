import { OrderPage } from './pages/OrderPage';
import { AppProvider } from './providers/AppProvider';

export function App() {
  return (
    <AppProvider>
      <OrderPage />
    </AppProvider>
  );
}
