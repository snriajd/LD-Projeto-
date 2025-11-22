
import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { ArrowUpRight, ArrowDownRight, DollarSign, ShoppingBag, Users, Receipt } from 'lucide-react';
import { useDatabase } from '../context/DatabaseContext';
import { Link } from 'react-router-dom';

// Static data for the chart (simulated for now as we don't have historical data generator)
const chartData = [
  { name: 'Seg', value: 120 },
  { name: 'Ter', value: 240 },
  { name: 'Qua', value: 180 },
  { name: 'Qui', value: 320 },
  { name: 'Sex', value: 280 },
  { name: 'Sab', value: 450 },
  { name: 'Dom', value: 390 },
];

const StatCard: React.FC<{
  title: string;
  value: string;
  trend: string;
  trendUp: boolean;
  icon: React.ReactNode;
  footerLabel: string;
}> = ({ title, value, trend, trendUp, icon, footerLabel }) => (
  <div className="flex flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
    <div className="flex items-center gap-3 mb-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-green-700">
        {icon}
      </div>
      <p className="font-medium text-gray-700">{title}</p>
    </div>
    <p className="text-3xl font-bold text-gray-900">{value}</p>
    <div className="mt-4 flex items-center gap-1 text-sm">
      {trendUp ? (
        <ArrowUpRight className="h-4 w-4 text-green-500" />
      ) : (
        <ArrowDownRight className="h-4 w-4 text-red-500" />
      )}
      <span className={`font-medium ${trendUp ? 'text-green-500' : 'text-red-500'}`}>
        {trend}
      </span>
      <span className="text-gray-500">{footerLabel}</span>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  const { orders, customers } = useDatabase();

  // Calculate real stats
  const totalSales = orders.reduce((acc, order) => acc + order.total, 0);
  const ordersToday = orders.filter(o => new Date(o.date).toDateString() === new Date().toDateString()).length;
  const recentOrders = [...orders].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);
  const recentCustomers = [...customers].reverse().slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Painel de Controle</h1>
          <p className="text-gray-500">Visão geral das métricas e atividades do seu negócio.</p>
        </div>
        <div className="flex gap-2">
          <select className="rounded-lg border-gray-300 text-sm shadow-sm focus:border-primary-500 focus:ring-primary-500">
             <option>Últimos 7 dias</option>
             <option>Este Mês</option>
             <option>Este Ano</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left Column: Chart + Recent Orders */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          {/* Chart Section */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Desempenho de Vendas</h3>
                <p className="text-sm text-gray-500">Receita vs Período anterior</p>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#13ec37" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#13ec37" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#9ca3af', fontSize: 12 }} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#9ca3af', fontSize: 12 }} 
                    tickFormatter={(value) => `R$${value}`}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    itemStyle={{ color: '#15803d', fontWeight: 'bold' }}
                    formatter={(value: number) => [`R$ ${value}`, 'Vendas']}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#13ec37"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorValue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Tables Row */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Recent Orders */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-semibold text-gray-900">Últimos Pedidos</h3>
              <ul className="space-y-4">
                {recentOrders.length > 0 ? recentOrders.map((order) => (
                  <li key={order.id} className="flex items-center justify-between">
                    <Link to={`/orders/${order.id}`} className="flex items-center gap-3 flex-1 hover:bg-gray-50 rounded p-1 transition-colors">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-600`}>
                        <Users className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{order.customerName}</p>
                        <p className="text-xs text-gray-500">#{order.id}</p>
                      </div>
                    </Link>
                    <p className="font-semibold text-gray-900">R$ {order.total.toFixed(2).replace('.', ',')}</p>
                  </li>
                )) : (
                    <li className="text-gray-500 text-sm">Nenhum pedido recente.</li>
                )}
              </ul>
            </div>

             {/* New Customers */}
             <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-semibold text-gray-900">Novos Clientes</h3>
              <ul className="space-y-4">
                {recentCustomers.map((customer, idx) => (
                  <li key={idx} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                        <Users className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{customer.name}</p>
                        <p className="text-xs text-gray-500">Cliente desde {new Date(customer.joinDate).toLocaleDateString('pt-BR')}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right Column: KPIs */}
        <div className="flex flex-col gap-6 lg:col-span-1">
          <StatCard
            title="Vendas Totais"
            value={`R$ ${totalSales.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
            trend="12.5%"
            trendUp={true}
            icon={<DollarSign className="h-6 w-6" />}
            footerLabel="acumulado"
          />
          <StatCard
            title="Pedidos de Hoje"
            value={ordersToday.toString()}
            trend="2.1%"
            trendUp={false}
            icon={<Receipt className="h-6 w-6" />}
            footerLabel="vs. ontem"
          />
          <StatCard
            title="Total Clientes"
            value={customers.length.toString()}
            trend="8.0%"
            trendUp={true}
            icon={<Users className="h-6 w-6" />}
            footerLabel="cadastrados"
          />
          <StatCard
            title="Ticket Médio"
            value={orders.length ? `R$ ${(totalSales / orders.length).toFixed(2).replace('.', ',')}` : 'R$ 0,00'}
            trend="1.5%"
            trendUp={true}
            icon={<ShoppingBag className="h-6 w-6" />}
            footerLabel="geral"
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
