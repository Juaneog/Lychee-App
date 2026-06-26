import React, { useState } from 'react';

interface AdminLoginProps {
  open: boolean;
  onClose: () => void;
  onSuccess: (token: string) => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ open, onClose, onSuccess }) => {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const submit = async () => {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user, pass })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Login failed');
      } else {
        const token = data.token;
        sessionStorage.setItem('coa_token', token);
        onSuccess(token);
        onClose();
      }
    } catch (err) {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-gray-900 rounded-lg p-6 w-full max-w-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-white">Admin Login</h3>
          <button onClick={onClose} className="text-gray-400">×</button>
        </div>
        <div className="space-y-3 text-sm text-gray-200">
          <div>
            <label className="block text-gray-300">Usuario</label>
            <input value={user} onChange={e => setUser(e.target.value)} className="w-full mt-1 p-2 bg-gray-800 rounded text-gray-100" />
          </div>
          <div>
            <label className="block text-gray-300">Contraseña</label>
            <input type="password" value={pass} onChange={e => setPass(e.target.value)} className="w-full mt-1 p-2 bg-gray-800 rounded text-gray-100" />
          </div>
          {error && <div className="text-red-400">{error}</div>}
        </div>
        <div className="mt-4 flex justify-end space-x-3">
          <button onClick={onClose} className="px-4 py-2 bg-gray-700 text-gray-200 rounded">Cancelar</button>
          <button onClick={submit} disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded">{loading ? 'Ingresando...' : 'Ingresar'}</button>
        </div>
      </div>
    </div>
  );
};
