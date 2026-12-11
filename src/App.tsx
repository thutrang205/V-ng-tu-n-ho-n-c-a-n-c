import React, { useCallback, useEffect, useRef, useState } from 'react';
import { HelpCircle, Star, Volume2, VolumeX, X } from 'lucide-react';
import {
  CardId,
  CYCLE_SLOTS,
  CycleCard,
  CycleSlot,
  getCardById,
  getSlotById,
  loadSavedProgress,
  saveProgress,
  SlotGroup,
  SlotId,
} from './data/waterCycleData';
import { MissionPanel } from './components/MissionPanel';
import { MascotMood } from './components/WaterDropletMascot';
import { NatureDiagram, SlotCheckStatus } from './components/NatureDiagram';
import { CardTray } from './components/CardTray';
import { CelebrationOverlay } from './components/CelebrationOverlay';
import {
  playCelebrationSound,
  playDropSound,
  playGentleNudgeSound,
} from './utils/soundEffects';

interface DragState {
  card: CycleCard;
  fromSlotId: SlotId | null;
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  active: boolean;
}

const DEFAULT_MASCOT_MSG = 'Cùng tớ hoàn thành sơ đồ nhé!';

export default function App() {
  const initialProgress = useRef(loadSavedProgress());

  const [placements, setPlacements] = useState<Partial<Record<SlotId, CardId>>>(
    initialProgress.current.placements
  );
  const [attempts, setAttempts] = useState<number>(initialProgress.current.attempts);
  const [bestScore, setBestScore] = useState<number>(initialProgress.current.bestScore);
  const [completedOnce, setCompletedOnce] = useState<boolean>(
    initialProgress.current.completedOnce
  );

  const [checkResults, setCheckResults] = useState<Partial<Record<SlotId, SlotCheckStatus>> | null>(
    null
  );
  const [inspectedSlotId, setInspectedSlotId] = useState<SlotId | null>(null);
  const [showFeedbackCard, setShowFeedbackCard] = useState<boolean>(false);
  const [selectedCardId, setSelectedCardId] = useState<CardId | null>(null);
  const [showCelebration, setShowCelebration] = useState<boolean>(false);
  const [showHelpModal, setShowHelpModal] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const [mascotMood, setMascotMood] = useState<MascotMood>('idle');
  const [mascotMsg, setMascotMsg] = useState<string>(DEFAULT_MASCOT_MSG);

  const [dragState, setDragState] = useState<DragState | null>(null);
  const [hoveredSlotId, setHoveredSlotId] = useState<SlotId | null>(null);

  const slotRefs = useRef<Partial<Record<SlotId, HTMLButtonElement | null>>>({});
  const trayRef = useRef<HTMLDivElement | null>(null);
  const suppressNextClickRef = useRef<boolean>(false);

  const registerSlotRef = useCallback((slotId: SlotId, el: HTMLButtonElement | null) => {
    slotRefs.current[slotId] = el;
  }, []);

  useEffect(() => {
    saveProgress({
      placements,
      attempts,
      bestScore,
      completedOnce,
    });
  }, [placements, attempts, bestScore, completedOnce]);

  const placedCount = Object.values(placements).filter(Boolean).length;
  const isSolved =
    checkResults !== null &&
    CYCLE_SLOTS.every((slot) => checkResults[slot.id] === 'correct');

  const totalPoints = bestScore * 10 + (completedOnce ? 30 : 0);
  const selectedCard = getCardById(selectedCardId ?? undefined);

  const applyCardPlacement = useCallback(
    (card: CycleCard, targetSlot: CycleSlot, fromSlotId: SlotId | null) => {
      if (targetSlot.group !== card.group) {
        playGentleNudgeSound(soundEnabled);
        setMascotMood('thinking');
        setMascotMsg(
          `Thẻ "${card.label}" thuộc nhóm ${
            card.group === 'noun' ? 'ô chữ A–D' : 'ô số (1)–(5)'
          } cậu nhé!`
        );
        return;
      }

      if (checkResults?.[targetSlot.id] === 'correct') {
        setMascotMood('happy');
        setMascotMsg(`Ô ${targetSlot.displayLabel} cậu đã làm đúng rồi!`);
        return;
      }

      playDropSound(soundEnabled);

      setPlacements((prev) => {
        const next = { ...prev };
        const displacedCardId = next[targetSlot.id];

        if (fromSlotId) {
          if (fromSlotId === targetSlot.id) return prev;
          if (displacedCardId) {
            next[fromSlotId] = displacedCardId;
          } else {
            delete next[fromSlotId];
          }
        }
        next[targetSlot.id] = card.id;
        return next;
      });

      setCheckResults((prev) => {
        if (!prev) return null;
        const next = { ...prev };
        delete next[targetSlot.id];
        if (fromSlotId) delete next[fromSlotId];
        return next;
      });

      setSelectedCardId(null);
      setInspectedSlotId(null);
      setMascotMood('happy');
      setMascotMsg(`Tuyệt! Cậu vừa đặt "${card.label}" vào ô ${targetSlot.displayLabel}.`);
    },
    [checkResults, soundEnabled]
  );

  const returnSlotCardToTray = useCallback(
    (slotId: SlotId) => {
      playDropSound(soundEnabled);
      setPlacements((prev) => {
        if (!prev[slotId]) return prev;
        const next = { ...prev };
        delete next[slotId];
        return next;
      });
      setCheckResults((prev) => {
        if (!prev) return null;
        const next = { ...prev };
        delete next[slotId];
        return next;
      });
      setInspectedSlotId(null);
      setMascotMood('idle');
      setMascotMsg('Tớ trả thẻ về khay rồi. Cậu chọn thẻ khác nhé!');
    },
    [soundEnabled]
  );

  const findHoveredSlot = useCallback(
    (clientX: number, clientY: number, group: SlotGroup): SlotId | null => {
      const margin = 12;
      for (const slot of CYCLE_SLOTS) {
        if (slot.group !== group) continue;
        const el = slotRefs.current[slot.id];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (
          clientX >= rect.left - margin &&
          clientX <= rect.right + margin &&
          clientY >= rect.top - margin &&
          clientY <= rect.bottom + margin
        ) {
          return slot.id;
        }
      }
      return null;
    },
    []
  );

  useEffect(() => {
    if (!dragState) return;

    const handlePointerMove = (e: PointerEvent) => {
      const dx = e.clientX - dragState.startX;
      const dy = e.clientY - dragState.startY;
      const movedEnough = dragState.active || Math.hypot(dx, dy) > 6;

      if (movedEnough) {
        suppressNextClickRef.current = true;
        const hitSlot = findHoveredSlot(e.clientX, e.clientY, dragState.card.group);
        setHoveredSlotId(hitSlot);
      }

      setDragState((prev) =>
        prev
          ? {
              ...prev,
              currentX: e.clientX,
              currentY: e.clientY,
              active: movedEnough,
            }
          : null
      );
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (dragState.active) {
        const hitSlotId = findHoveredSlot(e.clientX, e.clientY, dragState.card.group);
        if (hitSlotId) {
          const targetSlot = getSlotById(hitSlotId);
          if (targetSlot) {
            applyCardPlacement(dragState.card, targetSlot, dragState.fromSlotId);
          }
        } else if (dragState.fromSlotId && trayRef.current) {
          const trayRect = trayRef.current.getBoundingClientRect();
          if (
            e.clientX >= trayRect.left &&
            e.clientX <= trayRect.right &&
            e.clientY >= trayRect.top &&
            e.clientY <= trayRect.bottom
          ) {
            returnSlotCardToTray(dragState.fromSlotId);
          }
        }
        setTimeout(() => {
          suppressNextClickRef.current = false;
        }, 50);
      }

      setDragState(null);
      setHoveredSlotId(null);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [dragState, findHoveredSlot, applyCardPlacement, returnSlotCardToTray]);

  const handleCardPointerDownFromTray = (e: React.PointerEvent, card: CycleCard) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    suppressNextClickRef.current = false;
    setDragState({
      card,
      fromSlotId: null,
      startX: e.clientX,
      startY: e.clientY,
      currentX: e.clientX,
      currentY: e.clientY,
      active: false,
    });
  };

  const handleCardPointerDownInSlot = (
    e: React.PointerEvent,
    cardId: CardId,
    fromSlotId: SlotId
  ) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const card = getCardById(cardId);
    if (!card) return;
    suppressNextClickRef.current = false;
    setDragState({
      card,
      fromSlotId,
      startX: e.clientX,
      startY: e.clientY,
      currentX: e.clientX,
      currentY: e.clientY,
      active: false,
    });
  };

  const handleCardClickInTray = (card: CycleCard) => {
    if (suppressNextClickRef.current) return;
    if (selectedCardId === card.id) {
      setSelectedCardId(null);
      setMascotMood('idle');
      setMascotMsg(DEFAULT_MASCOT_MSG);
    } else {
      setSelectedCardId(card.id);
      setMascotMood('happy');
      setMascotMsg(
        `Cậu chọn "${card.label}" rồi! Chạm vào ô ${
          card.group === 'noun' ? 'A–D' : '(1)–(5)'
        } để đặt nhé.`
      );
    }
  };

  const handleSlotClick = (slot: CycleSlot) => {
    if (suppressNextClickRef.current) return;

    if (selectedCard) {
      applyCardPlacement(selectedCard, slot, null);
      return;
    }

    if (checkResults && checkResults[slot.id]) {
      setInspectedSlotId(slot.id);
      setShowFeedbackCard(true);
      const status = checkResults[slot.id];
      if (status === 'correct') {
        setMascotMood('happy');
        setMascotMsg(slot.correctExplanation);
      } else if (status === 'wrong') {
        const placedId = placements[slot.id];
        const specificMsg =
          (placedId && slot.wrongCardFeedback[placedId]) ||
          `Ô ${slot.displayLabel} chưa khớp lắm cậu ơi!`;
        setMascotMood('encouraging');
        setMascotMsg(specificMsg);
      } else {
        setMascotMood('thinking');
        setMascotMsg(`Cậu chưa đặt thẻ vào ô ${slot.displayLabel} nè.`);
      }
      return;
    }

    if (placements[slot.id]) {
      returnSlotCardToTray(slot.id);
    } else {
      setMascotMood('thinking');
      setMascotMsg(`Ô ${slot.displayLabel}: ${slot.slotClue}`);
    }
  };

  const handleSubmit = () => {
    if (isSolved) {
      setShowCelebration(true);
      return;
    }

    const results: Partial<Record<SlotId, SlotCheckStatus>> = {};
    let correctCount = 0;
    let firstIssueSlot: CycleSlot | null = null;

    for (const slot of CYCLE_SLOTS) {
      const placedId = placements[slot.id];
      if (!placedId) {
        results[slot.id] = 'empty';
        if (!firstIssueSlot) firstIssueSlot = slot;
      } else if (placedId === slot.correctCardId) {
        results[slot.id] = 'correct';
        correctCount += 1;
      } else {
        results[slot.id] = 'wrong';
        if (!firstIssueSlot) firstIssueSlot = slot;
      }
    }

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    setBestScore((prev) => Math.max(prev, correctCount));
    setCheckResults(results);
    setSelectedCardId(null);

    if (correctCount === CYCLE_SLOTS.length) {
      playCelebrationSound(soundEnabled);
      setCompletedOnce(true);
      setInspectedSlotId(null);
      setShowFeedbackCard(false);
      setMascotMood('celebrating');
      setMascotMsg('Hoan hô! Cậu ghép đúng hết 9/9 ô rồi!');
      setShowCelebration(true);
    } else if (firstIssueSlot) {
      playGentleNudgeSound(soundEnabled);
      setInspectedSlotId(firstIssueSlot.id);
      setShowFeedbackCard(true);
      setMascotMood('encouraging');

      if (correctCount === 0 && placedCount === 0) {
        setMascotMsg('Cậu kéo các thẻ ở dưới lên sơ đồ rồi hãy gửi kết quả nhé!');
      } else {
        setMascotMsg(
          `Cậu đúng ${correctCount}/9 ô rồi! Xem gợi ý ở ô ${firstIssueSlot.displayLabel} nhé.`
        );
      }
    }
  };

  const handleClearWrongSlots = () => {
    if (!checkResults) return;
    playDropSound(soundEnabled);
    setPlacements((prev) => {
      const next = { ...prev };
      for (const slot of CYCLE_SLOTS) {
        if (checkResults[slot.id] === 'wrong') {
          delete next[slot.id];
        }
      }
      return next;
    });
    setCheckResults((prev) => {
      if (!prev) return null;
      const next = { ...prev };
      for (const slot of CYCLE_SLOTS) {
        if (next[slot.id] !== 'correct') {
          delete next[slot.id];
        }
      }
      return next;
    });
    setInspectedSlotId(null);
    setShowFeedbackCard(false);
    setMascotMood('encouraging');
    setMascotMsg('Tớ gỡ các ô chưa đúng rồi, cậu thử ghép lại nhé!');
  };

  const handleReset = () => {
    playDropSound(soundEnabled);
    setPlacements({});
    setCheckResults(null);
    setInspectedSlotId(null);
    setShowFeedbackCard(false);
    setSelectedCardId(null);
    setShowCelebration(false);
    setMascotMood('idle');
    setMascotMsg(DEFAULT_MASCOT_MSG);
  };

  const handleRequestHint = (stepIndex: number) => {
    setMascotMood('thinking');
    setMascotMsg(`Tớ mở gợi ý bước ${stepIndex} bên trái rồi, cậu xem nhé!`);
  };

  return (
    <div className="min-h-screen lg:h-[100dvh] w-full bg-gradient-to-b from-[#d8f0ff] via-[#e9f5fd] to-[#f4efe0] lg:overflow-hidden flex flex-col">
      {/* Top Header Bar (Matching Reference: Sun + WATER EXPLORERS | Title | Score + Help + Sound) */}
      <header className="shrink-0 bg-gradient-to-b from-[#7fc8f8] via-[#a7dbfb] to-[#cbeafd] border-b border-sky-300/70 px-3 sm:px-6 py-2 flex items-center justify-between gap-3">
        {/* Left: Smiling Sun + Water Explorers Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0" aria-hidden="true">
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              <g className="animate-sun-rays">
                {Array.from({ length: 12 }).map((_, i) => (
                  <line
                    key={i}
                    x1="50"
                    y1="6"
                    x2="50"
                    y2="16"
                    stroke="#fbbf24"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    transform={`rotate(${i * 30} 50 50)`}
                  />
                ))}
              </g>
              <circle cx="50" cy="50" r="28" fill="#fde047" stroke="#f59e0b" strokeWidth="2.5" />
              <circle cx="40" cy="46" r="3" fill="#78350f" />
              <circle cx="60" cy="46" r="3" fill="#78350f" />
              <ellipse cx="35" cy="52" rx="4" ry="2.2" fill="#fb923c" opacity="0.65" />
              <ellipse cx="65" cy="52" rx="4" ry="2.2" fill="#fb923c" opacity="0.65" />
              <path
                d="M42 54 Q50 62 58 54"
                fill="none"
                stroke="#78350f"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-display text-sm sm:text-base font-extrabold tracking-wide text-[#0f5b99] drop-shadow-[0_1px_0_#ffffff]">
              WATER
            </span>
            <span className="font-display text-sm sm:text-base font-extrabold tracking-wide text-[#d97706] drop-shadow-[0_1px_0_#ffffff]">
              EXPLORERS
            </span>
          </div>
        </div>

        {/* Center: Main Title */}
        <h1 className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-wide text-[#1366b2] title-stroke text-center leading-tight truncate">
          VÒNG TUẦN HOÀN CỦA NƯỚC
        </h1>

        {/* Right: Score + Guide + Sound Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div
            title="Điểm tích lũy của cậu"
            className="h-9 px-2.5 sm:px-3 rounded-full bg-white/90 border border-sky-200 shadow-xs flex items-center gap-1.5 font-display font-extrabold text-sm text-slate-800 tabular-nums"
          >
            <Star className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" aria-hidden="true" />
            <span>{totalPoints}</span>
          </div>

          <button
            type="button"
            onClick={() => setShowHelpModal(true)}
            aria-label="Hướng dẫn cách chơi"
            className="w-9 h-9 rounded-full bg-white/90 hover:bg-white border border-sky-200 shadow-xs flex items-center justify-center text-sky-700 transition-colors cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setSoundEnabled((v) => !v)}
            aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            className="w-9 h-9 rounded-full bg-white/90 hover:bg-white border border-sky-200 shadow-xs flex items-center justify-center text-sky-700 transition-colors cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main 2-Column Content Area (Fits inside remaining 100dvh on desktop) */}
      <main className="flex-1 min-h-0 w-full max-w-[1440px] mx-auto p-2.5 sm:p-3.5 flex flex-col lg:flex-row gap-3">
        {/* Left Sidebar: Nhiệm vụ + 1 + 2 + Gợi ý + Submit/Làm lại */}
        <div className="w-full lg:w-[295px] xl:w-[320px] shrink-0 lg:h-full min-h-0">
          <MissionPanel
            isSolved={isSolved}
            placedCount={placedCount}
            onSubmit={handleSubmit}
            onReset={handleReset}
            onRequestHint={handleRequestHint}
          />
        </div>

        {/* Right Stage: Interactive Nature Diagram (Top) + 2-Row Card Tray (Bottom) */}
        <div className="flex-1 min-w-0 min-h-0 flex flex-col gap-2.5">
          {/* Interactive Diagram */}
          <div className="flex-1 min-h-[290px] sm:min-h-[340px] lg:min-h-0 w-full overflow-x-auto lg:overflow-hidden rounded-2xl">
            <div className="min-w-[540px] sm:min-w-0 w-full h-full">
              <NatureDiagram
                placements={placements}
                checkResults={checkResults}
                isSolved={isSolved}
                activeDragGroup={dragState?.active ? dragState.card.group : null}
                hoveredSlotId={hoveredSlotId}
                selectedCardId={selectedCardId}
                selectedCardGroup={selectedCard?.group ?? null}
                inspectedSlotId={inspectedSlotId}
                showFeedbackCard={showFeedbackCard}
                mascotMood={mascotMood}
                mascotMsg={mascotMsg}
                onSlotClick={handleSlotClick}
                onCardPointerDownInSlot={handleCardPointerDownInSlot}
                registerSlotRef={registerSlotRef}
                onCloseFeedbackCard={() => setShowFeedbackCard(false)}
                onClearWrongSlots={handleClearWrongSlots}
                onReturnSlotCard={returnSlotCardToTray}
              />
            </div>
          </div>

          {/* 2-Row Card Tray right below diagram */}
          <CardTray
            placements={placements}
            selectedCardId={selectedCardId}
            draggingCardId={dragState?.active ? dragState.card.id : null}
            onCardPointerDown={handleCardPointerDownFromTray}
            onCardClick={handleCardClickInTray}
            trayRef={trayRef}
          />
        </div>
      </main>

      {/* Floating Drag Ghost */}
      {dragState?.active && (
        <div
          style={{
            left: dragState.currentX,
            top: dragState.currentY,
            transform: 'translate(-50%, -50%) scale(1.06)',
          }}
          className="fixed z-50 pointer-events-none px-3.5 py-1.5 rounded-xl bg-white border-2 border-amber-500 shadow-xl font-bold text-sm text-slate-900 whitespace-nowrap"
        >
          {dragState.card.label}
        </div>
      )}

      {/* Quick Guide Modal */}
      {showHelpModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="help-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-sky-950/40 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl bg-white border-2 border-sky-200 shadow-xl p-5 flex flex-col gap-3 animate-pop-in">
            <div className="flex items-center justify-between">
              <h2 id="help-title" className="font-display text-lg font-extrabold text-sky-900">
                Cách chơi cùng Giọt Nước
              </h2>
              <button
                type="button"
                onClick={() => setShowHelpModal(false)}
                aria-label="Đóng hướng dẫn"
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ul className="text-sm text-slate-700 leading-relaxed flex flex-col gap-2 list-disc list-inside">
              <li>
                Kéo thẻ từ khay màu xanh dương vào đúng các ô chữ <strong>A, B, C, D</strong>.
              </li>
              <li>
                Kéo thẻ từ khay màu xanh lá vào đúng các ô số{' '}
                <strong>(1), (2), (3), (4), (5)</strong>.
              </li>
              <li>
                Trên điện thoại hoặc máy tính bảng, cậu có thể kéo trực tiếp hoặc chạm chọn thẻ rồi
                chạm vào ô muốn đặt.
              </li>
              <li>
                Nhấn <strong>Gửi kết quả</strong> để tớ kiểm tra và giải thích từng ô cho cậu nhé!
              </li>
            </ul>
            <button
              type="button"
              onClick={() => setShowHelpModal(false)}
              className="self-end h-9 px-4 rounded-xl bg-[#1677d2] text-white font-bold text-sm cursor-pointer"
            >
              Đã hiểu rồi!
            </button>
          </div>
        </div>
      )}

      {/* Celebration Summary Modal */}
      {showCelebration && (
        <CelebrationOverlay
          attempts={attempts}
          onClose={() => setShowCelebration(false)}
          onReset={handleReset}
        />
      )}
    </div>
  );
}
