
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Home, Briefcase, Calendar } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useDatabase } from '../../context/DatabaseContext';

const StoreCheckout: React.FC = () => {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCart();
  const { addOrder } = useDatabase();

  const [name, setName] = useState('');
  const [addressType, setAddressType] = useState('Casa'); // Casa or Trabalho
  
  // Detailed Address State
  const [street, setStreet] = useState('');
  const [number, setNumber] = useState('');
  const [complement, setComplement] = useState('');
  const [district, setDistrict] = useState('');
  const [city, setCity] = useState('São Luis');

  const deliveryFee = 5.00;
  const total = cartTotal + deliveryFee;

  if (cart.length === 0) {
      return (
          <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-2">Seu carrinho está vazio</h2>
              <button onClick={() => navigate('/store')} className="text-green-600 font-bold">Voltar as compras</button>
          </div>
      );
  }

  const handleCheckout = () => {
    if (!name) return alert('Por favor, digite seu nome.');
    if (!street || !number || !district) return alert('Por favor, preencha o endereço completo.');

    // 1. Add to Admin Panel Database (Local storage)
    addOrder({
        customerName: name,
        customerEmail: 'cliente@whatsapp.com', 
        customerPhone: 'Via WhatsApp',
        items: cart.map(item => ({
            productId: item.id,
            name: item.name,
            qty: item.qty,
            price: item.price,
            image: item.image
        })),
        paymentMethod: 'A Combinar',
        subtotal: cartTotal,
        deliveryFee: deliveryFee,
        total: total,
        address: {
            street,
            number,
            complement,
            district,
            city,
            zip: '-'
        }
    });

    // 2. Send to WhatsApp
    const phone = '5598988650771'; // User provided number
    let message = `*Novo Pedido - Luzia Delivery*\n\n`;
    message += `👤 *Cliente:* ${name}\n`;
    message += `📍 *Entrega (${addressType})*\n`;
    message += `Rua: ${street}, Nº ${number}\n`;
    if (complement) message += `Complemento: ${complement}\n`;
    message += `Bairro: ${district}\n`;
    message += `Cidade: ${city}\n\n`;
    
    message += `🛒 *Itens:*\n`;
    
    cart.forEach(item => {
        message += `- ${item.qty}x ${item.name} (R$ ${item.price.toFixed(2)})\n`;
    });
    
    message += `\n📦 *Taxa de Entrega:* R$ ${deliveryFee.toFixed(2)}\n`;
    message += `💰 *Total Geral:* R$ ${total.toFixed(2)}\n`;
    
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    
    clearCart();
    
    // Open WhatsApp in new tab
    window.open(url, '_blank');
    
    // Go back to store home
    navigate('/store');
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-24 font-sans">
      <header className="sticky top-0 z-10 flex items-center bg-gray-50 p-4 pb-2 justify-between border-b border-gray-200">
        <button onClick={() => navigate(-1)} className="text-gray-800 flex size-10 shrink-0 items-center justify-center">
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h2 className="text-gray-900 text-lg font-bold leading-tight flex-1 text-center">Finalizar Compra</h2>
        <div className="size-10 shrink-0"></div>
      </header>

      {/* Progress Bar */}
      <div className="flex w-full flex-row items-center justify-center gap-3 py-5 px-4">
        <div className="flex flex-col items-center gap-2 flex-1">
            <div className="h-2 w-full rounded-full bg-green-500"></div>
            <span className="text-xs font-medium text-green-600">Entrega</span>
        </div>
        <div className="flex flex-col items-center gap-2 flex-1">
            <div className="h-2 w-full rounded-full bg-gray-200"></div>
            <span className="text-xs font-normal text-gray-400">Resumo</span>
        </div>
      </div>

      <main className="px-4">
        <h1 className="text-gray-900 text-2xl font-bold leading-tight text-left pb-3 pt-2">Informações da Entrega</h1>
        
        <div className="mb-6">
            <label className="block text-gray-800 font-medium mb-2">Nome do Cliente</label>
            <input 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white p-4 shadow-sm focus:border-green-500 focus:ring-green-500"
                placeholder="Digite seu nome completo" 
            />
        </div>

        <div className="flex flex-col gap-3 mb-6">
            <p className="text-gray-800 font-medium mb-0">Endereço de Entrega</p>
            
            <div className="bg-white rounded-xl border border-gray-300 p-4 shadow-sm space-y-3">
                <div>
                    <label className="text-xs text-gray-500 font-bold uppercase">Rua / Avenida</label>
                    <input 
                        value={street}
                        onChange={(e) => setStreet(e.target.value)}
                        className="w-full border-b border-gray-200 focus:border-green-500 py-2 focus:ring-0 text-gray-900 placeholder-gray-400"
                        placeholder="Ex: Av. Principal"
                    />
                </div>
                
                <div className="flex gap-4">
                    <div className="flex-1">
                        <label className="text-xs text-gray-500 font-bold uppercase">Número</label>
                        <input 
                            value={number}
                            onChange={(e) => setNumber(e.target.value)}
                            className="w-full border-b border-gray-200 focus:border-green-500 py-2 focus:ring-0 text-gray-900 placeholder-gray-400"
                            placeholder="123"
                        />
                    </div>
                    <div className="flex-1">
                        <label className="text-xs text-gray-500 font-bold uppercase">Complemento</label>
                        <input 
                            value={complement}
                            onChange={(e) => setComplement(e.target.value)}
                            className="w-full border-b border-gray-200 focus:border-green-500 py-2 focus:ring-0 text-gray-900 placeholder-gray-400"
                            placeholder="Apto 101"
                        />
                    </div>
                </div>

                <div>
                    <label className="text-xs text-gray-500 font-bold uppercase">Bairro</label>
                    <input 
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        className="w-full border-b border-gray-200 focus:border-green-500 py-2 focus:ring-0 text-gray-900 placeholder-gray-400"
                        placeholder="Ex: Centro"
                    />
                </div>

                 <div>
                    <label className="text-xs text-gray-500 font-bold uppercase">Cidade</label>
                    <input 
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full border-b border-gray-200 focus:border-green-500 py-2 focus:ring-0 text-gray-900 placeholder-gray-400"
                        placeholder="Cidade"
                    />
                </div>
            </div>

            <p className="text-gray-800 font-medium mb-0 mt-2">Tipo de Local</p>
            
            {/* Address Type Selection */}
            <div className="grid grid-cols-2 gap-3">
                <label className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 shadow-sm relative transition-all ${addressType === 'Casa' ? 'border-green-500 bg-green-50' : 'border-gray-200 bg-white'}`}>
                    <Home className={`h-5 w-5 ${addressType === 'Casa' ? 'text-green-600' : 'text-gray-400'}`} />
                    <span className={`text-sm font-medium ${addressType === 'Casa' ? 'text-green-800' : 'text-gray-900'}`}>Casa</span>
                    <input 
                        type="radio" 
                        name="addressType" 
                        checked={addressType === 'Casa'} 
                        onChange={() => setAddressType('Casa')}
                        className="hidden"
                    />
                </label>

                <label className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 shadow-sm relative transition-all ${addressType === 'Trabalho' ? 'border-green-500 bg-green-50' : 'border-gray-200 bg-white'}`}>
                    <Briefcase className={`h-5 w-5 ${addressType === 'Trabalho' ? 'text-green-600' : 'text-gray-400'}`} />
                    <span className={`text-sm font-medium ${addressType === 'Trabalho' ? 'text-green-800' : 'text-gray-900'}`}>Trabalho</span>
                    <input 
                        type="radio" 
                        name="addressType" 
                        checked={addressType === 'Trabalho'} 
                        onChange={() => setAddressType('Trabalho')}
                        className="hidden"
                    />
                </label>
            </div>
        </div>

        <h2 className="text-gray-900 text-xl font-bold leading-tight text-left pb-3">Horário de entrega</h2>
        <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 shadow-sm mb-8">
            <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-green-600" />
                <p className="text-gray-900 font-medium">Hoje, Assim que possível</p>
            </div>
            <button className="text-green-600 font-bold text-sm">Alterar</button>
        </div>

        {/* Order Summary Preview */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 mb-4">
            <h3 className="font-bold mb-2">Resumo do Pedido</h3>
            {cart.map(item => (
                <div key={item.id} className="flex justify-between text-sm mb-1">
                    <span>{item.qty}x {item.name}</span>
                    <span>R$ {(item.price * item.qty).toFixed(2)}</span>
                </div>
            ))}
             <div className="flex justify-between text-sm mb-1 text-gray-500">
                    <span>Taxa de Entrega</span>
                    <span>R$ {deliveryFee.toFixed(2)}</span>
            </div>
        </div>

      </main>

      <footer className="fixed bottom-0 left-0 right-0 z-10 bg-white p-4 border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <div className="flex items-center justify-between mb-4">
            <span className="text-gray-500">Total</span>
            <span className="text-gray-900 text-2xl font-bold">R$ {total.toFixed(2)}</span>
        </div>
        <button 
            onClick={handleCheckout}
            className="w-full bg-green-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:bg-green-700 transition-colors"
        >
            Enviar Pedido no WhatsApp
        </button>
      </footer>
    </div>
  );
};

export default StoreCheckout;
