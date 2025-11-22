
import React, { useState, useEffect } from 'react';
import { useDatabase } from '../context/DatabaseContext';
import { Save, Sliders } from 'lucide-react';

const Settings: React.FC = () => {
  const { storeSettings, updateStoreSettings } = useDatabase();
  
  const [formData, setFormData] = useState({
      highlightsTitle: '',
      offersTitle: ''
  });

  useEffect(() => {
      if (storeSettings) {
          setFormData({
              highlightsTitle: storeSettings.highlightsTitle,
              offersTitle: storeSettings.offersTitle
          });
      }
  }, [storeSettings]);

  const handleSave = () => {
      updateStoreSettings(formData);
      alert('Configurações salvas com sucesso!');
  };

  return (
    <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Configurações da Loja</h1>
                <p className="text-gray-500">Personalize os textos e seções da sua loja online.</p>
            </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
                <Sliders className="h-5 w-5 text-gray-500" />
                <h2 className="text-lg font-bold text-gray-900">Títulos das Seções</h2>
            </div>

            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Título da Seção de Destaques</label>
                    <input 
                        type="text"
                        value={formData.highlightsTitle}
                        onChange={e => setFormData({...formData, highlightsTitle: e.target.value})}
                        className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                        placeholder="Ex: Destaques para Você"
                    />
                    <p className="text-xs text-gray-500 mt-1">Este título aparecerá na primeira vitrine de produtos da loja.</p>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Título da Seção de Ofertas</label>
                    <input 
                        type="text"
                        value={formData.offersTitle}
                        onChange={e => setFormData({...formData, offersTitle: e.target.value})}
                        className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                        placeholder="Ex: Aproveite as Ofertas"
                    />
                    <p className="text-xs text-gray-500 mt-1">Este título aparecerá na segunda vitrine de produtos (onde os produtos são marcados como oferta).</p>
                </div>
            </div>

            <div className="mt-8 flex justify-end">
                <button 
                    onClick={handleSave}
                    className="flex items-center gap-2 bg-primary-500 text-white px-6 py-2.5 rounded-lg font-bold hover:bg-green-600 transition-colors shadow-sm"
                >
                    <Save className="h-5 w-5" />
                    Salvar Alterações
                </button>
            </div>
        </div>
    </div>
  );
};

export default Settings;
