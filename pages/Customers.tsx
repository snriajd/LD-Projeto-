import React from 'react';
import { Search, Mail, Phone, Calendar } from 'lucide-react';
import { useDatabase } from '../context/DatabaseContext';

const Customers: React.FC = () => {
  const { customers } = useDatabase();

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Clientes</h1>
          <p className="text-gray-500">Base de clientes cadastrados no sistema.</p>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 mb-6">
        <div className="relative max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input 
                type="text" 
                placeholder="Buscar cliente por nome ou email..." 
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg text-sm focus:ring-primary-500 focus:border-primary-500"
            />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {customers.map((customer) => (
              <div key={customer.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary-100 text-primary-700 font-bold text-lg">
                          {customer.name.charAt(0)}
                      </div>
                      <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800">
                        {customer.totalOrders} pedidos
                      </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{customer.name}</h3>
                  <div className="space-y-2 text-sm text-gray-600 mt-4">
                      <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4 text-gray-400" />
                          {customer.email}
                      </div>
                      <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-gray-400" />
                          {customer.phone}
                      </div>
                      <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          Desde {new Date(customer.joinDate).toLocaleDateString('pt-BR')}
                      </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end">
                      <button className="text-sm font-medium text-primary-600 hover:text-primary-800">Ver Histórico</button>
                  </div>
              </div>
          ))}
      </div>
    </div>
  );
};

export default Customers;