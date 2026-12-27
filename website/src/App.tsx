import { useState } from 'react';
import { ThemeProvider } from 'atexcomp';
import type { SearchResult } from 'atexcomp';
import { OrdersPage } from './pages/Orders/OrdersPage';
import { OrderPage } from './pages/OrdersClient/OrderPageClient';
import { NewsPage } from './pages/News/NewsPage';
import { NotesPage } from './pages/Notes/NotesPage';
import { ProfilePage } from './pages/Profile/ProfilePage';
import { initialSearchResults } from './pages/Notes/mock';
import { orders as initialOrders } from './pages/Orders/mock';
import type { Order } from './pages/Orders/types';
import { DashboardPage } from './pages/Dashboard/DashboardPage';

export type AppSearchItem = Omit<SearchResult, 'text'> & { text: string };

export function App() {
  const [page, setPage] = useState<'orders' | 'order' | 'news' | 'notes' | 'dashboard'| 'profile'>('orders');
  const [searchItems, setSearchItems] = useState<AppSearchItem[]>(initialSearchResults);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [openOrderId, setOpenOrderId] = useState<string | null>(null);

  const handleNavigate = (id: string) => {
    if (id === 'news' || id === 'notes' || id === 'orders' || id === 'profile'|| id === 'dashboard') {
      setPage(id);
    }
  };

  const handleOpenOrder = (id: string) => {
    setOpenOrderId(id);
    setPage('order');
  };

  const handleAddSearchItem = (item: AppSearchItem) => {
    setSearchItems((prev) => [item, ...prev]);
  };

  return (
    <ThemeProvider>
      {page === 'orders' && (
        <OrdersPage
          onNavigate={handleNavigate}
          searchItems={searchItems}
          orders={orders}
          onOrdersChange={setOrders}
          onOpenOrder={handleOpenOrder}
        />
      )}
      {page === 'order' && openOrderId && (
        <OrderPage
          orderId={openOrderId}
          orders={orders}
          onOrdersChange={setOrders}
          onNavigate={handleNavigate}
          searchItems={searchItems}
        />
      )}
      {page === 'news' && (
        <NewsPage onNavigate={handleNavigate} searchItems={searchItems} />
      )}
      {page === 'notes' && (
        <NotesPage
          onNavigate={handleNavigate}
          searchItems={searchItems}
          onAddSearchItem={handleAddSearchItem}
        />
      )}
      {page === 'profile' && <ProfilePage onNavigate={handleNavigate} />}
      {page === 'dashboard' && (
        <DashboardPage
          orders={orders}
          onNavigate={handleNavigate}
          onOpenOrder={handleOpenOrder}
          searchItems={searchItems}
        />
      )}
    </ThemeProvider>
  );
}

export default App;


