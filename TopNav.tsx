import React from 'react';
import { Download } from 'lucide-react';

interface TopNavProps {
  onDownloadHtml: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({ onDownloadHtml }) => {
  return (
    <header className="sticky top-0 z-40 h-14 border-b border-[#E5E0D5] bg-[#FBF9F5]/95 backdrop-blur-sm dark:border-[#27272A] dark:bg-[#111113]/95">
      <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#portada"
          className="font-editorial text-base font-bold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 dark:text-[#F4F4F5] sm:text-lg"
        >
          UPED · Tecnologías Inmersivas
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#57534E] dark:text-[#A1A1AA]"
        >
          <a
            href="#portada"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1C1917] hover:underline underline-offset-4 dark:hover:text-[#F4F4F5]"
          >
            Portada
          </a>
          <a
            href="#introduccion"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1C1917] hover:underline underline-offset-4 dark:hover:text-[#F4F4F5]"
          >
            Fundamentación
          </a>
          <a
            href="#descripcion"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1C1917] hover:underline underline-offset-4 dark:hover:text-[#F4F4F5]"
          >
            Escena 3D
          </a>
          <a
            href="#resultados"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1C1917] hover:underline underline-offset-4 dark:hover:text-[#F4F4F5]"
          >
            Resultados
          </a>
          <a
            href="#anexos"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1C1917] hover:underline underline-offset-4 dark:hover:text-[#F4F4F5]"
          >
            Anexos
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onDownloadHtml}
            className="inline-flex items-center gap-2 rounded-lg bg-[#B91C1C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#991B1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] whitespace-nowrap shrink-0 dark:bg-[#DC2626] dark:hover:bg-[#B91C1C] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Descargar HTML
          </button>
        </div>
      </div>
    </header>
  );
};
