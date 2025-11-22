
import React, { useState } from 'react';
import { Search, ChevronDown, ChevronRight, Trash, Plus, Folder, CornerDownRight, Layers, Star, X, CheckSquare, Square } from 'lucide-react';
import { useDatabase, Category, Collection, Product } from '../context/DatabaseContext';
import ImageUpload from '../components/ImageUpload';

const Categories: React.FC = () => {
  const { 
      categories, products, collections,
      addCategory, deleteCategory, addProduct, deleteProduct,
      addCollection, updateCollection, deleteCollection 
  } = useDatabase();

  const [searchQuery, setSearchQuery] = useState('');
  
  // Selection State
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [selectedCollectionId, setSelectedCollectionId] = useState<string | null>(null);

  // Form States (Category/Product)
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryImage, setNewCategoryImage] = useState('');
  const [newProduct, setNewProduct] = useState({ name: '', description: '', nutrition: '', price: '', image: '' });

  // Form States (Collections)
  const [isAddingCollection, setIsAddingCollection] = useState(false);
  const [newCollectionTitle, setNewCollectionTitle] = useState('');
  const [editingCollection, setEditingCollection] = useState<{title: string, products: string[]} | null>(null);
  const [productSelectorCategory, setProductSelectorCategory] = useState<string>('');

  // --- Helpers ---

  const rootCategories = categories.filter(c => c.parentId === null);
  const getSubcategories = (parentId: string) => categories.filter(c => c.parentId === parentId);
  
  const getCategoryPath = (id: string | null): string => {
      if (!id) return '';
      const cat = categories.find(c => c.id === id);
      if (!cat) return '';
      const parentPath = getCategoryPath(cat.parentId);
      return parentPath ? `${parentPath} > ${cat.name}` : cat.name;
  };

  const handleSelectCategory = (id: string | null) => {
      setSelectedCategoryId(id);
      setSelectedCollectionId(null); // Deselect collection
  };

  const handleSelectCollection = (id: string) => {
      setSelectedCollectionId(id);
      setSelectedCategoryId(null); // Deselect category
      
      const col = collections.find(c => c.id === id);
      if (col) {
          setEditingCollection({ title: col.title, products: col.productIds });
      }
  };

  // --- Handlers ---

  const handleAddCategory = () => {
      if (newCategoryName.trim()) {
          addCategory(newCategoryName, newCategoryImage, selectedCategoryId);
          setNewCategoryName('');
          setNewCategoryImage('');
          setIsAddingCategory(false);
      }
  };

  const handleAddProduct = () => {
    if (!selectedCategoryId) return alert("Selecione uma categoria primeiro");
    if (!newProduct.name || !newProduct.price) return alert("Preencha nome e preço");
    if (!newProduct.image) return alert("Adicione uma imagem do produto");

    addProduct({
        categoryId: selectedCategoryId,
        name: newProduct.name,
        description: newProduct.description,
        nutrition: newProduct.nutrition,
        price: parseFloat(newProduct.price),
        image: newProduct.image
    });
    setNewProduct({ name: '', description: '', nutrition: '', price: '', image: '' });
  };

  const handleAddCollection = () => {
      if (newCollectionTitle.trim()) {
          addCollection(newCollectionTitle);
          setNewCollectionTitle('');
          setIsAddingCollection(false);
          // Note: The new collection won't be auto-selected, the user sees it in the list
      } else {
          alert('Digite um nome para a coleção.');
      }
  };

  const handleUpdateCollection = () => {
      if (selectedCollectionId && editingCollection) {
          updateCollection(selectedCollectionId, editingCollection.title, editingCollection.products);
          alert('Coleção atualizada!');
      }
  };

  const handleToggleProductInCollection = (productId: string) => {
      if (!editingCollection) return;
      const exists = editingCollection.products.includes(productId);
      const newIds = exists 
        ? editingCollection.products.filter(id => id !== productId)
        : [...editingCollection.products, productId];
      setEditingCollection({ ...editingCollection, products: newIds });
  };

  const handleAddAllFromCategory = (catId: string) => {
      if (!editingCollection) return;
      const catProducts = products.filter(p => p.categoryId === catId).map(p => p.id);
      // Add only ones that aren't already there
      const newIds = [...new Set([...editingCollection.products, ...catProducts])];
      setEditingCollection({ ...editingCollection, products: newIds });
  };

  // --- Components ---

  const CategoryItem: React.FC<{ category: Category, depth?: number }> = ({ category, depth = 0 }) => {
      const subs = getSubcategories(category.id);
      const isSelected = selectedCategoryId === category.id;
      const hasSubs = subs.length > 0;
      const [isExpanded, setIsExpanded] = useState(false);

      return (
        <div className="select-none">
            <div 
                className={`flex items-center justify-between p-2 rounded-lg cursor-pointer group transition-colors ${isSelected ? 'bg-primary-50 ring-1 ring-primary-500' : 'hover:bg-gray-50'}`}
                style={{ marginLeft: `${depth * 12}px` }}
                onClick={() => { handleSelectCategory(category.id); setIsExpanded(true); }}
            >
                <div className="flex items-center gap-2 overflow-hidden">
                    {hasSubs ? (
                        <button onClick={(e) => { e.stopPropagation(); setIsExpanded(!isExpanded); }} className="text-gray-400 hover:text-gray-600">
                            {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        </button>
                    ) : <div className="w-4" />}
                    {category.image ? (
                         <img src={category.image} alt="" className="w-5 h-5 object-contain" />
                    ) : (
                         <Folder className={`h-4 w-4 ${isSelected ? 'text-primary-600' : 'text-gray-400'}`} />
                    )}
                    <span className={`font-medium text-sm truncate ${isSelected ? 'text-primary-700' : 'text-gray-700'}`}>
                        {category.name}
                    </span>
                </div>
                
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            if(confirm(`Deletar ${category.name}?`)) {
                                deleteCategory(category.id);
                                if (selectedCategoryId === category.id) setSelectedCategoryId(null);
                            }
                        }}
                        className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded"
                    >
                        <Trash className="h-3 w-3" />
                    </button>
                </div>
            </div>
            {isExpanded && subs.map(sub => (
                <CategoryItem key={sub.id} category={sub} depth={depth + 1} />
            ))}
        </div>
      );
  };

  // --- Render ---

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex flex-wrap justify-between items-end gap-4">
        <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Gerenciamento de Loja</h1>
            <p className="text-green-600 mt-1">Organize categorias, produtos e crie coleções personalizadas.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start h-full">
        {/* Left Panel: Tree & Collections */}
        <div className="lg:col-span-1 bg-white rounded-xl border border-gray-200 flex flex-col h-[750px] shadow-sm overflow-hidden">
           {/* Search */}
           <div className="p-4 border-b border-gray-100">
              <div className="relative">
                  <Search className="absolute top-2.5 left-3 h-4 w-4 text-gray-400" />
                  <input 
                    type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar..." 
                    className="w-full pl-10 pr-4 py-2 bg-gray-50 border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500"
                  />
              </div>
           </div>
           
           <div className="flex-1 overflow-y-auto p-2 space-y-6">
              {/* Categories Section */}
              <div>
                  <div className="flex items-center justify-between px-2 mb-2">
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Categorias</h3>
                      <button onClick={() => { handleSelectCategory(null); setIsAddingCategory(true); }} className="text-gray-400 hover:text-green-600"><Plus className="h-4 w-4"/></button>
                  </div>
                  
                  <div className="space-y-1">
                    {rootCategories.map(cat => <CategoryItem key={cat.id} category={cat} />)}
                  </div>

                  {isAddingCategory && (
                      <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 mt-2 space-y-2">
                          <input autoFocus className="w-full text-sm rounded border-gray-300 px-2 py-1" placeholder="Nome" value={newCategoryName} onChange={e => setNewCategoryName(e.target.value)} />
                          {!selectedCategoryId && <ImageUpload image={newCategoryImage} onImageChange={setNewCategoryImage} label="Ícone" className="mb-2" />}
                          <div className="flex gap-2">
                            <button onClick={handleAddCategory} className="bg-green-500 text-white px-2 py-1 rounded text-xs">Salvar</button>
                            <button onClick={() => setIsAddingCategory(false)} className="text-gray-500 text-xs">Cancelar</button>
                          </div>
                      </div>
                  )}
                  
                  {selectedCategoryId && !isAddingCategory && (
                      <button onClick={() => setIsAddingCategory(true)} className="ml-4 mt-1 text-xs text-gray-400 hover:text-green-600 flex items-center gap-1">
                          <CornerDownRight className="h-3 w-3" /> Subcategoria
                      </button>
                  )}
              </div>

              {/* Collections Section */}
              <div>
                  <div className="flex items-center justify-between px-2 mb-2 pt-4 border-t border-gray-100">
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Coleções da Loja</h3>
                      <button onClick={() => setIsAddingCollection(true)} className="text-gray-400 hover:text-green-600"><Plus className="h-4 w-4"/></button>
                  </div>

                  <div className="space-y-1">
                      {collections.map(col => (
                          <div 
                            key={col.id}
                            onClick={() => handleSelectCollection(col.id)}
                            className={`flex items-center justify-between p-2 rounded-lg cursor-pointer group ${selectedCollectionId === col.id ? 'bg-orange-50 ring-1 ring-orange-500 text-orange-800' : 'hover:bg-gray-50 text-gray-700'}`}
                          >
                              <div className="flex items-center gap-2">
                                  <Star className={`h-4 w-4 ${selectedCollectionId === col.id ? 'fill-orange-500 text-orange-500' : 'text-gray-400'}`} />
                                  <span className="text-sm font-medium">{col.title}</span>
                              </div>
                              <button 
                                onClick={(e) => { e.stopPropagation(); if(confirm('Excluir coleção?')) deleteCollection(col.id); }}
                                className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-600"
                              >
                                  <Trash className="h-3 w-3" />
                              </button>
                          </div>
                      ))}
                  </div>

                  {isAddingCollection && (
                      <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 mt-2 space-y-2">
                          <input 
                            autoFocus 
                            className="w-full text-sm rounded border-gray-300 px-2 py-1 focus:ring-orange-500 focus:border-orange-500" 
                            placeholder="Nome da Coleção" 
                            value={newCollectionTitle} 
                            onChange={e => setNewCollectionTitle(e.target.value)} 
                          />
                          <div className="flex gap-2">
                            <button onClick={handleAddCollection} className="bg-orange-500 text-white px-2 py-1 rounded text-xs hover:bg-orange-600">Salvar</button>
                            <button onClick={() => setIsAddingCollection(false)} className="text-gray-500 text-xs hover:text-gray-700">Cancelar</button>
                          </div>
                      </div>
                  )}
              </div>
           </div>
        </div>

        {/* Right Panel: Content Area */}
        <div className="lg:col-span-2 space-y-8 pb-12">
            
            {/* --- VIEW 1: CATEGORY MANAGER --- */}
            {selectedCategoryId && (
                <div className="animate-in fade-in slide-in-from-left-4 duration-300">
                    <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-6">
                        <Folder className="h-6 w-6 text-primary-600" />
                        {getCategoryPath(selectedCategoryId)}
                    </h3>

                    {/* Add Product */}
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-6">
                        <h2 className="text-lg font-bold text-gray-900 mb-5">Adicionar Produto</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="text-xs font-bold text-gray-500 uppercase">Nome</label>
                                <input type="text" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="w-full rounded-lg border-gray-300 focus:ring-green-500" />
                            </div>
                            <div className="md:col-span-2">
                                <ImageUpload image={newProduct.image} onImageChange={(b64) => setNewProduct({...newProduct, image: b64})} label="Foto" />
                            </div>
                            <div className="md:col-span-2">
                                <label className="text-xs font-bold text-gray-500 uppercase">Descrição</label>
                                <textarea rows={2} value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} className="w-full rounded-lg border-gray-300 focus:ring-green-500"></textarea>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase">Preço (R$)</label>
                                <input type="number" step="0.01" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} className="w-full rounded-lg border-gray-300 focus:ring-green-500" />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase">Nutrição</label>
                                <input type="text" value={newProduct.nutrition} onChange={e => setNewProduct({...newProduct, nutrition: e.target.value})} className="w-full rounded-lg border-gray-300 focus:ring-green-500" />
                            </div>
                            <div className="md:col-span-2 flex justify-end pt-2">
                                <button onClick={handleAddProduct} className="px-4 py-2 rounded-lg bg-primary-500 text-white font-bold hover:bg-green-600 text-sm">Adicionar Produto</button>
                            </div>
                        </div>
                    </div>

                    {/* List */}
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                        <h2 className="text-lg font-bold text-gray-900 mb-4">Produtos</h2>
                        <div className="space-y-3">
                            {products.filter(p => p.categoryId === selectedCategoryId).map(product => (
                                <div key={product.id} className="flex items-center gap-4 p-3 border rounded-lg hover:bg-gray-50">
                                    <img src={product.image} className="h-12 w-12 rounded object-cover bg-gray-100" alt="" />
                                    <div className="flex-1">
                                        <p className="font-bold text-gray-900">{product.name}</p>
                                        <p className="text-sm text-gray-500">R$ {product.price.toFixed(2)}</p>
                                    </div>
                                    <button onClick={() => deleteProduct(product.id)} className="text-red-400 hover:text-red-600"><Trash className="h-4 w-4"/></button>
                                </div>
                            ))}
                            {products.filter(p => p.categoryId === selectedCategoryId).length === 0 && <p className="text-gray-400 italic">Nenhum produto.</p>}
                        </div>
                    </div>
                </div>
            )}

            {/* --- VIEW 2: COLLECTION MANAGER --- */}
            {selectedCollectionId && editingCollection && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="flex items-center justify-between mb-6">
                         <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                            <Star className="h-6 w-6 text-orange-500 fill-orange-500" />
                            Gerenciar Coleção
                        </h3>
                        <button onClick={handleUpdateCollection} className="bg-orange-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-orange-600 shadow-sm">
                            Salvar Alterações
                        </button>
                    </div>
                    
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-6">
                         <label className="block text-sm font-medium text-gray-700 mb-1">Nome da Coleção (Exibe na Loja)</label>
                         <input 
                            type="text" 
                            value={editingCollection.title}
                            onChange={e => setEditingCollection({...editingCollection, title: e.target.value})}
                            className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                         />
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                        {/* Left: Current Collection Products */}
                        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm min-h-[400px]">
                             <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                                 <CheckSquare className="h-4 w-4 text-green-500" /> Produtos na Coleção ({editingCollection.products.length})
                             </h4>
                             <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
                                 {editingCollection.products.map(pid => {
                                     const prod = products.find(p => p.id === pid);
                                     if (!prod) return null;
                                     return (
                                         <div key={pid} className="flex items-center justify-between p-2 bg-orange-50 border border-orange-100 rounded-lg">
                                             <div className="flex items-center gap-3">
                                                 <img src={prod.image} className="h-10 w-10 rounded object-cover" alt="" />
                                                 <div className="text-sm">
                                                     <p className="font-bold text-gray-900">{prod.name}</p>
                                                     <p className="text-gray-500">R$ {prod.price.toFixed(2)}</p>
                                                 </div>
                                             </div>
                                             <button onClick={() => handleToggleProductInCollection(pid)} className="text-red-500 hover:bg-red-100 p-1 rounded"><X className="h-4 w-4"/></button>
                                         </div>
                                     )
                                 })}
                                 {editingCollection.products.length === 0 && <p className="text-gray-400 text-sm italic">Nenhum produto adicionado.</p>}
                             </div>
                        </div>

                        {/* Right: Product Picker */}
                        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm min-h-[400px]">
                            <div className="mb-4">
                                <h4 className="font-bold text-gray-800 mb-2">Adicionar Produtos</h4>
                                <select 
                                    className="w-full rounded-lg border-gray-300 text-sm"
                                    value={productSelectorCategory}
                                    onChange={(e) => setProductSelectorCategory(e.target.value)}
                                >
                                    <option value="">Selecione uma categoria para filtrar...</option>
                                    {categories.map(c => (
                                        <option key={c.id} value={c.id}>{c.name}</option>
                                    ))}
                                </select>
                            </div>

                            {productSelectorCategory && (
                                <>
                                    <button 
                                        onClick={() => handleAddAllFromCategory(productSelectorCategory)}
                                        className="text-xs font-bold text-orange-600 hover:underline mb-3 block"
                                    >
                                        + Adicionar todos desta categoria
                                    </button>
                                    <div className="space-y-2 max-h-[320px] overflow-y-auto pr-2">
                                        {products.filter(p => p.categoryId === productSelectorCategory).map(prod => {
                                            const isSelected = editingCollection.products.includes(prod.id);
                                            return (
                                                <div 
                                                    key={prod.id} 
                                                    onClick={() => handleToggleProductInCollection(prod.id)}
                                                    className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer border ${isSelected ? 'bg-gray-100 opacity-50 border-gray-200' : 'hover:bg-gray-50 border-gray-100'}`}
                                                >
                                                    {isSelected ? <CheckSquare className="h-4 w-4 text-green-500"/> : <Square className="h-4 w-4 text-gray-400"/>}
                                                    <img src={prod.image} className="h-8 w-8 rounded object-cover" alt="" />
                                                    <span className="text-sm text-gray-700 truncate">{prod.name}</span>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* --- EMPTY STATE --- */}
            {!selectedCategoryId && !selectedCollectionId && (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 opacity-50">
                    <Layers className="h-24 w-24 mb-4" />
                    <p className="text-xl font-medium">Selecione uma Categoria ou Coleção</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Categories;
