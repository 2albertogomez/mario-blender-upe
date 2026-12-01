import React from 'react';
import { Moon, Printer, Sun } from 'lucide-react';
import { SECTIONS } from '../data/projectData';

interface SidebarTocProps {
  activeSectionId: string;
  isDark: boolean;
  onToggleTheme: () => void;
  progressPercent: number;
}

export const SidebarToc: React.FC<SidebarTocProps> = ({
  activeSectionId,
  isDark,
  onToggleTheme,
  progressPercent,
}) => {
  return (
    <aside
      aria-label="Índice de secciones del proyecto"
      className="lg:sticky lg:top-20 rounded-xl border border-[#E5E0D5] bg-white p-5 shadow-xs dark:border-[#27272A] dark:bg-[#18181B]"
    >
      <div className="mb-3 flex items-center justify-between border-b border-[#E5E0D5] pb-3 dark:border-[#27272A]">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A1A1AA]">
          Índice Académico
        </span>
        <span className="font-mono-tech text-xs text-[#57534E] dark:text-[#A1A1AA]">
          {Math.round(progressPercent)}%
        </span>
      </div>

      <div
        className="mb-4 h-1 w-full overflow-hidden rounded-full bg-[#F3EFE7] dark:bg-[#27272A]"
        role="progressbar"
        aria-valuenow={Math.round(progressPercent)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progreso de lectura"
      >
        <div
          className="h-full bg-[#B91C1C] transition-transform duration-150 ease-out dark:bg-[#F87171]"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <nav aria-label="Secciones del informe">
        <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-1">
          {SECTIONS.map((sec) => {
            const isActive = activeSectionId === sec.id;
            return (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  className={`flex items-baseline gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors ${
                    isActive
                      ? 'bg-[#B91C1C]/10 font-semibold text-[#B91C1C] dark:bg-[#F87171]/15 dark:text-[#F87171]'
                      : 'text-[#57534E] hover:bg-[#F3EFE7] hover:text-[#1C1917] dark:text-[#A1A1AA] dark:hover:bg-[#202024] dark:hover:text-[#F4F4F5]'
                  }`}
                >
                  <span className="font-mono-tech text-xs opacity-75 shrink-0">{sec.num}</span>
                  <span className="truncate">{sec.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-5 grid grid-cols-2 gap-2 border-t border-[#E5E0D5] pt-4 dark:border-[#27272A]">
        <button
          type="button"
          onClick={onToggleTheme}
          className="flex items-center justify-center gap-1.5 rounded-lg border border-[#E5E0D5] bg-white px-3 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:bg-[#F3EFE7] dark:border-[#27272A] dark:bg-[#202024] dark:text-[#F4F4F5] dark:hover:bg-[#27272A] cursor-pointer"
        >
          {isDark ? (
            <>
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              Claro
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              Oscuro
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="flex items-center justify-center gap-1.5 rounded-lg border border-[#E5E0D5] bg-white px-3 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:bg-[#F3EFE7] dark:border-[#27272A] dark:bg-[#202024] dark:text-[#F4F4F5] dark:hover:bg-[#27272A] cursor-pointer"
        >
          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
          Imprimir
        </button>
      </div>
    </aside>
  );
};
