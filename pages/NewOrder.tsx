
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Minus, ShoppingCart, User, CreditCard } from 'lucide-react';
import { useDatabase, Product } from '../context/DatabaseContext';

const NewOrder: React.FC = () => {
  const navigate = useNavigate();
  const { products, customers, addOrder } = useDatabase();
  
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<{product: Product, qty: number}[]>([]);
  const [paymentMethod, setPaymentMethod] = useState('Dinheiro');
  const [address, setAddress] = useState({ street: '', number: '', district: '', city: '', zip: '' });

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = (product: Product) => {
    setCart(prev => {
        const existing = prev.find(item => item.product.id === product.id);
        if (existing) {
            return prev.map(item => item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item);
        }
        return [...prev, { product, qty: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
      setCart(prev => {
        const existing = prev.find(item => item.product.id === productId);
        if (existing && existing.qty > 1) {
            return prev.map(item => item.product.id === productId ? { ...item, qty: item.qty - 1 } : item);
        }
        return prev.filter(item => item.product.id !== productId);
      });
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.product.price * item.qty), 0);
  const deliveryFee = 5.00; // Fixed for demo
  const finalTotal = cartTotal + deliveryFee;

  const handleFinishOrder = () => {
      if (!selectedCustomer) return alert('Selecione um cliente');
      if (cart.length === 0) return alert('Adicione produtos ao carrinho');

      const customerObj = customers.find(c => c.id === selectedCustomer);
      if (!customerObj) return;

      addOrder({
          customerName: customerObj.name,
          customerEmail: customerObj.email,
          customerPhone: customerObj.phone,
          items: cart.map(c => ({
              productId: c.product.id,
              name: c.product.name,
              price: c.product.price,
              qty: c.qty,
              image: c.product.image
          })),
          subtotal: cartTotal,
          deliveryFee,
          total: finalTotal,
          paymentMethod,
          address: address.street ? address : { street: 'Balcão', number: 'S/N', district: '-', city: '-', zip: '-' }
      });

      navigate('/orders');
  };

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-140px)] flex flex-col lg:flex-row gap-6">
      {/* Left: Product Selection */}
      <div className="flex-1 flex flex-col bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50">
            <div className="relative">
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                <input 
                    type="text" 
                    placeholder="Buscar produtos..." 
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
                />
            </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
                {filteredProducts.map(product => (
                    <div key={product.id} 
                        onClick={() => addToCart(product)}
                        className="cursor-pointer border border-gray-200 rounded-lg p-3 hover:border-primary-500 hover:bg-primary-50 transition-all text-center group"
                    >
                        <img src={product.image} alt={product.name} className="h-24 w-24 mx-auto object-cover rounded-md mb-2 group-hover:scale-105 transition-transform" />
                        <h3 className="font-medium text-gray-900 text-sm line-clamp-2 h-10">{product.name}</h3>
                        <p className="text-primary-600 font-bold mt-1">R$ {product.price.toFixed(2)}</p>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* Right: Cart & Customer */}
      <div className="w-full lg:w-96 flex flex-col bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 bg-primary-600 text-white flex items-center justify-between">
            <h2 className="font-bold text-lg flex items-center gap-2"><ShoppingCart className="h-5 w-5" /> Carrinho</h2>
            <span className="bg-primary-700 px-2 py-0.5 rounded text-sm">{cart.reduce((acc, i) => acc + i.qty, 0)} itens</span>
        </div>

        <div className="p-4 space-y-4 border-b border-gray-200 bg-gray-50">
            <div>
                <label className="block text-xs font-medium text-gray-500 mb-1 uppercase">Cliente</label>
                <div className="relative">
                    <User className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <select 
                        value={selectedCustomer}
                        onChange={e => setSelectedCustomer(e.target.value)}
                        className="w-full pl-9 border-gray-300 rounded-lg text-sm"
                    >
                        <option value="">Selecione um cliente...</option>
                        {customers.map(c => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                    </select>
                </div>
            </div>
            <div>
                <label className="block text-xs font-medium text-gray-500 mb-1 uppercase">Método de Pagamento</label>
                <div className="relative">
                    <CreditCard className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <select 
                        value={paymentMethod}
                        onChange={e => setPaymentMethod(e.target.value)}
                        className="w-full pl-9 border-gray-300 rounded-lg text-sm"
                    >
                        <option>Dinheiro</option>
                        <option>Cartão de Crédito</option>
                        <option>Cartão de Débito</option>
                        <option>Pix</option>
                    </select>
                </div>
            </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400">
                    <ShoppingCart className="h-12 w-12 mb-2 opacity-20" />
                    <p>Carrinho vazio</p>
                </div>
            ) : (
                cart.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center">
                        <div className="flex flex-col">
                            <span className="text-sm font-medium text-gray-900">{item.product.name}</span>
                            <span className="text-xs text-gray-500">R$ {item.product.price.toFixed(2)} un</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <button onClick={() => removeFromCart(item.product.id)} className="p-1 rounded bg-gray-100 hover:bg-gray-200"><Minus className="h-3 w-3" /></button>
                            <span className="font-medium w-4 text-center">{item.qty}</span>
                            <button onClick={() => addToCart(item.product)} className="p-1 rounded bg-gray-100 hover:bg-gray-200"><Plus className="h-3 w-3" /></button>
                        </div>
                    </div>
                ))
            )}
        </div>

        <div className="p-4 border-t border-gray-200 bg-gray-50 space-y-2">
            <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">R$ {cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
                <span className="text-gray-600">Entrega</span>
                <span className="font-medium">R$ {deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t border-gray-200">
                <span>Total</span>
                <span className="text-primary-600">R$ {finalTotal.toFixed(2)}</span>
            </div>
            <button 
                onClick={handleFinishOrder}
                className="w-full mt-4 bg-primary-600 text-white font-bold py-3 rounded-lg hover:bg-primary-700 transition-colors shadow-sm"
            >
                Finalizar Pedido
            </button>
        </div>
      </div>
    </div>
  );
};

export default NewOrder;
    