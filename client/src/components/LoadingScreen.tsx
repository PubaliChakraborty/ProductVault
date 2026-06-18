import { Package } from 'lucide-react';

interface LoadingScreenProps {
  visible: boolean;
  fading: boolean;
}

export function LoadingScreen({ visible, fading }: LoadingScreenProps) {
  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-white transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-live="polite"
      aria-busy={!fading}
    >
      <div className="flex items-center gap-2 mb-6">
        <Package className="w-7 h-7 text-indigo-600" />
        <span className="text-3xl font-bold text-slate-900">
          Product<span className="text-indigo-600">Vault</span>
        </span>
      </div>
      <div
        className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"
        role="status"
        aria-label="Loading"
      />
      <p className="mt-4 text-sm text-slate-500">Loading your catalog...</p>
    </div>
  );
}
