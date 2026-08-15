import React, { useState } from 'react';
import { Info, X } from 'lucide-react';

export const ConceptualBadge: React.FC = () => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <aside
      aria-label="Aviso de prévia conceitual"
      className="fixed bottom-3 left-3 right-3 sm:right-auto sm:left-4 sm:bottom-4 z-40 sm:max-w-xs bg-[#182421]/95 backdrop-blur-md border border-[#F3EFE7]/20 text-[#F3EFE7] p-3 shadow-2xl transition-all duration-300 rounded-sm"
    >
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-start gap-2.5">
          <Info className="w-4 h-4 text-[#B96A43] shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <p className="text-[9px] sm:text-[10px] font-mono font-bold tracking-architectural uppercase text-[#B96A43]">
              PRÉVIA CONCEITUAL
            </p>
            <p className="text-[10px] sm:text-[11px] leading-tight text-[#F3EFE7]/80 font-light">
              Apresentação independente de corretora · Rita Escobar (CRECI 15.838)
            </p>
          </div>
        </div>
        <button
          onClick={() => setVisible(false)}
          className="text-[#F3EFE7]/50 hover:text-[#F3EFE7] p-1 touch-manipulation"
          aria-label="Ocultar aviso de prévia"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};
