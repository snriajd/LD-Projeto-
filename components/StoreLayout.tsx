
import React from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { Home, Grid, Search, ShoppingBag, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

const StoreLayout: React.FC = () => {
  const { itemsCount, notification } = useCart();

  const navClass = ({ isActive }: { isActive: boolean }) => 
    `flex flex-col items-center justify-center w-full h-full ${isActive ? 'text-green-600' : 'text-gray-400'}`;

  return (
    <div className="min-h-screen bg-[#f6f8f6] pb-20 font-sans relative">
      
      {/* Global Toast Notification */}
      <div className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 transform ${notification ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0 pointer-events-none'}`}>
        <div className="bg-gray-900/90 backdrop-blur-sm text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-3 min-w-[300px] justify-center">
            <CheckCircle className="h-5 w-5 text-green-400" />
            <span className="text-sm font-bold">{notification}</span>
        </div>
      </div>

      <Outlet />
      
      {/* Floating Cart Button (if items exist) */}
      {itemsCount > 0 && (
        <div className="fixed bottom-20 right-4 z-30 animate-in slide-in-from-bottom-4 duration-300">
          <Link to="/store/checkout" className="flex items-center justify-center h-14 w-14 rounded-full bg-green-600 text-white shadow-lg hover:bg-green-700 transition-colors relative">
            <ShoppingBag className="h-6 w-6" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white">
              {itemsCount}
            </span>
          </Link>
        </div>
      )}

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-20 bg-white border-t border-gray-200 shadow-lg h-16">
        <div className="flex justify-around items-center h-full">
          <NavLink to="/store" end className={navClass}>
            <Home className="h-6 w-6" />
            <span className="text-[10px] font-bold mt-1">Início</span>
          </NavLink>
          <div className="flex flex-col items-center justify-center w-full h-full text-gray-400 opacity-50 cursor-not-allowed">
            <Grid className="h-6 w-6" />
            <span className="text-[10px] font-medium mt-1">Categorias</span>
          </div>
          <div className="flex flex-col items-center justify-center w-full h-full text-gray-400 opacity-50 cursor-not-allowed">
            <Search className="h-6 w-6" />
            <span className="text-[10px] font-medium mt-1">Busca</span>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default StoreLayout;
