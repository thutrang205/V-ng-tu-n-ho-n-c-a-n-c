export type SlotGroup = 'noun' | 'process';

export type SlotId = 'A' | 'B' | 'C' | 'D' | '1' | '2' | '3' | '4' | '5';

export type CardId =
  | 'hoi-nuoc'
  | 'may-den'
  | 'may-trang'
  | 'giot-mua'
  | 'bay-hoi'
  | 'ngung-tu'
  | 'tiep-tuc-ngung-tu'
  | 'mua'
  | 'tro-ve';

export interface CycleCard {
  id: CardId;
  label: string;
  group: SlotGroup;
}

export interface CycleSlot {
  id: SlotId;
  displayLabel: string;
  group: SlotGroup;
  correctCardId: CardId;
  /** Percentage coordinates inside the 1000x540 nature diagram SVG stage */
  xPercent: number;
  yPercent: number;
  badgeColor?: string;
  correctExplanation: string;
  slotClue: string;
  wrongCardFeedback: Partial<Record<CardId, string>>;
}

export const CYCLE_CARDS: CycleCard[] = [
  // Hàng 1: Ô A–D
  { id: 'hoi-nuoc', label: 'hơi nước', group: 'noun' },
  { id: 'may-den', label: 'mây đen', group: 'noun' },
  { id: 'may-trang', label: 'mây trắng', group: 'noun' },
  { id: 'giot-mua', label: 'giọt mưa', group: 'noun' },
  // Hàng 2: Ô (1)–(5)
  { id: 'bay-hoi', label: 'bay hơi', group: 'process' },
  { id: 'ngung-tu', label: 'ngưng tụ', group: 'process' },
  { id: 'tiep-tuc-ngung-tu', label: 'tiếp tục ngưng tụ', group: 'process' },
  { id: 'mua', label: 'mưa', group: 'process' },
  { id: 'tro-ve', label: 'trở về', group: 'process' },
];

export const CYCLE_SLOTS: CycleSlot[] = [
  {
    id: 'A',
    displayLabel: 'A',
    group: 'noun',
    correctCardId: 'hoi-nuoc',
    xPercent: 24.5,
    yPercent: 51,
    badgeColor: '#0d9488',
    correctExplanation:
      'Đúng rồi! Ánh nắng mặt trời làm nước ở biển, sông, hồ nóng lên và bốc thành hơi nước bay lên cao đấy cậu.',
    slotClue: 'Ô A nằm ngay phía trên các làn khí đang bốc lên từ mặt nước biển.',
    wrongCardFeedback: {
      'may-trang': 'Ở vị trí A ngay trên mặt biển, nước mới bốc lên thành làn khí nhẹ chứ chưa kết thành đám mây trên cao cậu nhé.',
      'may-den': 'Đám mây dày nặng nằm ở phía trên ngọn núi bên phải, còn ô A chỉ phần khí đang bốc lên từ mặt nước.',
      'giot-mua': 'Các hạt nước rơi xuống nằm ở phía sườn núi bên phải, còn ô A đang chỉ làn khí bay lên từ biển đấy.',
    },
  },
  {
    id: 'B',
    displayLabel: 'B',
    group: 'noun',
    correctCardId: 'may-trang',
    xPercent: 32.5,
    yPercent: 15.5,
    badgeColor: '#2563eb',
    correctExplanation:
      'Chuẩn luôn! Lên cao gặp lạnh, các hạt nước nhỏ li ti tụ lại tạo thành đám mây trắng xốp trên bầu trời.',
    slotClue: 'Ô B nằm ngay phía trên đám mây trắng xốp ở góc trên bên trái.',
    wrongCardFeedback: {
      'hoi-nuoc': 'Ô B gắn ngay trên đám mây xốp trên cao, không phải làn khí vừa bay lên từ mặt biển cậu ạ.',
      'may-den': 'Nhìn màu sắc đám mây dưới ô B xem, đám mây này sáng và nhẹ chứ không tối sẫm như bên phải đâu!',
      'giot-mua': 'Ở ô B là đám mây đang trôi trên trời cao, chưa phải những hạt nước rơi xuống đất nhé.',
    },
  },
  {
    id: 'C',
    displayLabel: 'C',
    group: 'noun',
    correctCardId: 'may-den',
    xPercent: 73,
    yPercent: 15.5,
    badgeColor: '#16a34a',
    correctExplanation:
      'Chính xác! Khi nhiều hạt nước nhỏ kết hợp lại ngày càng nặng và dày hơn, đám mây chuyển thành mây đen nặng trĩu nước.',
    slotClue: 'Ô C nằm ngay phía trên đám mây xám tối đang trút nước xuống sườn núi.',
    wrongCardFeedback: {
      'hoi-nuoc': 'Ô C ở trên cao ngay phía trên đám mây lớn bên phải, không phải làn khí bốc lên từ biển đâu cậu.',
      'may-trang': 'Đám mây bên dưới ô C có màu xám tối và chứa đầy nước nặng, khác với đám mây sáng bên trái nhé.',
      'giot-mua': 'Ô C chỉ cả đám mây to sẫm màu phía trên, còn những hạt rơi xuống nằm ở mũi tên phía dưới cơ!',
    },
  },
  {
    id: 'D',
    displayLabel: 'D',
    group: 'noun',
    correctCardId: 'giot-mua',
    xPercent: 82.5,
    yPercent: 60,
    badgeColor: '#1d4ed8',
    correctExplanation:
      'Tuyệt vời! Khi đám mây quá nặng không giữ nổi nữa, nước rơi xuống mặt đất và núi thành những giọt mưa mát lành.',
    slotClue: 'Ô D nằm ở bên phải, nơi nước từ đám mây đen rơi xuống núi và sông.',
    wrongCardFeedback: {
      'hoi-nuoc': 'Ở ô D nước đang rơi từ đám mây xuống đất, ngược chiều với làn khí bốc lên từ biển nhé cậu.',
      'may-trang': 'Đám mây sáng ở tận phía trên bên trái, còn ô D nằm ở phía dưới nơi nước đang rơi xuống.',
      'may-den': 'Đám mây sẫm màu ở phía trên (gần ô C), còn ô D chỉ những hạt nước rơi xuống từ đám mây đó đấy.',
    },
  },
  {
    id: '1',
    displayLabel: '(1)',
    group: 'process',
    correctCardId: 'bay-hoi',
    xPercent: 40,
    yPercent: 80,
    correctExplanation:
      'Quá đỉnh! Quá trình (1) là bay hơi: nước ở biển và sông hồ nhận nhiệt từ mặt trời rồi biến thành hơi nước bay lên.',
    slotClue: 'Mũi tên (1) đi từ mặt biển hướng lên phía làn hơi nước ở ô A.',
    wrongCardFeedback: {
      'ngung-tu': 'Mũi tên (1) mới chỉ nước từ mặt biển bốc lên thành hơi, chưa lên cao gặp lạnh để tụ lại thành mây đâu cậu.',
      'tiep-tuc-ngung-tu': 'Quá trình tích tụ thêm để mây nặng hơn diễn ra ở trên bầu trời cao, còn (1) ở ngay mặt biển nhé.',
      'mua': 'Ở vị trí (1) nước đang bay lên trời, không phải rơi từ trên mây xuống đâu cậu à.',
      'tro-ve': 'Mũi tên (1) đang hướng đi lên rời khỏi mặt biển, còn đường chảy về biển nằm ở phía dòng sông bên dưới cơ.',
    },
  },
  {
    id: '2',
    displayLabel: '(2)',
    group: 'process',
    correctCardId: 'ngung-tu',
    xPercent: 11.5,
    yPercent: 36,
    correctExplanation:
      'Đúng rồi! Quá trình (2) là ngưng tụ: hơi nước bay lên cao gặp lạnh liền biến thành những hạt nước nhỏ tạo ra mây trắng.',
    slotClue: 'Mũi tên (2) nối từ làn hơi nước (A) hướng lên đám mây trắng (B).',
    wrongCardFeedback: {
      'bay-hoi': 'Hơi nước đã bốc lên ở bước trước rồi; mũi tên (2) chỉ bước hơi nước gặp lạnh tạo thành mây trắng cậu nhé.',
      'tiep-tuc-ngung-tu': 'Ở mũi tên (2) mây trắng mới bắt đầu hình thành thôi, bước làm mây dày sẫm hơn nằm ở mũi tên ngang phía trên cơ.',
      'mua': 'Mũi tên (2) đang hướng đi lên vào đám mây trắng, chưa phải lúc nước rơi xuống đất đâu.',
      'tro-ve': 'Ở đây nước đang đi lên bầu trời chứ chưa chảy theo sông suối về biển đâu cậu.',
    },
  },
  {
    id: '3',
    displayLabel: '(3)',
    group: 'process',
    correctCardId: 'tiep-tuc-ngung-tu',
    xPercent: 52.5,
    yPercent: 21,
    correctExplanation:
      'Chính xác! Quá trình (3) là tiếp tục ngưng tụ: các đám mây trắng gom thêm hơi nước, hạt nước to dần và chuyển sang mây đen.',
    slotClue: 'Mũi tên (3) nối ngang từ đám mây trắng (B) sang đám mây đen (C).',
    wrongCardFeedback: {
      'bay-hoi': 'Mũi tên (3) nằm tít trên bầu trời nối hai đám mây với nhau, không phải nước bay từ biển lên đâu cậu.',
      'ngung-tu': 'Mây đã hình thành ở bước (2) rồi; sang mũi tên (3), mây gom thêm nước để lớn và nặng hơn nữa đấy!',
      'mua': 'Ở mũi tên (3) mây vẫn đang di chuyển ngang trên cao chứ nước chưa rơi xuống nhé.',
      'tro-ve': 'Mũi tên (3) đang đi từ mây trắng sang mây đen trên bầu trời, chưa chảy về biển đâu cậu ạ.',
    },
  },
  {
    id: '4',
    displayLabel: '(4)',
    group: 'process',
    correctCardId: 'mua',
    xPercent: 88,
    yPercent: 42,
    correctExplanation:
      'Xuất sắc! Quá trình (4) là mưa: hạt nước trong mây đen nặng quá nên rơi xuống đất, núi và sông suối.',
    slotClue: 'Mũi tên (4) đi từ đám mây đen (C) hướng xuống những giọt nước rơi ở ô D.',
    wrongCardFeedback: {
      'bay-hoi': 'Mũi tên (4) chỉ hướng đi xuống từ mây đen xuống núi, ngược hẳn với hướng bay lên của hơi nước cậu nhé.',
      'ngung-tu': 'Khi nước đã nặng và rơi xuống theo mũi tên (4) thì không còn gọi là tụ lại thành mây nữa đâu.',
      'tiep-tuc-ngung-tu': 'Bước tích tụ thêm trong mây đã xảy ra ở mũi tên (3) rồi, còn mũi tên (4) đang hướng xuống đất đấy.',
      'tro-ve': 'Ở mũi tên (4) nước mới rơi từ trên mây xuống thôi, còn dòng sông chảy về biển ở mũi tên cuối cùng cơ.',
    },
  },
  {
    id: '5',
    displayLabel: '(5)',
    group: 'process',
    correctCardId: 'tro-ve',
    xPercent: 67,
    yPercent: 89,
    correctExplanation:
      'Hoàn hảo! Quá trình (5) là trở về: nước mưa thấm xuống đất hoặc chảy qua suối, sông để trở về lại biển và bắt đầu vòng mới.',
    slotClue: 'Mũi tên (5) chạy dọc theo dòng sông từ chân núi chảy lại ra biển lớn.',
    wrongCardFeedback: {
      'bay-hoi': 'Nhìn mũi tên (5) đi dọc theo dòng sông về phía biển ở góc dưới bên trái xem, đây là hướng nước chảy về biển cậu ạ.',
      'ngung-tu': 'Quá trình tụ thành mây diễn ra trên bầu trời cao, còn mũi tên (5) nằm ngay dưới dòng sông chảy ra biển nhé.',
      'tiep-tuc-ngung-tu': 'Ở dưới dòng sông (5), nước đang chảy xuôi về biển lớn chứ không ở trên mây đâu cậu.',
      'mua': 'Nước rơi từ mây xuống núi là ở mũi tên (4) phía trên, còn mũi tên (5) chỉ dòng sông đưa nước ra lại biển đấy!',
    },
  },
];

export const STEP_HINTS: string[] = [
  'Bước 1: Nhìn góc dưới bên trái — mặt trời làm nước biển nóng lên tạo thành làn khí ở ô A (quá trình 1).',
  'Bước 2: Làn khí bay lên cao gặp lạnh tạo thành đám mây sáng ở ô B (quá trình 2).',
  'Bước 3: Đám mây sáng gom thêm hơi nước ở mũi tên (3) rồi chuyển thành đám mây sẫm nặng nước ở ô C.',
  'Bước 4: Đám mây nặng quá sẽ trút nước rơi xuống theo mũi tên (4) tạo thành các hạt ở ô D, rồi theo sông ở mũi tên (5) chảy lại ra biển!',
];

export const STORAGE_KEY = 'water_explorers_water_cycle_v1';

export interface SavedProgress {
  placements: Partial<Record<SlotId, CardId>>;
  attempts: number;
  bestScore: number;
  completedOnce: boolean;
}

export function loadSavedProgress(): SavedProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { placements: {}, attempts: 0, bestScore: 0, completedOnce: false };
    }
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      placements: parsed.placements ?? {},
      attempts: typeof parsed.attempts === 'number' ? parsed.attempts : 0,
      bestScore: typeof parsed.bestScore === 'number' ? parsed.bestScore : 0,
      completedOnce: Boolean(parsed.completedOnce),
    };
  } catch {
    return { placements: {}, attempts: 0, bestScore: 0, completedOnce: false };
  }
}

export function saveProgress(progress: SavedProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors in restricted embeds
  }
}

export function getCardById(cardId: CardId | undefined): CycleCard | undefined {
  if (!cardId) return undefined;
  return CYCLE_CARDS.find((c) => c.id === cardId);
}

export function getSlotById(slotId: SlotId): CycleSlot | undefined {
  return CYCLE_SLOTS.find((s) => s.id === slotId);
}
