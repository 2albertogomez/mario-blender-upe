import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface LightboxModalProps {
  image: { url: string; alt: string } | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ image, onClose }) => {
  useEffect(() => {
    if (!image) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Vista ampliada de captura"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        className="fixed right-5 top-5 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-[#18181B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#27272A] cursor-pointer"
      >
        <X className="h-4 w-4" aria-hidden="true" />
        Cerrar (ESC)
      </button>

      <img
        src={image.url}
        alt={image.alt}
        referrerPolicy="no-referrer"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[86vh] max-w-[92vw] rounded-lg object-contain shadow-2xl"
      />
    </div>
  );
};
