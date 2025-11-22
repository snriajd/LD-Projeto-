
import React, { useState, useMemo } from 'react';
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
    PieChart, Pie, Cell
} from 'recharts';
import { useDatabase } from '../context/DatabaseContext';
import { Calendar, TrendingUp, Package, DollarSign, Filter } from 'lucide-react';

const Reports: React.FC = () => {
  const { orders } = useDatabase();
  const [timeRange, setTimeRange] = useState<'today' | 'week' | 'month' | 'year' | 'all'>('all');

  // Filter Orders based on Time Range
  const filteredOrders = useMemo(() => {
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    return orders.filter(order => {
        const orderDate = new Date(order.date);
        
        switch (timeRange) {
            case 'today':
                return orderDate >= startOfDay;
            case 'week':
                const sevenDaysAgo = new Date(now);
                sevenDaysAgo.setDate(now.getDate() - 7);
                return orderDate >= sevenDaysAgo;
            case 'month':
                const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
                return orderDate >= startOfMonth;
            case 'year':
                const startOfYear = new Date(now.getFullYear(), 0, 1);
                return orderDate >= startOfYear;
            case 'all':
            default:
                return true;
        }
    });
  }, [orders, timeRange]);

  // 1. Sales by Date (Group by date)
  const salesByDateMap = filteredOrders.reduce((acc, order) => {
      const date = new Date(order.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
      if (!acc[date]) acc[date] = 0;
      acc[date] += order.total;
      return acc;
  }, {} as Record<string, number>);

  const salesData = Object.keys(salesByDateMap).map(date => ({
      name: date,
      vendas: salesByDateMap[date]
  }));

  // 2. Order Status Distribution
  const statusMap = filteredOrders.reduce((acc, order) => {
      const label = order.status === 'paid' ? 'Pago' : 
                    order.status === 'pending' ? 'Pendente' :
                    order.status === 'separation' ? 'Separação' :
                    order.status === 'delivery' ? 'Entrega' :
                    order.status === 'delivered' ? 'Entregue' : 'Cancelado';
                    
      if (!acc[label]) acc[label] = 0;
      acc[label] += 1;
      return acc;
  }, {} as Record<string, number>);

  const statusData = Object.keys(statusMap).map(status => ({
      name: status,
      value: statusMap[status]
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#ff6b6b'];

  // 3. Top Products
  const productsMap = filteredOrders.flatMap(o => o.items).reduce((acc, item) => {
      if (!acc[item.name]) acc[item.name] = 0;
      acc[item.name] += item.qty;
      return acc;
  }, {} as Record<string, number>);

  const topProducts = Object.keys(productsMap)
      .map(name => ({ name, qty: productsMap[name] }))
      .sort((a, b) => b.qty - a.qty)
      .slice(0, 5);

  const totalRevenue = filteredOrders.reduce((acc, o) => acc + o.total, 0);
  const averageTicket = filteredOrders.length > 0 ? totalRevenue / filteredOrders.length : 0;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Relatórios Gerenciais</h1>
          <p className="text-gray-500">Análise detalhada do desempenho da loja.</p>
        </div>
        
        {/* Filter Select */}
        <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Filter className="h-4 w-4 text-gray-500" />
            </div>
            <select 
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value as any)}
                className="pl-9 pr-8 py-2 bg-white border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full shadow-sm"
            >
                <option value="all">Todo o Período</option>
                <option value="today">Hoje</option>
                <option value="week">Últimos 7 Dias</option>
                <option value="month">Este Mês</option>
                <option value="year">Este Ano</option>
            </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
              <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                  <DollarSign className="h-6 w-6" />
              </div>
              <div>
                  <p className="text-sm text-gray-500 font-medium">Receita no Período</p>
                  <p className="text-2xl font-bold text-gray-900">R$ {totalRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
              </div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                  <Package className="h-6 w-6" />
              </div>
              <div>
                  <p className="text-sm text-gray-500 font-medium">Pedidos no Período</p>
                  <p className="text-2xl font-bold text-gray-900">{filteredOrders.length}</p>
              </div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
              <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
                  <TrendingUp className="h-6 w-6" />
              </div>
              <div>
                  <p className="text-sm text-gray-500 font-medium">Ticket Médio</p>
                  <p className="text-2xl font-bold text-gray-900">R$ {averageTicket.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
              </div>
          </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sales Chart */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Vendas ({timeRange === 'today' ? 'Hoje' : 'Por Data'})</h3>
              <div className="h-80">
                  {salesData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={salesData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" fontSize={12} />
                            <YAxis fontSize={12} tickFormatter={(val) => `R$${val}`} />
                            <RechartsTooltip 
                                formatter={(value: number) => [`R$ ${value.toFixed(2)}`, 'Vendas']}
                                labelStyle={{ color: '#374151' }}
                            />
                            <Legend />
                            <Bar dataKey="vendas" fill="#13ec37" radius={[4, 4, 0, 0]} name="Vendas (R$)" />
                        </BarChart>
                    </ResponsiveContainer>
                  ) : (
                      <div className="h-full flex flex-col items-center justify-center text-gray-400">
                          <Calendar className="h-10 w-10 mb-2 opacity-20" />
                          <p>Sem vendas neste período</p>
                      </div>
                  )}
              </div>
          </div>

          {/* Status Chart */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Status dos Pedidos</h3>
              <div className="h-80">
                 {statusData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={statusData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                outerRadius={80}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {statusData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <RechartsTooltip />
                        </PieChart>
                    </ResponsiveContainer>
                 ) : (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400">
                        <Package className="h-10 w-10 mb-2 opacity-20" />
                        <p>Sem pedidos neste período</p>
                    </div>
                 )}
              </div>
          </div>
      </div>

      {/* Top Products Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-bold text-gray-900">Produtos Mais Vendidos (Top 5)</h3>
          </div>
          <table className="w-full text-left">
              <thead className="bg-gray-50">
                  <tr>
                      <th className="px-6 py-3 text-xs font-semibold uppercase text-gray-500">Produto</th>
                      <th className="px-6 py-3 text-xs font-semibold uppercase text-gray-500 text-right">Quantidade Vendida</th>
                  </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                  {topProducts.length > 0 ? topProducts.map((product, idx) => (
                      <tr key={idx} className="hover:bg-gray-50">
                          <td className="px-6 py-4 text-gray-900 font-medium">{product.name}</td>
                          <td className="px-6 py-4 text-gray-900 text-right font-bold">{product.qty}</td>
                      </tr>
                  )) : (
                      <tr>
                          <td colSpan={2} className="px-6 py-8 text-center text-gray-500">Nenhum produto vendido neste período</td>
                      </tr>
                  )}
              </tbody>
          </table>
      </div>
    </div>
  );
};

export default Reports;
