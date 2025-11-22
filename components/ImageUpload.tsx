
import React, { useRef } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

interface ImageUploadProps {
  image: string;
  onImageChange: (base64: string) => void;
  label?: string;
  className?: string;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ image, onImageChange, label = "Imagem", className }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onImageChange('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className={`flex flex-col ${className}`}>
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      
      <div 
        onClick={() => fileInputRef.current?.click()}
        className={`
          relative flex flex-col items-center justify-center w-full h-40 
          rounded-lg border-2 border-dashed cursor-pointer transition-all overflow-hidden
          ${image ? 'border-green-500 bg-gray-50' : 'border-gray-300 hover:border-green-500 hover:bg-gray-50'}
        `}
      >
        {image ? (
          <>
            <img src={image} alt="Preview" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
               <p className="text-white font-bold">Alterar Imagem</p>
            </div>
            <button 
              onClick={handleRemove}
              className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 z-10"
              title="Remover imagem"
            >
              <X className="h-4 w-4" />
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center gap-2 text-gray-500">
            <div className="p-3 bg-gray-100 rounded-full">
               <Upload className="h-6 w-6" />
            </div>
            <p className="text-sm font-medium">Clique para enviar foto</p>
            <p className="text-xs text-gray-400">JPG, PNG (Max 2MB)</p>
          </div>
        )}
        
        <input 
          ref={fileInputRef}
          type="file" 
          accept="image/*" 
          onChange={handleFileChange}
          className="hidden" 
        />
      </div>
    </div>
  );
};

export default ImageUpload;
