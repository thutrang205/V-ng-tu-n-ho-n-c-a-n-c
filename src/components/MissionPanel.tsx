import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, ClipboardCheck, Lightbulb, RotateCcw } from 'lucide-react';
import { STEP_HINTS } from '../data/waterCycleData';

interface MissionPanelProps {
  isSolved: boolean;
  placedCount: number;
  onSubmit: () => void;
  onReset: () => void;
  onRequestHint?: (stepIndex: number) => void;
}

export const MissionPanel: React.FC<MissionPanelProps> = ({
  isSolved,
  placedCount,
  onSubmit,
  onReset,
  onRequestHint,
}) => {
  const [hintsOpen, setHintsOpen] = useState(false);
  const [revealedCount, setRevealedCount] = useState(1);

  const handleToggleHints = () => {
    const next = !hintsOpen;
    setHintsOpen(next);
    if (next && onRequestHint) {
      onRequestHint(revealedCount);
    }
  };

  const handleNextHint = () => {
    const nextCount = Math.min(STEP_HINTS.length, revealedCount + 1);
    setRevealedCount(nextCount);
    if (onRequestHint) {
      onRequestHint(nextCount);
    }
  };

  return (
    <aside
      aria-label="Nhiệm vụ học tập"
      className="h-full bg-[#fcfaf2] rounded-2xl border border-[#e6dec8] shadow-sm p-3.5 sm:p-4 flex flex-col justify-between gap-2.5"
    >
      <div className="flex flex-col gap-2.5 overflow-y-auto pr-0.5">
        {/* Header: Clipboard + Nhiệm vụ */}
        <div className="flex items-start gap-2.5 pb-2 border-b border-[#ede6d4]">
          <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center shrink-0 text-sky-700">
            <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
          </div>
          <p className="text-[13.5px] leading-snug text-slate-800">
            <strong className="font-extrabold text-slate-900">Nhiệm vụ:</strong>
            <br />
            Kéo thả các thẻ vào vị trí thích hợp theo sơ đồ vòng tuần hoàn của nước.
          </p>
        </div>

        {/* Item 1 */}
        <div className="flex items-start gap-2">
          <span className="w-5 h-5 rounded-full bg-[#1e6eb8] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
            1
          </span>
          <p className="text-[12.5px] sm:text-[13px] leading-relaxed text-slate-700">
            Từ nào trong các từ:{' '}
            <strong className="font-extrabold text-[#b45309]">
              hơi nước, mây đen, mây trắng, giọt mưa
            </strong>{' '}
            phù hợp với ô chữ A, B, C, D?
          </p>
        </div>

        {/* Item 2 */}
        <div className="flex items-start gap-2">
          <span className="w-5 h-5 rounded-full bg-[#2f7d47] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
            2
          </span>
          <p className="text-[12.5px] sm:text-[13px] leading-relaxed text-slate-700">
            Từ nào trong các từ in đậm:{' '}
            <strong className="font-extrabold text-[#166534]">
              bay hơi, ngưng tụ, tiếp tục ngưng tụ, mưa, trở về
            </strong>{' '}
            phù hợp với các số (1), (2), (3), (4), (5)?
          </p>
        </div>

        {/* Hint Box */}
        <div className="rounded-xl bg-[#fef6da] border border-[#f2dc9b] p-2.5 flex flex-col gap-1.5">
          <div className="flex items-start justify-between gap-1.5">
            <div className="flex items-start gap-1.5">
              <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-[12.5px] leading-snug text-amber-950">
                <strong className="font-extrabold">Gợi ý:</strong> Quan sát hình và chọn thẻ cho
                đúng nhé!
              </p>
            </div>
            <button
              type="button"
              onClick={handleToggleHints}
              className="text-[11px] font-bold text-amber-800 hover:text-amber-950 flex items-center gap-0.5 shrink-0 px-1.5 py-0.5 rounded-md hover:bg-amber-200/50 transition-colors cursor-pointer whitespace-nowrap"
            >
              {hintsOpen ? 'Ẩn' : 'Thêm'}
              {hintsOpen ? (
                <ChevronUp className="w-3 h-3" />
              ) : (
                <ChevronDown className="w-3 h-3" />
              )}
            </button>
          </div>

          {hintsOpen && (
            <div className="pt-1.5 border-t border-amber-300/60 flex flex-col gap-1 animate-pop-in">
              {STEP_HINTS.slice(0, revealedCount).map((hint, idx) => (
                <p key={idx} className="text-[11.5px] leading-snug text-amber-950">
                  {hint}
                </p>
              ))}
              {revealedCount < STEP_HINTS.length && (
                <button
                  type="button"
                  onClick={handleNextHint}
                  className="self-start text-[11.5px] font-extrabold text-sky-700 hover:text-sky-900 underline underline-offset-2 cursor-pointer"
                >
                  Xem bước {revealedCount + 1}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Action Buttons (Matching Reference Image Bottom-Left) */}
      <div className="pt-2 border-t border-[#ede6d4] flex flex-col gap-2 shrink-0">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onSubmit}
            className="flex-1 h-10 px-3.5 rounded-full bg-gradient-to-b from-[#2f94ea] to-[#146ac0] hover:from-[#2687dc] hover:to-[#0f5ba8] active:scale-[0.98] text-white font-extrabold text-[13.5px] shadow-[0_3px_0_#0f4d8a] flex items-center justify-center gap-1.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 whitespace-nowrap"
          >
            <span>{isSolved ? 'Xem tổng kết' : 'Gửi kết quả'}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onReset}
            className="h-10 px-3.5 rounded-full bg-[#fdf8ea] hover:bg-[#f7edd2] active:scale-[0.98] border border-[#ddd1b3] text-slate-700 font-bold text-[13px] flex items-center justify-center gap-1 shadow-[0_2px_0_#ded4b8] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Làm lại</span>
          </button>
        </div>

        <p className="text-[11.5px] font-bold text-slate-500 text-center tabular-nums">
          Đã điền {placedCount}/9 ô trên sơ đồ
        </p>
      </div>
    </aside>
  );
};
