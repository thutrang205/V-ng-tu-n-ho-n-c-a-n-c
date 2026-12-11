import React from 'react';
import { Award, RotateCcw, X } from 'lucide-react';

interface CelebrationOverlayProps {
  attempts: number;
  onClose: () => void;
  onReset: () => void;
}

const CONFETTI_PIECES = [
  { left: '8%', delay: '0s', color: '#38bdf8' },
  { left: '18%', delay: '0.2s', color: '#fbbf24' },
  { left: '28%', delay: '0.4s', color: '#34d399' },
  { left: '42%', delay: '0.1s', color: '#60a5fa' },
  { left: '56%', delay: '0.35s', color: '#f472b6' },
  { left: '68%', delay: '0.15s', color: '#38bdf8' },
  { left: '79%', delay: '0.3s', color: '#fbbf24' },
  { left: '90%', delay: '0.05s', color: '#34d399' },
];

export const CelebrationOverlay: React.FC<CelebrationOverlayProps> = ({
  attempts,
  onClose,
  onReset,
}) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="celebration-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-sky-950/45 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-lg rounded-3xl bg-white border-2 border-sky-200 shadow-2xl overflow-hidden animate-pop-in">
        {/* Gentle confetti ribbons */}
        <div className="absolute inset-x-0 top-0 h-28 pointer-events-none overflow-hidden" aria-hidden="true">
          {CONFETTI_PIECES.map((piece, idx) => (
            <span
              key={idx}
              style={{
                left: piece.left,
                backgroundColor: piece.color,
                animation: `confettiFall 2.2s ease-out ${piece.delay} infinite`,
              }}
              className="absolute top-0 w-2.5 h-4 rounded-xs opacity-80"
            />
          ))}
        </div>

        {/* Header */}
        <div className="bg-gradient-to-r from-sky-500 to-cyan-500 px-6 py-5 text-white relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ chúc mừng"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
              <Award className="w-7 h-7 text-amber-200" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-sky-100">
                Water Explorers
              </p>
              <h2 id="celebration-title" className="font-display text-2xl font-extrabold leading-tight">
                Hoan hô cậu! Đúng cả 9/9 ô!
              </h2>
            </div>
          </div>
        </div>

        {/* Body: Short Grade-4 Summary in "tớ – cậu" voice */}
        <div className="p-6 flex flex-col gap-4">
          <p className="text-sm sm:text-[15px] font-semibold text-slate-700 leading-relaxed">
            Giỏi quá cậu ơi! Chỉ sau{' '}
            <span className="font-extrabold text-sky-700 tabular-nums">{attempts}</span> lượt kiểm
            tra, cậu đã cùng tớ ghép hoàn chỉnh toàn bộ sơ đồ{' '}
            <strong className="text-slate-900">Vòng tuần hoàn của nước</strong> rồi đấy!
          </p>

          <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 flex flex-col gap-2">
            <h3 className="font-display text-base font-extrabold text-sky-900">
              Tớ tóm tắt nhanh hành trình của nước cùng cậu nhé:
            </h3>
            <ol className="text-[13.5px] leading-relaxed text-slate-700 flex flex-col gap-1.5 list-decimal list-inside">
              <li>
                Nước ở biển, sông, hồ được mặt trời sưởi ấm nên <strong>bay hơi</strong> thành{' '}
                <strong>hơi nước</strong> bay lên cao.
              </li>
              <li>
                Lên cao gặp lạnh, hơi nước <strong>ngưng tụ</strong> thành các hạt nước nhỏ tạo nên{' '}
                <strong>mây trắng</strong>.
              </li>
              <li>
                Các đám mây <strong>tiếp tục ngưng tụ</strong> thêm nhiều nước, dày và nặng dần thành{' '}
                <strong>mây đen</strong>.
              </li>
              <li>
                Nước nặng quá sẽ rơi xuống đất thành những <strong>giọt mưa</strong> trong quá trình{' '}
                <strong>mưa</strong>.
              </li>
              <li>
                Cuối cùng, nước mưa chảy theo suối, sông để <strong>trở về</strong> biển và bắt đầu
                một vòng tuần hoàn mới không ngừng nghỉ!
              </li>
            </ol>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="h-11 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-bold text-sm transition-colors cursor-pointer"
            >
              Xem lại sơ đồ
            </button>
            <button
              type="button"
              onClick={onReset}
              className="h-11 px-5 rounded-xl bg-[#1677d2] hover:bg-[#1262b0] text-white font-extrabold text-sm flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Làm lại từ đầu</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
