
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart, Plus, LogOut, ChevronRight } from 'lucide-react';
import { useDatabase } from '../../context/DatabaseContext';
import { useCart } from '../../context/CartContext';

const StoreHome: React.FC = () => {
  const { banners, categories, products, collections } = useDatabase();
  const { addToCart, itemsCount } = useCart();
  const bannerRef = useRef<HTMLDivElement>(null);

  // Filter active banners
  const activeBanners = banners.filter(b => b.status === 'active');
  
  // Auto scroll logic for banners
  useEffect(() => {
    const interval = setInterval(() => {
        if (bannerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = bannerRef.current;
            // If reached end, scroll to start, else scroll one page
            if (Math.ceil(scrollLeft + clientWidth) >= scrollWidth) {
                bannerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                bannerRef.current.scrollTo({ left: scrollLeft + clientWidth, behavior: 'smooth' });
            }
        }
    }, 4000); // 4 seconds

    return () => clearInterval(interval);
  }, [activeBanners]);

  const PRODUCT_LIMIT = 10;

  // Helper to get products for a collection
  const getCollectionProducts = (productIds: string[]) => {
      return productIds.map(id => products.find(p => p.id === id)).filter(Boolean).slice(0, PRODUCT_LIMIT);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="flex items-center p-4 pb-2 justify-between">
          <div className="text-green-500 flex size-10 shrink-0 items-center justify-center bg-green-50 rounded-full">
             <span className="font-black text-xl">L</span>
          </div>
          
          {/* Voltar ao Painel Button */}
          <Link to="/" className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-full text-xs font-bold text-gray-700 transition-colors">
            <LogOut className="h-3 w-3" />
            Voltar ao Painel
          </Link>

          <div className="flex w-10 items-center justify-end">
            <Link to="/store/checkout" className="relative flex items-center justify-center h-10 w-10 rounded-full text-gray-800">
              <ShoppingCart className="h-6 w-6" />
              {itemsCount > 0 && (
                <div className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-white text-[10px] font-bold">
                  {itemsCount}
                </div>
              )}
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 pb-4">
        {/* Search Bar */}
        <div className="px-4 py-3">
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-green-600" />
            </div>
            <input 
              className="block w-full rounded-xl border-none bg-white shadow-sm py-3 pl-10 pr-3 text-base text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-green-500 transition-colors"
              placeholder="O que você está procurando?"
            />
          </div>
        </div>

        {/* Rotational Banners Carousel */}
        {activeBanners.length > 0 && (
          <div className="px-4 pb-3">
            <div 
                ref={bannerRef}
                className="relative w-full overflow-x-auto snap-x snap-mandatory flex gap-4 [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden scroll-smooth"
            >
              {activeBanners.map(banner => (
                <div key={banner.id} className="snap-center flex-shrink-0 w-full rounded-xl overflow-hidden relative aspect-[2/1] shadow-sm">
                  <img src={banner.image} alt={banner.title} className="w-full h-full object-cover" />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-4">
                    <h3 className="text-white text-lg font-bold leading-tight drop-shadow-sm">{banner.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Categories */}
        <h2 className="text-gray-900 text-[20px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-4">
          Navegue por Categorias
        </h2>
        <div className="flex overflow-x-auto [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-4 pb-3 gap-4">
          {categories.filter(c => c.parentId === null).map(category => (
            <Link to={`/store/collection/cat_${category.id}`} key={category.id} className="flex flex-col gap-2 flex-shrink-0 w-20 items-center group cursor-pointer">
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center overflow-hidden border border-gray-100 group-hover:border-green-500 transition-colors shadow-sm">
                 {category.image ? (
                    <img src={category.image} alt={category.name} className="w-12 h-12 object-contain" />
                 ) : (
                    <span className="text-2xl font-bold text-green-600">{category.name.charAt(0)}</span>
                 )}
              </div>
              <p className="text-gray-700 text-xs font-bold leading-normal text-center truncate w-full">
                {category.name}
              </p>
            </Link>
          ))}
        </div>

        {/* Dynamic Collections */}
        {collections.map(collection => {
            const collectionProducts = getCollectionProducts(collection.productIds);
            if (collectionProducts.length === 0) return null;

            return (
                <div key={collection.id}>
                    <div className="flex items-center justify-between px-4 pt-4 pb-3">
                        <h2 className="text-gray-900 text-[20px] font-bold leading-tight tracking-[-0.015em]">
                        {collection.title}
                        </h2>
                        <Link to={`/store/collection/${collection.id}`} className="text-xs font-bold text-green-600">Ver tudo</Link>
                    </div>
                    <div className="flex overflow-x-auto [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-4 pb-3 gap-3">
                    {collectionProducts.map((product: any) => (
                        <Link to={`/store/product/${product.id}`} key={product.id} className="flex flex-col rounded-lg bg-white shadow-sm min-w-[150px] w-[150px] overflow-hidden border border-gray-100 snap-start">
                        <div className="relative w-full aspect-square">
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex flex-col flex-1 justify-between p-3 gap-1">
                            <div className="flex flex-col">
                            <p className="text-gray-900 text-sm font-medium leading-tight line-clamp-2 h-9">{product.name}</p>
                            <p className="text-gray-400 text-[10px] mt-1 truncate">{product.description}</p>
                            </div>
                            <div className="flex items-center justify-between gap-2 mt-2">
                            <p className="text-gray-900 text-base font-bold">R$ {product.price.toFixed(2)}</p>
                            <button 
                                onClick={(e) => {
                                e.preventDefault();
                                addToCart(product);
                                }}
                                className="flex min-w-[28px] h-7 w-7 items-center justify-center rounded-full bg-green-500 text-white hover:bg-green-600"
                            >
                                <Plus className="h-4 w-4" />
                            </button>
                            </div>
                        </div>
                        </Link>
                    ))}
                    
                    {/* See All Card */}
                    {collection.productIds.length > PRODUCT_LIMIT && (
                        <Link to={`/store/collection/${collection.id}`} className="flex flex-col items-center justify-center rounded-lg bg-gray-50 shadow-sm min-w-[150px] w-[150px] border border-gray-100 snap-start text-gray-500 hover:bg-gray-100 hover:text-green-600 transition-colors">
                            <div className="p-3 bg-white rounded-full shadow-sm mb-3">
                                <ChevronRight className="h-6 w-6" />
                            </div>
                            <span className="font-bold text-sm">Ver todos</span>
                        </Link>
                    )}
                    </div>
                </div>
            );
        })}

      </main>
    </div>
  );
};

export default StoreHome;
