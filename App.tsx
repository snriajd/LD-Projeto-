
import React from 'react';
import { HashRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Banners from './pages/Banners';
import Categories from './pages/Categories';
import OrderDetails from './pages/OrderDetails';
import Customers from './pages/Customers';
import Orders from './pages/Orders';
import NewOrder from './pages/NewOrder';
import Reports from './pages/Reports';
import Meetings from './pages/Meetings';
import Settings from './pages/Settings';
import { Bell, Search } from 'lucide-react';
import { DatabaseProvider } from './context/DatabaseContext';
import { CartProvider } from './context/CartContext';
import StoreLayout from './components/StoreLayout';
import StoreHome from './pages/store/StoreHome';
import StoreProductDetails from './pages/store/StoreProductDetails';
import StoreCheckout from './pages/store/StoreCheckout';
import StoreCollection from './pages/store/StoreCollection';

// Admin Header Component
const AdminHeader: React.FC = () => {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6 shadow-sm">
      <div className="flex flex-1 items-center max-w-md">
        <div className="relative w-full text-gray-500 focus-within:text-gray-900">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-5 w-5" />
          </div>
          <input
            className="block w-full rounded-lg border-none bg-gray-100 py-2 pl-10 pr-3 text-sm placeholder-gray-500 focus:bg-white focus:ring-2 focus:ring-primary-500 transition-colors"
            type="text"
            placeholder="Buscar pedidos, clientes, produtos..."
          />
        </div>
      </div>
      <div className="flex items-center gap-4 pl-6">
        <button className="relative rounded-full p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors">
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 border border-white"></span>
          <Bell className="h-6 w-6" />
        </button>
        <div className="h-8 w-px bg-gray-200"></div>
        <button className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="flex flex-col text-right hidden sm:block">
            <span className="text-sm font-semibold text-gray-900">Admin User</span>
            <span className="text-xs text-gray-500">Gerente</span>
          </div>
          <div className="h-10 w-10 overflow-hidden rounded-full bg-gray-200 border border-gray-200">
             <img src="https://i.pravatar.cc/150?img=32" alt="User" className="h-full w-full object-cover"/>
          </div>
        </button>
      </div>
    </header>
  );
};

// Layout for Admin Panel
const AdminLayout: React.FC = () => {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#f6f8f6]">
      <Sidebar />
      <div className="flex flex-1 flex-col min-w-0">
        <AdminHeader />
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <DatabaseProvider>
      <CartProvider>
        <HashRouter>
          <Routes>
            {/* Admin Routes */}
            <Route path="/" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="banners" element={<Banners />} />
              <Route path="categories" element={<Categories />} />
              <Route path="customers" element={<Customers />} />
              <Route path="orders" element={<Orders />} />
              <Route path="orders/new" element={<NewOrder />} />
              <Route path="orders/:id" element={<OrderDetails />} />
              <Route path="reports" element={<Reports />} />
              <Route path="meetings" element={<Meetings />} />
              <Route path="settings" element={<Settings />} />
            </Route>

            {/* Storefront Routes */}
            <Route path="/store" element={<StoreLayout />}>
              <Route index element={<StoreHome />} />
              <Route path="product/:id" element={<StoreProductDetails />} />
              <Route path="collection/:type" element={<StoreCollection />} />
              <Route path="checkout" element={<StoreCheckout />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </HashRouter>
      </CartProvider>
    </DatabaseProvider>
  );
};

export default App;
