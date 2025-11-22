import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, ChevronRight, Plus } from 'lucide-react';
import { useDatabase, Order } from '../context/DatabaseContext';

const Orders: React.FC = () => {
  const { orders } = useDatabase();
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOrders = orders.filter(order => {
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    const matchesSearch = 
        order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
        pending: 'bg-gray-100 text-gray-800',
        paid: 'bg-blue-100 text-blue-800',
        separation: 'bg-yellow-100 text-yellow-800',
        delivery: 'bg-purple-100 text-purple-800',
        delivered: 'bg-green-100 text-green-800',
        cancelled: 'bg-red-100 text-red-800'
    };
    const labels: Record<string, string> = {
        pending: 'Pendente',
        paid: 'Pago',
        separation: 'Em Separação',
        delivery: 'A Caminho',
        delivered: 'Entregue',
        cancelled: 'Cancelado'
    };
    
    return (
        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status] || 'bg-gray-100'}`}>
            {labels[status] || status}
        </span>
    );
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pedidos</h1>
          <p className="text-gray-500">Gerencie e acompanhe todos os pedidos da loja.</p>
        </div>
        <Link to="/orders/new" className="flex items-center justify-center gap-2 rounded-lg bg-primary-500 px-4 py-2 text-white font-bold hover:bg-green-600 transition-colors">
            <Plus className="h-5 w-5" />
            Novo Pedido
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 mb-6 flex flex-col md:flex-row gap-4 justify-between">
        <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input 
                type="text" 
                placeholder="Buscar por cliente ou ID..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg text-sm focus:ring-primary-500 focus:border-primary-500"
            />
        </div>
        <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <select 
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="border border-gray-300 rounded-lg text-sm py-2 pl-2 pr-8 focus:ring-primary-500 focus:border-primary-500"
            >
                <option value="all">Todos os Status</option>
                <option value="pending">Pendente</option>
                <option value="paid">Pago</option>
                <option value="separation">Em Separação</option>
                <option value="delivery">A Caminho</option>
                <option value="delivered">Entregue</option>
                <option value="cancelled">Cancelado</option>
            </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                        <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">ID Pedido</th>
                        <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Cliente</th>
                        <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Data</th>
                        <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Total</th>
                        <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Status</th>
                        <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500 text-right">Detalhes</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {filteredOrders.length > 0 ? filteredOrders.map((order) => (
                        <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-medium text-gray-900">#{order.id}</td>
                            <td className="px-6 py-4">
                                <div className="flex flex-col">
                                    <span className="text-gray-900 font-medium">{order.customerName}</span>
                                    <span className="text-xs text-gray-500">{order.items.length} itens</span>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-500">
                                {new Date(order.date).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}
                            </td>
                            <td className="px-6 py-4 font-semibold text-gray-900">R$ {order.total.toFixed(2)}</td>
                            <td className="px-6 py-4">{getStatusBadge(order.status)}</td>
                            <td className="px-6 py-4 text-right">
                                <Link to={`/orders/${order.id}`} className="inline-flex items-center text-primary-600 hover:text-primary-800 font-medium text-sm">
                                    Ver Pedido <ChevronRight className="h-4 w-4" />
                                </Link>
                            </td>
                        </tr>
                    )) : (
                        <tr>
                            <td colSpan={6} className="px-6 py-10 text-center text-gray-500">
                                Nenhum pedido encontrado com os filtros atuais.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;