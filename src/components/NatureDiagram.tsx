import React from 'react';
import { CheckCircle2, Eraser, HelpCircle, X, XCircle } from 'lucide-react';
import {
  CardId,
  CYCLE_SLOTS,
  CycleSlot,
  getCardById,
  getSlotById,
  SlotGroup,
  SlotId,
} from '../data/waterCycleData';
import { MascotMood, WaterDropletMascot } from './WaterDropletMascot';

export type SlotCheckStatus = 'unchecked' | 'correct' | 'wrong' | 'empty';

interface NatureDiagramProps {
  placements: Partial<Record<SlotId, CardId>>;
  checkResults: Partial<Record<SlotId, SlotCheckStatus>> | null;
  isSolved: boolean;
  activeDragGroup: SlotGroup | null;
  hoveredSlotId: SlotId | null;
  selectedCardId: CardId | null;
  selectedCardGroup: SlotGroup | null;
  inspectedSlotId: SlotId | null;
  showFeedbackCard: boolean;
  mascotMood: MascotMood;
  mascotMsg: string;
  onSlotClick: (slot: CycleSlot) => void;
  onCardPointerDownInSlot: (e: React.PointerEvent, cardId: CardId, fromSlotId: SlotId) => void;
  registerSlotRef: (slotId: SlotId, el: HTMLButtonElement | null) => void;
  onCloseFeedbackCard: () => void;
  onClearWrongSlots: () => void;
  onReturnSlotCard: (slotId: SlotId) => void;
}

export const NatureDiagram: React.FC<NatureDiagramProps> = ({
  placements,
  checkResults,
  isSolved,
  activeDragGroup,
  hoveredSlotId,
  selectedCardId,
  selectedCardGroup,
  inspectedSlotId,
  showFeedbackCard,
  mascotMood,
  mascotMsg,
  onSlotClick,
  onCardPointerDownInSlot,
  registerSlotRef,
  onCloseFeedbackCard,
  onClearWrongSlots,
  onReturnSlotCard,
}) => {
  const inspectedSlot = inspectedSlotId ? getSlotById(inspectedSlotId) : undefined;
  const inspectedStatus = inspectedSlotId ? checkResults?.[inspectedSlotId] : undefined;
  const inspectedPlacedCard = inspectedSlotId ? getCardById(placements[inspectedSlotId]) : undefined;

  let inspectedExplanation = '';
  if (inspectedSlot && inspectedStatus) {
    if (inspectedStatus === 'correct') {
      inspectedExplanation = inspectedSlot.correctExplanation;
    } else if (inspectedStatus === 'wrong') {
      inspectedExplanation =
        (inspectedPlacedCard && inspectedSlot.wrongCardFeedback[inspectedPlacedCard.id]) ||
        inspectedSlot.slotClue;
    } else if (inspectedStatus === 'empty') {
      inspectedExplanation = `Ô ${inspectedSlot.displayLabel} chưa có thẻ nào. Gợi ý cho cậu: ${inspectedSlot.slotClue}`;
    }
  }

  const wrongCount = checkResults
    ? CYCLE_SLOTS.filter((s) => checkResults[s.id] === 'wrong').length
    : 0;

  return (
    <div
      className="relative w-full h-full select-none overflow-hidden rounded-2xl border border-sky-200/90 shadow-inner bg-gradient-to-b from-[#a7dcfa] via-[#d7effe] to-[#d4f0ff]"
      style={{ containerType: 'inline-size' }}
    >
      {/* Rich Illustrated Nature SVG */}
      <svg
        viewBox="0 0 1000 540"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="skyBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9ed8fb" />
            <stop offset="65%" stopColor="#d9f1ff" />
            <stop offset="100%" stopColor="#eff9ff" />
          </linearGradient>
          <linearGradient id="seaGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#35a6e6" />
            <stop offset="55%" stopColor="#2692d5" />
            <stop offset="100%" stopColor="#1b74b8" />
          </linearGradient>
          <linearGradient id="mountainFar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7ba4b8" />
            <stop offset="100%" stopColor="#568273" />
          </linearGradient>
          <linearGradient id="mountainMain" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8ca6b5" />
            <stop offset="40%" stopColor="#659e67" />
            <stop offset="100%" stopColor="#4c8c4a" />
          </linearGradient>
          <linearGradient id="hillRight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#86c963" />
            <stop offset="100%" stopColor="#4c9347" />
          </linearGradient>
          <linearGradient id="riverGrad" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8ce1ff" />
            <stop offset="100%" stopColor="#2aa2e3" />
          </linearGradient>
          <linearGradient id="darkCloudGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8795a3" />
            <stop offset="55%" stopColor="#62707d" />
            <stop offset="100%" stopColor="#495663" />
          </linearGradient>
          <linearGradient id="arrowBlue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2c7dc9" />
            <stop offset="100%" stopColor="#185a9d" />
          </linearGradient>
          <marker id="headBlue" markerWidth="6" markerHeight="6" refX="4.5" refY="3" orient="auto">
            <path d="M0,0.6 L5.5,3 L0,5.4 L1.2,3 Z" fill="#1b5fa4" />
          </marker>
          <marker id="headGold" markerWidth="6" markerHeight="6" refX="4.5" refY="3" orient="auto">
            <path d="M0,0.6 L5.5,3 L0,5.4 L1.2,3 Z" fill="#0ea5e9" />
          </marker>
        </defs>

        {/* Sky */}
        <rect x="0" y="0" width="1000" height="540" fill="url(#skyBg)" />

        {/* Distant decorative clouds */}
        <g fill="#ffffff" opacity="0.68">
          <ellipse cx="95" cy="115" rx="34" ry="15" />
          <circle cx="82" cy="108" r="16" />
          <circle cx="105" cy="105" r="18" />
          <ellipse cx="925" cy="65" rx="40" ry="16" />
          <circle cx="910" cy="56" r="18" />
          <circle cx="935" cy="54" r="20" />
        </g>

        {/* Far Mountains */}
        <path
          d="M440 420 L555 290 L655 375 L760 220 L925 360 L1000 330 L1000 450 L440 450 Z"
          fill="url(#mountainFar)"
          opacity="0.72"
        />

        {/* Main Mountain Peak */}
        <path
          d="M540 430 L745 200 L935 390 L1000 370 L1000 480 L540 480 Z"
          fill="url(#mountainMain)"
        />
        <path d="M745 200 L710 250 L740 245 L758 262 L785 242 Z" fill="#bfd0db" opacity="0.75" />
        <path d="M745 200 L768 275 L825 340 L738 300 Z" fill="rgba(255,255,255,0.14)" />

        {/* Rolling Green Hills on the right */}
        <path
          d="M360 440 Q520 385 670 415 Q820 445 1000 355 L1000 540 L360 540 Z"
          fill="url(#hillRight)"
        />
        <path d="M520 540 Q680 435 1000 420 L1000 540 Z" fill="#5cae50" />

        {/* Ocean / Sea across the left & bottom */}
        <path
          d="M0 398 Q170 385 340 400 Q490 418 585 462 Q630 495 575 540 L0 540 Z"
          fill="url(#seaGrad)"
        />
        <g className="animate-wave" stroke="rgba(255,255,255,0.42)" strokeWidth="2.5" fill="none" strokeLinecap="round">
          <path d="M35 445 Q65 439 95 445 T155 445" />
          <path d="M185 485 Q225 478 265 485 T345 485" />
          <path d="M275 425 Q310 419 345 425" />
        </g>

        {/* Winding Mountain River returning to the Sea */}
        <path
          d="M738 308 Q760 335 715 358 Q660 384 688 410 Q712 430 638 448 Q560 468 505 495 L430 492 Q505 448 585 432 Q645 418 625 395 Q604 370 672 346 Q715 330 722 308 Z"
          fill="url(#riverGrad)"
          stroke="#ffffff"
          strokeWidth="2"
          strokeOpacity="0.55"
        />
        <path d="M510 475 Q545 460 580 452" stroke="#e0f7ff" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.85" />
        <path d="M645 385 Q670 373 692 364" stroke="#e0f7ff" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.85" />

        {/* Trees & rocks along the valley */}
        <g>
          <circle cx="520" cy="405" r="18" fill="#3a863d" />
          <circle cx="536" cy="400" r="16" fill="#4aa04b" />
          <rect x="524" y="418" width="6" height="14" rx="2" fill="#6f4e37" />
          <circle cx="565" cy="410" r="14" fill="#4aa04b" />
          <rect x="562" y="420" width="5" height="12" rx="2" fill="#6f4e37" />

          <circle cx="888" cy="422" r="22" fill="#37813a" />
          <circle cx="910" cy="415" r="19" fill="#4da64c" />
          <rect x="896" y="436" width="7" height="16" rx="2" fill="#6f4e37" />
          <circle cx="944" cy="435" r="18" fill="#3d8f3f" />

          <ellipse cx="475" cy="492" rx="16" ry="9" fill="#6d7f8c" />
          <ellipse cx="496" cy="495" rx="10" ry="6" fill="#899aa6" />
          <ellipse cx="640" cy="442" rx="13" ry="7" fill="#6d7f8c" />
        </g>

        {/* Rising Steam Wisps (Hơi nước bốc lên từ biển - below A) */}
        <g stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" fill="none" opacity="0.85">
          <path className="animate-steam-1" d="M202 398 Q192 376 204 355 Q214 334 202 314" />
          <path className="animate-steam-2" d="M230 402 Q220 378 232 355 Q242 332 230 310" />
          <path className="animate-steam-1" d="M258 400 Q248 378 260 356 Q270 336 258 316" />
          <path className="animate-steam-2" d="M284 396 Q274 376 286 354 Q296 334 284 316" />
        </g>

        {/* Fluffy White Cloud (Mây trắng - below B) */}
        <g transform="translate(260, 128)" filter="drop-shadow(0px 6px 8px rgba(32, 92, 148, 0.16))">
          <path
            d="M28 74 C10 74 0 61 0 46 C0 32 11 20 26 19 C32 7 46 0 62 0 C82 0 99 12 104 29 C117 30 128 41 128 54 C128 66 117 74 102 74 Z"
            fill="#ffffff"
          />
          <path d="M20 71 C60 73 96 71 114 66" stroke="#dbeeff" strokeWidth="5" strokeLinecap="round" fill="none" />
        </g>

        {/* Dark Rain Cloud (Mây đen - below C) */}
        <g transform="translate(655, 132)" filter="drop-shadow(0px 8px 10px rgba(24, 42, 62, 0.25))">
          <path
            d="M32 78 C12 78 0 64 0 48 C0 33 12 21 28 20 C35 6 52 -2 71 0 C93 2 110 15 115 32 C131 33 144 45 144 59 C144 71 132 78 114 78 Z"
            fill="url(#darkCloudGrad)"
          />
          <path
            d="M16 64 Q45 73 128 66"
            stroke="#3a4550"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
            opacity="0.55"
          />
        </g>

        {/* Animated Raindrops falling from dark cloud */}
        <g fill="#38a6e8">
          <g className="animate-rain-1">
            <path d="M685 222 Q681 232 685 236 Q689 232 685 222 Z" />
            <path d="M715 232 Q711 242 715 246 Q719 242 715 232 Z" />
            <path d="M745 220 Q741 230 745 234 Q749 230 745 220 Z" />
            <path d="M775 230 Q771 240 775 244 Q779 240 775 230 Z" />
            <path d="M700 256 Q696 266 700 270 Q704 266 700 256 Z" />
            <path d="M730 264 Q726 274 730 278 Q734 274 730 264 Z" />
            <path d="M760 254 Q756 264 760 268 Q764 264 760 254 Z" />
          </g>
          <g className="animate-rain-2">
            <path d="M694 240 Q690 250 694 254 Q698 250 694 240 Z" />
            <path d="M726 244 Q722 254 726 258 Q730 254 726 244 Z" />
            <path d="M756 238 Q752 248 756 252 Q760 248 756 238 Z" />
            <path d="M784 248 Q780 258 784 262 Q788 258 784 248 Z" />
            <path d="M712 276 Q708 286 712 290 Q716 286 712 276 Z" />
            <path d="M746 280 Q742 290 746 294 Q750 290 746 280 Z" />
          </g>
        </g>

        {/* Cycle Directional Arrows (1 -> 2 -> 3 -> 4 -> 5) */}
        <g fill="none" stroke="url(#arrowBlue)" strokeWidth="6" strokeLinecap="round" markerEnd="url(#headBlue)">
          <path d="M342 408 Q312 380 294 348" />
          <path d="M198 232 Q202 190 232 158" />
          <path d="M388 122 Q522 52 670 112" />
          <path d="M785 198 Q806 232 800 268" />
          <path d="M742 406 Q655 462 552 474" />
        </g>

        {/* Closed-loop glowing pulse highlight when all 9/9 are solved */}
        {isSolved && (
          <g
            fill="none"
            stroke="#fbbf24"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="10 10"
            className="animate-cycle-flow"
            opacity="0.92"
          >
            <path d="M342 408 Q312 380 294 348" />
            <path d="M198 232 Q202 190 232 158" />
            <path d="M388 122 Q522 52 670 112" />
            <path d="M785 198 Q806 232 800 268" />
            <path d="M742 406 Q655 462 552 474" />
          </g>
        )}
      </svg>

      {/* Interactive Drop Zones anchored to diagram coordinates */}
      {CYCLE_SLOTS.map((slot) => {
        const placedCard = getCardById(placements[slot.id]);
        const checkState = checkResults?.[slot.id];
        const isGroupMatchForDrag = activeDragGroup === slot.group;
        const isGroupMatchForClick = selectedCardGroup === slot.group;
        const isHovered = hoveredSlotId === slot.id;
        const isInspected = inspectedSlotId === slot.id;

        const isNoun = slot.group === 'noun';

        let borderStyle = 'border-dashed border-sky-400/90 bg-white/88';
        if (placedCard) {
          borderStyle = 'border-solid border-sky-500 bg-white shadow-sm';
        }
        if (isGroupMatchForDrag || isGroupMatchForClick) {
          borderStyle = isHovered
            ? 'border-solid border-amber-500 bg-amber-50 ring-4 ring-amber-300/60 scale-105'
            : 'border-dashed border-amber-500 bg-white/95 ring-2 ring-amber-300/50';
        }
        if (checkState === 'correct') {
          borderStyle = 'border-solid border-emerald-500 bg-emerald-50/95 ring-2 ring-emerald-300/60';
        } else if (checkState === 'wrong') {
          borderStyle = 'border-solid border-rose-500 bg-rose-50/95 ring-2 ring-rose-300/60';
        } else if (checkState === 'empty') {
          borderStyle = 'border-dashed border-amber-500 bg-amber-50/95 ring-2 ring-amber-300/60';
        }

        if (isInspected) {
          borderStyle += ' ring-4 ring-sky-400/70';
        }

        return (
          <div
            key={slot.id}
            style={{
              left: `${slot.xPercent}%`,
              top: `${slot.yPercent}%`,
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex items-center gap-[0.5cqw]"
          >
            {!isNoun && (
              <span
                className="font-display font-bold text-[#10385e] drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)] shrink-0"
                style={{ fontSize: 'clamp(12px, 1.8cqw, 18px)' }}
              >
                {slot.displayLabel}
              </span>
            )}

            <button
              ref={(el) => registerSlotRef(slot.id, el)}
              type="button"
              onClick={() => onSlotClick(slot)}
              onPointerDown={(e) => {
                if (placedCard && checkState !== 'correct') {
                  onCardPointerDownInSlot(e, placedCard.id, slot.id);
                }
              }}
              aria-label={`Ô ${slot.displayLabel}${placedCard ? `, đang chứa thẻ ${placedCard.label}` : ', trống'}`}
              style={{
                width: isNoun ? 'clamp(92px, 15.2cqw, 152px)' : 'clamp(84px, 14cqw, 144px)',
                minHeight: isNoun ? 'clamp(34px, 5.2cqw, 50px)' : 'clamp(30px, 4.3cqw, 42px)',
                fontSize: 'clamp(11px, 1.5cqw, 14.5px)',
              }}
              className={`relative rounded-xl border-2 px-2 py-1 flex items-center justify-center text-center font-bold transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 touch-none ${borderStyle}`}
            >
              {isNoun && (
                <span
                  style={{
                    backgroundColor: slot.badgeColor ?? '#0284c7',
                    fontSize: 'clamp(10px, 1.3cqw, 13.5px)',
                  }}
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-md text-white font-display font-bold leading-none shadow-sm"
                >
                  {slot.displayLabel}
                </span>
              )}

              {placedCard ? (
                <span className="text-slate-800 leading-tight px-0.5 truncate max-w-full">
                  {placedCard.label}
                </span>
              ) : (
                <span className="text-slate-400/85 text-[0.82em] font-semibold">
                  {selectedCardId && isGroupMatchForClick ? 'Chạm để đặt' : 'Thả thẻ'}
                </span>
              )}

              {checkState === 'correct' && (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 ml-1" aria-label="Đúng" />
              )}
              {checkState === 'wrong' && (
                <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0 ml-1" aria-label="Chưa đúng" />
              )}
            </button>
          </div>
        );
      })}

      {/* Giọt Nước Mascot anchored in Bottom-Left of Landscape (matching reference image) */}
      <div className="absolute bottom-1.5 left-2 z-20">
        <WaterDropletMascot mood={mascotMood} message={mascotMsg} />
      </div>

      {/* Dismissible Feedback Popover in Open Center Sky (keeps 100dvh intact!) */}
      {checkResults && showFeedbackCard && (
        <div
          role="region"
          aria-live="polite"
          aria-label="Phản hồi kết quả"
          className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 z-30 w-[min(92%,340px)] bg-white/96 backdrop-blur-md rounded-2xl border-2 border-sky-300 shadow-xl p-3 flex flex-col gap-2 animate-pop-in"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wide text-sky-800">
              Kiểm tra chi tiết
            </span>
            <div className="flex items-center gap-1.5">
              {wrongCount > 0 && (
                <button
                  type="button"
                  onClick={onClearWrongSlots}
                  className="h-6 px-2 rounded-md bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Eraser className="w-3 h-3" aria-hidden="true" />
                  <span>Gỡ ô sai</span>
                </button>
              )}
              <button
                type="button"
                onClick={onCloseFeedbackCard}
                aria-label="Đóng bảng giải thích"
                className="w-6 h-6 rounded-full hover:bg-slate-100 text-slate-500 flex items-center justify-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Slot quick selector pills */}
          <div className="flex flex-wrap gap-1">
            {CYCLE_SLOTS.map((slot) => {
              const status = checkResults[slot.id];
              const active = inspectedSlotId === slot.id;
              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => onSlotClick(slot)}
                  className={`h-6 px-1.5 rounded-md text-[11px] font-extrabold flex items-center gap-0.5 border cursor-pointer transition-all ${
                    status === 'correct'
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                      : status === 'wrong'
                        ? 'bg-rose-50 border-rose-300 text-rose-800'
                        : 'bg-amber-50 border-amber-300 text-amber-800'
                  } ${active ? 'ring-2 ring-sky-500' : ''}`}
                >
                  {status === 'correct' && <CheckCircle2 className="w-3 h-3" />}
                  {status === 'wrong' && <XCircle className="w-3 h-3" />}
                  {status === 'empty' && <HelpCircle className="w-3 h-3" />}
                  <span>{slot.displayLabel}</span>
                </button>
              );
            })}
          </div>

          {inspectedSlot && inspectedExplanation && (
            <div
              className={`rounded-xl px-2.5 py-2 text-[12px] font-semibold leading-snug border ${
                inspectedStatus === 'correct'
                  ? 'bg-emerald-50/75 border-emerald-200 text-emerald-950'
                  : inspectedStatus === 'wrong'
                    ? 'bg-rose-50/75 border-rose-200 text-rose-950'
                    : 'bg-amber-50/75 border-amber-200 text-amber-950'
              }`}
            >
              <p>
                <strong className="font-extrabold">
                  Ô {inspectedSlot.displayLabel}
                  {inspectedPlacedCard ? ` (${inspectedPlacedCard.label})` : ''}:{' '}
                </strong>
                {inspectedExplanation}
              </p>
              {inspectedStatus === 'wrong' && inspectedPlacedCard && (
                <button
                  type="button"
                  onClick={() => onReturnSlotCard(inspectedSlot.id)}
                  className="mt-1 text-[11px] font-extrabold text-rose-700 hover:text-rose-900 underline underline-offset-2 cursor-pointer"
                >
                  Trả thẻ về khay
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
