import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, Printer, CheckCircle, User, Mail, Phone, MapPin, ExternalLink, Truck, Package, CreditCard } from 'lucide-react';
import { useDatabase, OrderStatus } from '../context/DatabaseContext';

const OrderDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { orders, updateOrderStatus } = useDatabase();
  
  const order = orders.find(o => o.id === id);

  if (!order) {
      return (
          <div className="flex flex-col items-center justify-center h-full">
              <h2 className="text-xl font-bold text-gray-700">Pedido não encontrado</h2>
              <Link to="/orders" className="text-primary-600 hover:underline mt-2">Voltar para Pedidos</Link>
          </div>
      );
  }

  const getStatusColor = (status: string) => {
      switch(status) {
          case 'separation': return 'bg-yellow-100 text-yellow-800';
          case 'paid': return 'bg-blue-100 text-blue-800';
          case 'delivery': return 'bg-purple-100 text-purple-800';
          case 'pending': return 'bg-gray-100 text-gray-800';
          case 'delivered': return 'bg-green-100 text-green-800';
          case 'cancelled': return 'bg-red-100 text-red-800';
          default: return 'bg-gray-100 text-gray-800';
      }
  };

  const translateStatus = (status: string) => {
    switch(status) {
        case 'separation': return 'Em Separação';
        case 'paid': return 'Pago';
        case 'delivery': return 'A Caminho';
        case 'pending': return 'Pendente';
        case 'delivered': return 'Entregue';
        case 'cancelled': return 'Cancelado';
        default: return status;
    }
  };

  // Define possible next actions based on current status
  const renderStatusActions = () => {
      if (order.status === 'delivered' || order.status === 'cancelled') return null;

      const actions = [];

      if (order.status === 'pending') {
          actions.push(
              <button key="paid" onClick={() => updateOrderStatus(order.id, 'paid')} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm font-bold">
                  <CreditCard className="h-4 w-4" /> Marcar como Pago
              </button>
          );
      }
      if (order.status === 'paid' || order.status === 'pending') {
          actions.push(
              <button key="sep" onClick={() => updateOrderStatus(order.id, 'separation')} className="flex items-center gap-2 bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 text-sm font-bold">
                  <Package className="h-4 w-4" /> Iniciar Separação
              </button>
          );
      }
      if (order.status === 'separation') {
          actions.push(
              <button key="del" onClick={() => updateOrderStatus(order.id, 'delivery')} className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 text-sm font-bold">
                  <Truck className="h-4 w-4" /> Enviar Entrega
              </button>
          );
      }
      if (order.status === 'delivery') {
          actions.push(
              <button key="done" onClick={() => updateOrderStatus(order.id, 'delivered')} className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 text-sm font-bold">
                  <CheckCircle className="h-4 w-4" /> Confirmar Entrega
              </button>
          );
      }

      return (
          <div className="flex flex-wrap gap-2">
              {actions}
              <button onClick={() => updateOrderStatus(order.id, 'cancelled')} className="text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg text-sm font-medium">
                  Cancelar Pedido
              </button>
          </div>
      );
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Detalhes do Pedido #{order.id}</h1>
          <p className="text-gray-500">Visualize e gerencie as informações do pedido.</p>
        </div>
        <Link to="/orders" className="flex items-center gap-2 rounded-lg bg-gray-200 px-4 py-2 text-gray-800 font-bold hover:bg-gray-300 transition-colors text-sm">
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </Link>
      </div>

      {/* Action Bar */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6 border-y border-gray-200 py-4 bg-white px-4 -mx-4 sm:mx-0 sm:rounded-lg sm:px-6 shadow-sm">
        <div className="flex gap-3 flex-wrap items-center">
           <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${getStatusColor(order.status)}`}>
             Status: {translateStatus(order.status)}
           </span>
           <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-800 border border-blue-100">
             Pagamento: {order.paymentMethod}
           </span>
           <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600">
             Data: {new Date(order.date).toLocaleString('pt-BR')}
           </span>
        </div>
        <div className="flex gap-3 items-center">
            <button className="flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 text-gray-700 font-bold hover:bg-gray-200 text-sm">
                <Printer className="h-4 w-4" />
                Imprimir
            </button>
        </div>
      </div>

      {/* Status Actions Zone */}
      {order.status !== 'delivered' && order.status !== 'cancelled' && (
          <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-gray-600 font-medium">Ações Disponíveis:</p>
              {renderStatusActions()}
          </div>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Items & History */}
        <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Items */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="border-b border-gray-200 px-6 py-4">
                    <h2 className="text-lg font-bold text-gray-900">Itens do Pedido ({order.items.length})</h2>
                </div>
                <div className="divide-y divide-gray-200">
                    {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center p-4 sm:p-6 gap-4">
                            <img src={item.image} alt={item.name} className="h-16 w-16 rounded-lg object-cover bg-gray-100" />
                            <div className="flex-1">
                                <p className="font-semibold text-gray-900">{item.name}</p>
                                <p className="text-sm text-gray-500">{item.qty} un x R$ {item.price.toFixed(2)}</p>
                            </div>
                            <p className="font-semibold text-gray-900">R$ {(item.qty * item.price).toFixed(2)}</p>
                        </div>
                    ))}
                </div>
                <div className="bg-gray-50 p-6 text-right space-y-2 border-t border-gray-200">
                    <p className="text-sm text-gray-600">Subtotal: <span className="font-medium text-gray-900">R$ {order.subtotal.toFixed(2)}</span></p>
                    <p className="text-sm text-gray-600">Taxa de Entrega: <span className="font-medium text-gray-900">R$ {order.deliveryFee.toFixed(2)}</span></p>
                    <p className="text-xl font-bold text-gray-900 mt-2">Valor Total: <span className="text-green-600">R$ {order.total.toFixed(2)}</span></p>
                </div>
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                <div className="border-b border-gray-200 px-6 py-4">
                    <h2 className="text-lg font-bold text-gray-900">Histórico do Pedido</h2>
                </div>
                <div className="p-6">
                    <ol className="relative border-l-2 border-gray-200 ml-3 space-y-8">
                        {order.history.map((hist, idx) => (
                            <li key={idx} className="ml-6">
                                <span className={`absolute -left-[9px] mt-1.5 h-4 w-4 rounded-full border-2 border-white ${getStatusColor(hist.status)}`}></span>
                                <h3 className="flex items-center mb-1 text-sm font-bold text-gray-900 capitalize">{translateStatus(hist.status)}</h3>
                                <time className="block mb-2 text-xs font-normal leading-none text-gray-500">{new Date(hist.date).toLocaleString('pt-BR')}</time>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </div>

        {/* Right Column: Info */}
        <div className="lg:col-span-1 flex flex-col gap-6">
            {/* Customer */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                <div className="border-b border-gray-200 px-6 py-4">
                    <h3 className="text-lg font-bold text-gray-900">Dados do Cliente</h3>
                </div>
                <div className="p-6 space-y-4">
                    <div className="flex items-center gap-3">
                        <User className="h-5 w-5 text-gray-400" />
                        <span className="text-gray-700 font-medium">{order.customerName}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Mail className="h-5 w-5 text-gray-400" />
                        <span className="text-gray-700 break-all">{order.customerEmail}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Phone className="h-5 w-5 text-gray-400" />
                        <span className="text-gray-700">{order.customerPhone}</span>
                    </div>
                </div>
            </div>

            {/* Address */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                <div className="border-b border-gray-200 px-6 py-4">
                    <h3 className="text-lg font-bold text-gray-900">Endereço de Entrega</h3>
                </div>
                <div className="p-6 space-y-2">
                    <div className="flex items-start gap-3 mb-2">
                        <MapPin className="h-5 w-5 text-gray-400 mt-0.5 shrink-0" />
                        <div className="text-gray-700 text-sm">
                            <p>{order.address.street}</p>
                            <p>{order.address.district}, {order.address.city}</p>
                            <p>CEP: {order.address.zip}</p>
                        </div>
                    </div>
                    <a href="#" className="inline-flex items-center gap-1 text-sm font-bold text-primary-600 hover:text-primary-700 hover:underline pl-8">
                        Ver no mapa <ExternalLink className="h-3 w-3" />
                    </a>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default OrderDetails;