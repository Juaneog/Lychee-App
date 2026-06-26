import React from 'react';
import { Profile } from '../App';
import { useLocalization } from '../hooks/useLocalization';

interface UploadGuidelinesProps {
  profile: Profile;
  onClose: () => void;
}

export const UploadGuidelines: React.FC<UploadGuidelinesProps> = ({ profile, onClose }) => {
  const { t } = useLocalization();
  const guidelines = t.uploader.guidelines[profile];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-900 rounded-lg p-6 max-w-md w-full mx-4 shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-white">{guidelines.title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-200"
            aria-label="Close"
          >
            ×
          </button>
        </div>
        
        <ul className="space-y-3">
          {guidelines.tips.map((tip, index) => (
            <li key={index} className="flex items-start">
              <span className="text-blue-400 mr-2">•</span>
              <span className="text-gray-300">{tip}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};