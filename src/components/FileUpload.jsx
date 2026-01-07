import React from 'react';
import { Upload, FileText } from 'lucide-react';
const FileUpload = ({ onUpload, isLoading }) => {
  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) onUpload(file);
  };

  return (
    <div className="flex items-center">
      <label className={`
        flex items-center gap-2 px-6 py-2.5 rounded-full font-bold transition-all cursor-pointer
        ${isLoading 
          ? 'bg-slate-200 text-slate-500 cursor-not-allowed' 
          : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md hover:shadow-indigo-200'}
      `}>
        <Upload size={18} className={isLoading ? 'animate-bounce' : ''} />
        <span>{isLoading ? 'Analizando...' : 'Cargar Reporte'}</span>
        <input 
          type="file" 
          className="hidden" 
          onChange={handleChange} 
          accept=".csv" 
          disabled={isLoading}
        />
      </label>
    </div>
  );
};

export default FileUpload;