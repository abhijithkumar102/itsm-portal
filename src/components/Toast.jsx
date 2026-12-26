import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />,
    info: <Info className="w-5 h-5 text-blue-400 flex-shrink-0" />
  };

  const borderColors = {
    success: 'border-emerald-700/80 bg-slate-900/95 text-emerald-100',
    error: 'border-red-700/80 bg-slate-900/95 text-red-100',
    info: 'border-blue-700/80 bg-slate-900/95 text-blue-100'
  };

  return (
    <div className="fixed top-20 right-5 z-50 animate-bounce-short">
      <div
        className={`flex items-center space-x-3 p-3.5 rounded-xl border shadow-2xl max-w-md ${
          borderColors[toast.type || 'info']
        }`}
      >
        {icons[toast.type || 'info']}
        <p className="text-xs font-semibold leading-relaxed flex-1">{toast.message}</p>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white p-1 rounded-md transition"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
