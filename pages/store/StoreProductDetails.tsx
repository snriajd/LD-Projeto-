
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Star, Minus, Plus, ChevronDown } from 'lucide-react';
import { useDatabase } from '../../context/DatabaseContext';
import { useCart } from '../../context/CartContext';

const StoreProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products } = useDatabase();
  const { addToCart } = useCart();
  
  const product = products.find(p => p.id === id);
  const [qty, setQty] = useState(1);

  // Accordion states
  const [descOpen, setDescOpen] = useState(true);
  const [nutriOpen, setNutriOpen] = useState(false);

  if (!product) return <div className="p-10 text-center">Produto não encontrado</div>;

  const handleAddToCart = () => {
    addToCart(product, qty);
    // Não redireciona mais, o StoreLayout vai mostrar o pop-up
    // O usuário permanece na tela para continuar lendo ou voltar
  };

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Header */}
      <header className="sticky top-0 z-10 flex items-center bg-white p-4 justify-between border-b border-gray-100">
        <button onClick={() => navigate('/store')} className="flex items-center justify-center size-10 -ml-2 text-gray-800">
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center text-gray-900">Detalhes do Produto</h2>
        <div className="flex w-10 items-center justify-end">
          <button className="flex items-center justify-center text-gray-800">
            <Heart className="h-6 w-6" />
          </button>
        </div>
      </header>

      <main className="flex-1">
        {/* Image */}
        <div className="w-full aspect-square bg-white p-4">
            <div className="w-full h-full rounded-xl overflow-hidden shadow-sm border border-gray-100">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
        </div>

        {/* Pagination dots simulation */}
        <div className="flex justify-center items-center gap-2 -mt-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
          <div className="w-2 h-2 rounded-full bg-green-200"></div>
          <div className="w-2 h-2 rounded-full bg-green-200"></div>
        </div>

        {/* Info */}
        <div className="px-6">
            <p className="text-gray-500 text-base font-normal leading-normal">Marca Exemplo</p>
            <h1 className="text-gray-900 tracking-tight text-3xl font-bold leading-tight pt-1">{product.name}</h1>
            
            {/* Ratings */}
            <div className="flex items-center gap-2 pt-3">
                <div className="flex items-center text-yellow-400">
                    <Star className="h-5 w-5 fill-current" />
                    <Star className="h-5 w-5 fill-current" />
                    <Star className="h-5 w-5 fill-current" />
                    <Star className="h-5 w-5 fill-current" />
                    <Star className="h-5 w-5 fill-current text-gray-300" />
                </div>
                <span className="text-sm font-semibold text-gray-900">4.0</span>
                <span className="text-sm text-green-600 underline">(2 avaliações)</span>
            </div>

            <div className="flex justify-between items-center mt-6">
                {/* Quantity Selector */}
                <div className="flex items-center gap-2 bg-gray-100 rounded-full p-1">
                    <button 
                        onClick={() => setQty(q => Math.max(1, q - 1))}
                        className="flex items-center justify-center size-10 rounded-full text-gray-800 hover:bg-white shadow-sm transition-all"
                    >
                        <Minus className="h-5 w-5" />
                    </button>
                    <span className="text-lg font-bold w-8 text-center text-gray-900">{qty}</span>
                    <button 
                        onClick={() => setQty(q => q + 1)}
                        className="flex items-center justify-center size-10 rounded-full text-white bg-green-500 hover:bg-green-600 shadow-sm transition-all"
                    >
                        <Plus className="h-5 w-5" />
                    </button>
                </div>
                {/* Price */}
                <h1 className="text-gray-900 text-3xl font-bold leading-tight tracking-[-0.015em]">R$ {product.price.toFixed(2)}</h1>
            </div>
        </div>

        {/* Sections */}
        <div className="mt-8 px-6 space-y-4">
            {/* Description */}
            <div className="border-b border-gray-100 pb-4">
                <button onClick={() => setDescOpen(!descOpen)} className="w-full flex justify-between items-center text-left">
                    <h3 className="text-lg font-bold text-gray-900">Descrição do Produto</h3>
                    <ChevronDown className={`h-5 w-5 text-gray-500 transition-transform ${descOpen ? 'rotate-180' : ''}`} />
                </button>
                {descOpen && (
                    <p className="text-gray-600 text-base font-normal leading-relaxed mt-3">
                        {product.description || 'Sem descrição disponível.'}
                    </p>
                )}
            </div>

            {/* Nutrition */}
            <div className="border-b border-gray-100 pb-4">
                <button onClick={() => setNutriOpen(!nutriOpen)} className="w-full flex justify-between items-center text-left">
                    <h3 className="text-lg font-bold text-gray-900">Informações Nutricionais</h3>
                    <ChevronDown className={`h-5 w-5 text-gray-500 transition-transform ${nutriOpen ? 'rotate-180' : ''}`} />
                </button>
                {nutriOpen && (
                    <p className="text-gray-600 text-base font-normal leading-relaxed mt-3">
                        {product.nutrition || 'Informação não disponível.'}
                    </p>
                )}
            </div>
        </div>

      </main>

      {/* Footer Action */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-sm border-t border-gray-100 z-30">
        <button 
            onClick={handleAddToCart}
            className="w-full h-14 flex items-center justify-center rounded-xl bg-green-600 text-white text-lg font-bold shadow-lg hover:bg-green-700 transition-colors active:scale-95 transform duration-150"
        >
            Adicionar R$ {(product.price * qty).toFixed(2)}
        </button>
      </footer>
    </div>
  );
};

export default StoreProductDetails;
