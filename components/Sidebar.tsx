
import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { LayoutDashboard, Images, Package, ShoppingCart, Users, PieChart, PlusCircle, Settings, Calendar, Store } from 'lucide-react';

const Sidebar: React.FC = () => {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-primary-100 text-green-700'
        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
    }`;

  return (
    <aside className="hidden w-64 flex-col border-r border-gray-200 bg-white md:flex">
      {/* Logo Area */}
      <div className="flex items-center gap-3 px-6 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-green-600 text-white shadow-md">
            <span className="font-bold text-lg">L</span>
        </div>
        <div className="flex flex-col">
          <h1 className="text-base font-bold leading-tight text-gray-900">Luzia Delivery</h1>
          <p className="text-xs text-gray-500">Painel Admin</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        <NavLink to="/" end className={navLinkClass}>
          <LayoutDashboard className="h-5 w-5" />
          Dashboard
        </NavLink>
        
        <div className="pt-4 pb-1 pl-3 text-xs font-semibold uppercase text-gray-400 tracking-wider">
          Gerenciamento
        </div>

        <NavLink to="/categories" className={navLinkClass}>
          <Package className="h-5 w-5" />
          Categorias & Produtos
        </NavLink>

        <NavLink to="/banners" className={navLinkClass}>
          <Images className="h-5 w-5" />
          Banners
        </NavLink>

        <NavLink to="/orders" className={navLinkClass}>
          <ShoppingCart className="h-5 w-5" />
          Pedidos
        </NavLink>

        <NavLink to="/customers" className={navLinkClass}> 
          <Users className="h-5 w-5" />
          Clientes
        </NavLink>

        <NavLink to="/meetings" className={navLinkClass}>
            <Calendar className="h-5 w-5" />
            Reuniões
        </NavLink>

        <div className="pt-4 pb-1 pl-3 text-xs font-semibold uppercase text-gray-400 tracking-wider">
          Sistema
        </div>

        <NavLink to="/reports" className={({ isActive }) => navLinkClass({ isActive: false })}>
          <PieChart className="h-5 w-5" />
          Relatórios
        </NavLink>

        {/* Link to Store */}
        <Link to="/store" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-blue-600 hover:bg-blue-50 hover:text-blue-800 transition-all duration-200">
           <Store className="h-5 w-5" />
           Ver Loja Online
        </Link>
        
        <NavLink to="/settings" className={({ isActive }) => navLinkClass({ isActive: false })}>
          <Settings className="h-5 w-5" />
          Configurações
        </NavLink>
      </nav>

      {/* Footer / Logout */}
      <div className="border-t border-gray-200 p-4">
        <Link to="/orders/new" className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-500 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-green-600 transition-colors">
          <PlusCircle className="h-5 w-5" />
          Novo Pedido
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
