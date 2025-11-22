
import React, { useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { useDatabase } from '../context/DatabaseContext';
import ImageUpload from '../components/ImageUpload';

const Banners: React.FC = () => {
  const { banners, addBanner, removeBanner, toggleBannerStatus } = useDatabase();
  const [isEditing, setIsEditing] = useState(false);
  const [newBanner, setNewBanner] = useState({
    title: '',
    link: '',
    image: '',
    status: 'active' as const
  });

  const handleSave = () => {
    if (!newBanner.title || !newBanner.image) {
        alert("Por favor, preencha o título e faça upload de uma imagem.");
        return;
    }
    
    addBanner({
        title: newBanner.title,
        link: newBanner.link,
        image: newBanner.image,
        status: newBanner.status
    });

    // Reset
    setNewBanner({ title: '', link: '', image: '', status: 'active' });
    setIsEditing(false);
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold text-gray-900">Gerenciamento de Banners</h1>
          <p className="text-gray-500">Adicione, edite e remova os banners rotativos da página inicial.</p>
        </div>
        {!isEditing && (
            <button 
                onClick={() => setIsEditing(true)}
                className="flex items-center justify-center gap-2 rounded-lg bg-primary-500 px-4 py-2.5 text-white font-bold hover:bg-green-600 transition-colors shadow-sm"
            >
            <Plus className="h-5 w-5" />
            <span>Adicionar Novo Banner</span>
            </button>
        )}
      </div>

      {/* Add Form - Conditional Render */}
      {isEditing && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 mb-8 animate-in fade-in slide-in-from-top-4">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-gray-900">Adicionar Novo Banner</h2>
                <button onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-gray-600">
                    <X className="h-6 w-6" />
                </button>
            </div>
            <div className="space-y-6">
            
            {/* Image Upload */}
            <ImageUpload 
              label="Imagem do Banner (Recomendado: 1200x400px)"
              image={newBanner.image}
              onImageChange={(base64) => setNewBanner({...newBanner, image: base64})}
            />

            {/* Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="banner-title">Título do Banner</label>
                <input 
                    value={newBanner.title}
                    onChange={(e) => setNewBanner({...newBanner, title: e.target.value})}
                    className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 text-sm py-2.5" 
                    id="banner-title" 
                    placeholder="Ex: Promoção de Verão" 
                    type="text" 
                />
                </div>
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="banner-link">Link de Redirecionamento (Opcional)</label>
                <input 
                    value={newBanner.link}
                    onChange={(e) => setNewBanner({...newBanner, link: e.target.value})}
                    className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 text-sm py-2.5" 
                    id="banner-link" 
                    placeholder="https://..." 
                    type="url" 
                />
                </div>
            </div>

            {/* Footer Actions */}
            <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
                <button 
                    onClick={() => setIsEditing(false)}
                    className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50"
                >
                    Cancelar
                </button>
                <button 
                    onClick={handleSave}
                    className="rounded-lg bg-primary-500 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-green-600"
                >
                    Salvar Banner
                </button>
            </div>

            </div>
        </div>
      )}

      {/* Banners Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm mb-12">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">Preview</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">Título do Banner</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">Status</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {banners.length === 0 ? (
                  <tr>
                      <td colSpan={4} className="px-6 py-8 text-center text-gray-500">Nenhum banner cadastrado.</td>
                  </tr>
              ) : (
                banners.map((banner) => (
                    <tr key={banner.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                        <img 
                            src={banner.image} 
                            alt={banner.title} 
                            className="h-16 w-32 object-cover rounded-md border border-gray-200 shadow-sm"
                        />
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900">{banner.title}</td>
                    <td className="px-6 py-4">
                        <button 
                            onClick={() => toggleBannerStatus(banner.id)}
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium cursor-pointer hover:opacity-80 ${
                            banner.status === 'active' 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-gray-100 text-gray-800'
                            }`}
                        >
                        {banner.status === 'active' ? 'Ativo' : 'Inativo'}
                        </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                        <button className="p-2 rounded-md text-gray-400 hover:bg-gray-100 hover:text-gray-600">
                            <Pencil className="h-4 w-4" />
                        </button>
                        <button 
                            onClick={() => {
                                if (confirm("Tem certeza que deseja excluir este banner?")) {
                                    removeBanner(banner.id);
                                }
                            }}
                            className="p-2 rounded-md text-red-400 hover:bg-red-50 hover:text-red-600"
                        >
                            <Trash2 className="h-4 w-4" />
                        </button>
                        </div>
                    </td>
                    </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Banners;
