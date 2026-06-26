import React, { useRef, useState } from 'react';
import { UploadIcon } from './IconComponents';
import { Translation } from '../localization/en';
import { UploadGuidelines } from './UploadGuidelines';
import { Profile } from '../App';

interface ImageUploaderProps {
  onFilesChange: (files: File[]) => void;
  files: File[];
  primaryIndex: number;
  onSetPrimary: (index: number) => void;
  onRemoveFile: (index: number) => void;
  t: Translation;
  profile: Profile;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ files, onFilesChange, primaryIndex, onSetPrimary, onRemoveFile, t, profile }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [showGuidelines, setShowGuidelines] = useState(false);
  const [previews, setPreviews] = useState<string[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const MAX_FILES = 10;
  const MAX_BYTES = 25 * 1024 * 1024; // 25 MB per file

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  const humanFileSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${units[i]}`;
  };

  const validateAndEmit = (incoming: File[]) => {
    setErrorMessage(null);
    const allowed = incoming.filter(f => f.type.startsWith('image/') || f.type === 'application/pdf');
    if (allowed.length === 0) {
      setErrorMessage('No se encontraron archivos válidos (imágenes o PDF).');
      return;
    }
    const tooLarge = allowed.filter(f => f.size > MAX_BYTES);
    if (tooLarge.length > 0) {
      setErrorMessage(`El archivo ${tooLarge[0].name} excede el tamaño máximo de ${humanFileSize(MAX_BYTES)}.`);
      return;
    }
    if (files.length + allowed.length > MAX_FILES) {
      setErrorMessage(`Límite de archivos: máximo ${MAX_FILES}. Elimina algunos archivos para añadir más.`);
      return;
    }
    onFilesChange(allowed);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const list = event.target.files;
    if (list && list.length > 0) {
      const arr = Array.from(list);
      validateAndEmit(arr);
    }
  };
  
  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };
  
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const list = e.dataTransfer.files;
    if (list && list.length > 0) {
      const arr = Array.from(list).filter(f => f.type.startsWith('image/') || f.type === 'application/pdf');
      if (arr.length > 0) validateAndEmit(arr);
    }
  };

  // create image previews for display
  React.useEffect(() => {
    const urls = files.map(f => (f.type.startsWith('image/') ? URL.createObjectURL(f) : ''));
    setPreviews(urls);
    return () => {
      urls.forEach(u => { if (u) URL.revokeObjectURL(u); });
    };
  }, [files]);

  return (
    <>
      <div className="w-full">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-100">{t.uploader.prompt}</h3>
            <p className="text-sm text-gray-400">{t.uploader.types} · Máx {MAX_FILES} archivos · Máx {humanFileSize(MAX_BYTES)} por archivo</p>
          </div>
          <div className="text-sm text-gray-300">{files.length} / {MAX_FILES}</div>
        </div>

      <div
        className={`relative w-full h-[420px] border-2 border-dashed rounded-lg p-4 transition-colors duration-200 ${isDragging ? 'border-blue-400 bg-blue-900/30' : 'border-gray-700 hover:border-blue-500'} bg-gray-900/50`}
        onClick={handleFileClick}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*,application/pdf"
        multiple
      />
      {files.length > 0 ? (
        <div className="w-full h-full flex flex-col">
          <div className="flex-1 overflow-auto p-2">
            <div className="grid grid-cols-3 gap-3 w-full">
              {files.map((f, idx) => (
                <div key={idx} className={`relative rounded-md overflow-hidden bg-gray-800/60 border ${primaryIndex === idx ? 'border-blue-400 shadow-[0_0_0_3px_rgba(59,130,246,0.12)]' : 'border-gray-700'}`}> 
                  <div className="h-36 flex items-center justify-center bg-gradient-to-b from-gray-800 to-gray-900">
                    {f.type.startsWith('image/') ? (
                      <img src={previews[idx]} alt={f.name} className="max-h-36 object-contain" />
                    ) : (
                      <div className="flex flex-col items-center text-gray-300">
                        <svg className="w-10 h-10 mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2v6h6"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7"/></svg>
                        <span className="text-sm font-mono">PDF</span>
                      </div>
                    )}
                  </div>
                  <div className="p-2 flex items-center justify-between text-sm text-gray-300">
                    <div className="flex-1 pr-2">
                      <div className="truncate font-medium">{f.name}</div>
                      <div className="text-xs text-gray-500">{humanFileSize(f.size)}</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button onClick={(e) => { e.stopPropagation(); onSetPrimary(idx); }} title="Marcar como primaria" className={`px-2 py-1 text-xs rounded ${primaryIndex === idx ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-200 hover:bg-gray-600'}`}>
                        {primaryIndex === idx ? 'Primaria' : 'Marcar'}
                      </button>
                      <button onClick={(e) => { e.stopPropagation(); onRemoveFile(idx); }} title="Eliminar" className="px-2 py-1 text-xs rounded bg-red-600 text-white hover:bg-red-500">Eliminar</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-full text-gray-400">
          <UploadIcon className="w-16 h-16 mb-4" />
          <p className="font-semibold">{t.uploader.prompt}</p>
          <p className="text-sm text-gray-500">{t.uploader.types}</p>
        </div>
      )}
    </div>

    <button
      onClick={(e) => {
        e.stopPropagation();
        setShowGuidelines(true);
      }}
      className="mt-4 text-blue-400 hover:text-blue-300 flex items-center justify-center w-full"
    >
      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      Ver guía de fotografía para {t.home.profiles[profile].name}
    </button>

    {showGuidelines && (
      <UploadGuidelines
        profile={profile}
        onClose={() => setShowGuidelines(false)}
      />
    )}
    {isDragging && (
      <div className="absolute inset-0 bg-blue-900/40 pointer-events-none flex items-center justify-center">
        <div className="text-white text-lg font-semibold">Suelta para subir archivos</div>
      </div>
    )}
    {errorMessage && (
      <div className="mt-3 text-sm text-red-400">{errorMessage}</div>
    )}
    </div>
    </>
  );
};