import React from 'react';
import { GripVertical } from 'lucide-react';
import { CardId, CYCLE_CARDS, CycleCard, SlotGroup, SlotId } from '../data/waterCycleData';

interface CardTrayProps {
  placements: Partial<Record<SlotId, CardId>>;
  selectedCardId: CardId | null;
  draggingCardId: CardId | null;
  onCardPointerDown: (e: React.PointerEvent, card: CycleCard) => void;
  onCardClick: (card: CycleCard) => void;
  trayRef: React.RefObject<HTMLDivElement | null>;
}

export const CardTray: React.FC<CardTrayProps> = ({
  placements,
  selectedCardId,
  draggingCardId,
  onCardPointerDown,
  onCardClick,
  trayRef,
}) => {
  const placedCardIds = new Set(Object.values(placements).filter(Boolean));

  const nounCards = CYCLE_CARDS.filter((c) => c.group === 'noun');
  const processCards = CYCLE_CARDS.filter((c) => c.group === 'process');

  const renderCardSlot = (card: CycleCard, group: SlotGroup) => {
    const isPlaced = placedCardIds.has(card.id);
    const isDragging = draggingCardId === card.id;
    const isSelected = selectedCardId === card.id;

    if (isPlaced && !isDragging) {
      return (
        <div
          key={card.id}
          className="h-9 sm:h-10 px-2.5 rounded-xl border-2 border-dashed border-slate-300/80 bg-white/45 flex items-center justify-center text-[11px] font-semibold text-slate-400 select-none"
        >
          Đã đặt
        </div>
      );
    }

    return (
      <button
        key={card.id}
        type="button"
        onPointerDown={(e) => onCardPointerDown(e, card)}
        onClick={() => onCardClick(card)}
        aria-pressed={isSelected}
        aria-label={`Thẻ ${card.label}, nhóm ${group === 'noun' ? 'ô chữ A đến D' : 'ô số 1 đến 5'}`}
        className={`group h-9 sm:h-10 px-2.5 sm:px-3 rounded-xl bg-white border-2 flex items-center justify-center gap-1 font-bold text-[12.5px] sm:text-[13.5px] text-slate-800 shadow-xs transition-all duration-150 cursor-grab active:cursor-grabbing select-none touch-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 ${
          isDragging
            ? 'opacity-30 scale-95 border-sky-400'
            : isSelected
              ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-300 -translate-y-0.5'
              : group === 'noun'
                ? 'border-sky-200 hover:border-sky-400 hover:-translate-y-0.5 hover:shadow-sm'
                : 'border-emerald-200 hover:border-emerald-400 hover:-translate-y-0.5 hover:shadow-sm'
        }`}
      >
        <GripVertical
          className="w-3.5 h-3.5 text-slate-300 group-hover:text-slate-400 shrink-0"
          aria-hidden="true"
        />
        <span className="whitespace-nowrap">{card.label}</span>
      </button>
    );
  };

  return (
    <div
      ref={trayRef}
      className="bg-[#fcfaf2] rounded-2xl border border-[#e6dec8] shadow-sm px-3 py-2.5 sm:px-3.5 sm:py-3 flex flex-col gap-2 shrink-0"
    >
      {/* Row 1: Cards for A-D */}
      <div className="flex flex-col md:flex-row md:items-center gap-2">
        <div className="bg-[#1b5fa4] text-white rounded-xl px-3 py-1.5 text-[10.5px] sm:text-[11px] font-extrabold tracking-wide uppercase text-center md:w-44 shrink-0 shadow-xs leading-tight">
          KÉO THẢ CÁC THẺ
          <br className="hidden md:inline" /> VÀO Ô A–D
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 flex-1">
          {nounCards.map((card) => renderCardSlot(card, 'noun'))}
        </div>
      </div>

      {/* Row 2: Cards for (1)-(5) */}
      <div className="flex flex-col md:flex-row md:items-center gap-2">
        <div className="bg-[#2e7d47] text-white rounded-xl px-3 py-1.5 text-[10.5px] sm:text-[11px] font-extrabold tracking-wide uppercase text-center md:w-44 shrink-0 shadow-xs leading-tight">
          KÉO THẢ CÁC THẺ
          <br className="hidden md:inline" /> VÀO Ô (1)–(5)
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 flex-1">
          {processCards.map((card) => renderCardSlot(card, 'process'))}
        </div>
      </div>
    </div>
  );
};
