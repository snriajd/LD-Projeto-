
import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Plus } from 'lucide-react';
import { useDatabase } from '../../context/DatabaseContext';
import { useCart } from '../../context/CartContext';

const StoreCollection: React.FC = () => {
  const { type } = useParams<{ type: string }>();
  const navigate = useNavigate();
  const { products, categories, collections } = useDatabase();
  const { addToCart } = useCart();

  let pageTitle = '';
  let displayProducts = [];

  // Check if it's a Collection ID (starts with col_)
  const collection = collections.find(c => c.id === type);
  
  if (collection) {
      pageTitle = collection.title;
      // Map IDs to actual products
      displayProducts = collection.productIds.map(id => products.find(p => p.id === id)).filter(Boolean);
  } 
  // Check if it's a Category ID (starts with cat_)
  else if (type && type.startsWith('cat_')) {
      const catId = type.replace('cat_', '');
      const category = categories.find(c => c.id === catId);
      pageTitle = category ? category.name : 'Categoria';
      displayProducts = products.filter(p => p.categoryId === catId);
  } else {
      pageTitle = 'Todos os Produtos';
      displayProducts = products;
  }

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <header className="sticky top-0 z-10 flex items-center bg-white p-4 justify-between border-b border-gray-100 shadow-sm">
        <button onClick={() => navigate(-1)} className="text-gray-800 flex size-10 shrink-0 items-center justify-center">
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h2 className="text-gray-900 text-lg font-bold leading-tight flex-1 text-center truncate px-2">{pageTitle}</h2>
        <div className="size-10 shrink-0"></div>
      </header>

      <main className="p-4 pb-24">
          <div className="grid grid-cols-2 gap-4">
              {displayProducts.map((product: any) => (
                  <Link to={`/store/product/${product.id}`} key={product.id} className="flex flex-col rounded-xl bg-white shadow-sm overflow-hidden border border-gray-100">
                      <div className="relative w-full aspect-square">
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col flex-1 justify-between p-3 gap-1">
                          <div className="flex flex-col">
                              <p className="text-gray-900 text-sm font-medium leading-tight line-clamp-2">{product.name}</p>
                          </div>
                          <div className="flex items-center justify-between gap-2 mt-2">
                              <div className="flex flex-col items-start">
                                  <p className="text-gray-900 text-base font-bold">R$ {product.price.toFixed(2)}</p>
                              </div>
                              <button 
                                  onClick={(e) => {
                                      e.preventDefault();
                                      addToCart(product);
                                  }}
                                  className="flex min-w-[32px] h-8 w-8 items-center justify-center rounded-full bg-green-500 text-white hover:bg-green-600 shadow-sm"
                              >
                                  <Plus className="h-5 w-5" />
                              </button>
                          </div>
                      </div>
                  </Link>
              ))}
          </div>
          
          {displayProducts.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                  <p>Nenhum produto encontrado.</p>
              </div>
          )}
      </main>
    </div>
  );
};

export default StoreCollection;
