import React, { useState, useEffect } from 'react';
import { ColorTheme, DisplayLayout, FontSize, SoundType, TimerMode, TrafficSignal } from '../types';
import { TimerSection } from './TimerSection';
import { Edit3, Check, Type, Maximize2, Minimize2, Sparkles, PartyPopper, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playCompletionSound } from '../utils/audio';

interface ClassroomDisplayProps {
  title: string;
  subtitle: string;
  onTitleChange: (val: string) => void;
  onSubtitleChange: (val: string) => void;
  theme: ColorTheme;
  layout: DisplayLayout;
  fontSize: FontSize;
  onFontSizeChange: (size: FontSize) => void;
  timerMode: TimerMode;
  onTimerModeChange: (mode: TimerMode) => void;
  initialTimerSeconds: number;
  soundType: SoundType;
  onSoundTypeChange: (sound: SoundType) => void;
  signal?: TrafficSignal;
  onSignalChange?: (sig: TrafficSignal) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

// Single Round Beverage Badge for Break Time ("쉬는 시간")
const RenderTitle: React.FC<{
  title: string;
  themeClass: string;
  fontSizeClass: string;
}> = ({ title, themeClass, fontSizeClass }) => {
  const isBreakTime = title.includes('쉬는 시간') || title.includes('쉬는시간');
  const cleanTitle = title.replace(/^[🧃🥤☕🍵🥛]+\s*/, '');

  if (isBreakTime) {
    return (
      <div className="flex items-center gap-3 sm:gap-4 justify-center lg:justify-start flex-wrap">
        <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-slate-950 text-amber-300 border-4 border-amber-400 shadow-xl flex items-center justify-center text-2xl sm:text-3xl md:text-4xl shrink-0 animate-bounce">
          🧃
        </div>
        <h1 className={`font-black tracking-tight leading-tight drop-shadow ${fontSizeClass} ${themeClass}`}>
          {cleanTitle || '쉬는 시간'}
        </h1>
      </div>
    );
  }

  return (
    <h1 className={`font-black tracking-tight leading-tight drop-shadow ${fontSizeClass} ${themeClass}`}>
      {title || '지시 사항을 입력하세요'}
    </h1>
  );
};

const SubtitleDisplay: React.FC<{
  subtitle: string;
  themeClass: string;
  fontSizeClass: string;
}> = ({ subtitle, themeClass, fontSizeClass }) => {
  if (!subtitle) return null;

  const lines = subtitle.split('\n').filter((line) => line.trim().length > 0);
  const [checkedState, setCheckedState] = useState<boolean[]>([]);
  const [showClearModal, setShowClearModal] = useState<boolean>(false);

  // Sync state when subtitle text or line count changes
  useEffect(() => {
    setCheckedState(new Array(lines.length).fill(false));
    setShowClearModal(false);
  }, [subtitle]);

  const triggerFireworks = () => {
    setShowClearModal(true);
    playCompletionSound('fanfare');
    try {
      confetti({
        particleCount: 160,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6'],
      });
      setTimeout(() => {
        confetti({
          particleCount: 90,
          angle: 60,
          spread: 60,
          origin: { x: 0 },
        });
        confetti({
          particleCount: 90,
          angle: 120,
          spread: 60,
          origin: { x: 1 },
        });
      }, 250);
    } catch (e) {
      console.warn('Confetti error:', e);
    }
  };

  const handleToggle = (index: number) => {
    const nextState = [...checkedState];
    nextState[index] = !nextState[index];
    setCheckedState(nextState);

    // If ALL items are checked -> Fireworks + Clear message!
    if (nextState.length > 0 && nextState.every(Boolean)) {
      triggerFireworks();
    } else {
      setShowClearModal(false);
    }
  };

  if (lines.length > 1) {
    return (
      <div className="w-full max-w-6xl my-3 flex flex-col items-center">
        {/* CLEAR CELEBRATION BANNER */}
        {showClearModal && (
          <div className="w-full mb-4 p-5 rounded-3xl bg-gradient-to-r from-amber-400 via-emerald-400 to-sky-400 text-slate-950 shadow-2xl border-4 border-white animate-bounce flex flex-col sm:flex-row items-center justify-between gap-4 z-30">
            <div className="flex items-center gap-3 text-left">
              <div className="p-3 bg-slate-950 text-amber-300 rounded-2xl shrink-0 shadow-lg">
                <PartyPopper className="w-8 h-8 animate-spin" />
              </div>
              <div>
                <div className="font-black text-2xl sm:text-3xl text-slate-950 flex items-center gap-2">
                  <span>🎉 CLEAR! 참 잘했어요! 👏</span>
                </div>
                <div className="font-bold text-sm sm:text-base text-slate-900 mt-0.5">
                  모든 수업 마무리 활동을 달성했습니다! 참 잘했습니다! 🌟
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={triggerFireworks}
                className="px-4 py-2 rounded-2xl bg-slate-950 text-amber-300 font-black text-sm hover:bg-slate-900 transition flex items-center gap-1.5 shadow-md"
              >
                <Sparkles className="w-4 h-4" />
                폭죽 다시 터뜨리기
              </button>
              <button
                type="button"
                onClick={() => setShowClearModal(false)}
                className="p-2 rounded-2xl bg-black/20 hover:bg-black/30 text-slate-950 transition"
                title="닫기"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>
        )}

        {/* 3 VERTICAL ROWS - ONE ITEM PER LINE (한 줄에 하나씩 길게 3줄 가독성 배치) */}
        <div className="flex flex-col gap-3.5 w-full">
          {lines.map((line, idx) => {
            const isChecked = checkedState[idx] || false;
            // Remove leading numbers like "1. ", "2. " for clean presentation
            const cleanText = line.replace(/^[0-9]+[\.\)]\s*/, '');

            return (
              <div
                key={idx}
                onClick={() => handleToggle(idx)}
                className={`flex items-center gap-4 p-4 sm:p-5 rounded-2xl border-3 cursor-pointer transition-all duration-200 shadow-xl transform hover:-translate-y-0.5 select-none w-full ${
                  isChecked
                    ? 'bg-emerald-500/35 border-emerald-400 text-emerald-100 font-black shadow-emerald-950/30'
                    : 'bg-black/25 hover:bg-black/35 border-current/30 text-current'
                }`}
              >
                {/* Checkbox box (체크박스 형태) */}
                <div
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center border-3 shrink-0 transition-all ${
                    isChecked
                      ? 'bg-emerald-400 border-emerald-300 text-slate-950 shadow-md scale-105'
                      : 'border-current/50 bg-black/30 text-transparent hover:border-current'
                  }`}
                >
                  <Check className={`w-7 h-7 stroke-[3.5] ${isChecked ? 'opacity-100' : 'opacity-0'}`} />
                </div>

                {/* Line text */}
                <span
                  className={`font-black text-lg sm:text-xl md:text-2xl lg:text-3xl leading-snug break-keep flex-1 ${
                    isChecked ? 'line-through opacity-85' : ''
                  }`}
                >
                  {cleanText}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <p className={`font-bold opacity-95 leading-snug max-w-2xl ${fontSizeClass} ${themeClass}`}>
      {subtitle}
    </p>
  );
};

export const ClassroomDisplay: React.FC<ClassroomDisplayProps> = ({
  title,
  subtitle,
  onTitleChange,
  onSubtitleChange,
  theme,
  layout,
  fontSize,
  onFontSizeChange,
  timerMode,
  onTimerModeChange,
  initialTimerSeconds,
  soundType,
  onSoundTypeChange,
  isFullscreen,
  onToggleFullscreen,
}) => {
  const [isEditingText, setIsEditingText] = useState<boolean>(false);

  // Font size mapping for main title
  const getTitleFontSizeClass = () => {
    switch (fontSize) {
      case 'medium':
        return 'text-4xl md:text-5xl lg:text-6xl';
      case 'large':
        return 'text-5xl md:text-6xl lg:text-7xl';
      case 'huge':
        return 'text-6xl md:text-7xl lg:text-8xl';
      case 'gigantic':
        return 'text-7xl md:text-8xl lg:text-9xl';
      default:
        return 'text-6xl md:text-7xl lg:text-8xl';
    }
  };

  // Font size mapping for subtitle / instruction body
  const getSubtitleFontSizeClass = () => {
    switch (fontSize) {
      case 'medium':
        return 'text-xl md:text-2xl lg:text-3xl';
      case 'large':
        return 'text-2xl md:text-3xl lg:text-4xl';
      case 'huge':
        return 'text-3xl md:text-4xl lg:text-5xl';
      case 'gigantic':
        return 'text-4xl md:text-5xl lg:text-6xl';
      default:
        return 'text-2xl md:text-3xl lg:text-4xl';
    }
  };

  return (
    <div
      className={`min-h-screen w-full flex flex-col justify-between p-4 sm:p-6 lg:p-10 transition-colors duration-500 relative select-none overflow-x-hidden ${theme.bgClass}`}
    >
      {/* TOP DECK BAR (Quick Controls & Font Options) */}
      <header className="flex flex-wrap items-center justify-between gap-3 z-20 pb-4 border-b border-black/10 dark:border-white/10">
        <div className="flex items-center gap-3">
          {/* Inline Edit Trigger */}
          <button
            type="button"
            onClick={() => setIsEditingText(!isEditingText)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-slate-900/80 text-white font-bold text-xs sm:text-sm hover:bg-slate-800 transition backdrop-blur shadow-md border border-slate-700"
          >
            {isEditingText ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>수정 완료</span>
              </>
            ) : (
              <>
                <Edit3 className="w-4 h-4 text-amber-300" />
                <span>문구 수정</span>
              </>
            )}
          </button>
        </div>

        {/* Font Size & Fullscreen Options */}
        <div className="flex items-center gap-2">
          {/* Font Size Selector */}
          <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-2xl border border-slate-700 text-xs text-white">
            <Type className="w-4 h-4 text-amber-300 ml-1.5 hidden sm:block" />
            <span className="text-slate-400 font-bold px-1 hidden md:inline">글자 크기:</span>
            {(['medium', 'large', 'huge', 'gigantic'] as FontSize[]).map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => onFontSizeChange(size)}
                className={`px-2.5 py-1 rounded-xl font-black uppercase transition ${
                  fontSize === size
                    ? 'bg-amber-400 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {size === 'medium' ? '중' : size === 'large' ? '대' : size === 'huge' ? '특대' : '최대'}
              </button>
            ))}
          </div>

          {/* Fullscreen Button */}
          <button
            type="button"
            onClick={onToggleFullscreen}
            title={isFullscreen ? '전체화면 해제' : '전체화면으로 보기'}
            className="flex items-center justify-center p-2.5 rounded-2xl bg-slate-900/80 text-white hover:bg-slate-800 border border-slate-700 transition shadow-md"
          >
            {isFullscreen ? <Minimize2 className="w-5 h-5 text-amber-300" /> : <Maximize2 className="w-5 h-5 text-amber-300" />}
          </button>
        </div>
      </header>

      {/* MAIN CONTENT AREA ACCORDING TO LAYOUT */}
      <main className="flex-1 flex flex-col justify-center items-center py-6 w-full max-w-7xl mx-auto z-10">
        {/* TEXT EDITING MODAL / INLINE BAR */}
        {isEditingText && (
          <div className="w-full max-w-3xl mb-8 p-6 rounded-3xl bg-slate-900 text-white border-2 border-amber-400 shadow-2xl z-30 animate-in fade-in slide-in-from-top-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-black text-lg text-amber-300 flex items-center gap-2">
                <Sparkles className="w-5 h-5" /> 화면 안내문 수정
              </h3>
              <button
                type="button"
                onClick={() => setIsEditingText(false)}
                className="px-3 py-1 bg-amber-400 text-slate-950 font-bold text-xs rounded-xl hover:bg-amber-300"
              >
                닫기
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">큰 제목 (활동명 / 상태)</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => onTitleChange(e.target.value)}
                  placeholder="예: 🧃 쉬는 시간"
                  className="w-full px-4 py-3 bg-slate-950 text-amber-300 font-black text-lg rounded-2xl border border-slate-700 focus:border-amber-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">세부 지시 내용 (학생들 지침 / 줄바꿈 시 체크리스트)</label>
                <textarea
                  rows={4}
                  value={subtitle}
                  onChange={(e) => onSubtitleChange(e.target.value)}
                  placeholder="예: 1. 책상 위 깨끗이 정리정돈하기&#10;2. 필기도구 및 교재 가방에 챙기기&#10;3. 자기 자리 쓰레기 버리기"
                  className="w-full px-4 py-3 bg-slate-950 text-white font-medium text-base rounded-2xl border border-slate-700 focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* LAYOUT 1: SPLIT (Side-by-side or Top/Bottom balanced) */}
        {layout === 'split' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full my-auto">
            {/* Instruction Text Block */}
            <div className="lg:col-span-6 flex flex-col justify-center text-center lg:text-left space-y-6 p-4">
              <RenderTitle title={title} themeClass={theme.textClass} fontSizeClass={getTitleFontSizeClass()} />
              <SubtitleDisplay
                subtitle={subtitle}
                themeClass={theme.textClass}
                fontSizeClass={getSubtitleFontSizeClass()}
              />
            </div>

            {/* Timer Block */}
            <div className="lg:col-span-6 flex justify-center w-full">
              <TimerSection
                timerMode={timerMode}
                onTimerModeChange={onTimerModeChange}
                theme={theme}
                initialSeconds={initialTimerSeconds}
                soundType={soundType}
                onSoundTypeChange={onSoundTypeChange}
              />
            </div>
          </div>
        )}

        {/* LAYOUT 2: TEXT HERO (Large Instruction Text Focus) */}
        {layout === 'text-hero' && (
          <div className="flex flex-col items-center justify-center text-center space-y-8 w-full my-auto py-4">
            <div className="space-y-6 max-w-5xl flex flex-col items-center">
              <RenderTitle title={title} themeClass={theme.textClass} fontSizeClass={getTitleFontSizeClass()} />
              <SubtitleDisplay
                subtitle={subtitle}
                themeClass={theme.textClass}
                fontSizeClass={getSubtitleFontSizeClass()}
              />
            </div>

            {/* Compact Docked Timer */}
            <div className="w-full max-w-xl">
              <TimerSection
                timerMode={timerMode}
                onTimerModeChange={onTimerModeChange}
                theme={theme}
                initialSeconds={initialTimerSeconds}
                soundType={soundType}
                onSoundTypeChange={onSoundTypeChange}
              />
            </div>
          </div>
        )}

        {/* LAYOUT 3: TIMER HERO (Giant Screen-filling Timer Focus) */}
        {layout === 'timer-hero' && (
          <div className="flex flex-col items-center justify-center space-y-6 w-full my-auto">
            {/* Banner Instruction Header */}
            {(title || subtitle) && (
              <div className="text-center px-6 py-4 rounded-3xl bg-slate-900/90 text-white border-2 border-amber-400 shadow-xl max-w-4xl w-full">
                {title && <h2 className="text-2xl sm:text-3xl font-black text-amber-300">{title}</h2>}
                {subtitle && (
                  <div className="mt-2 text-left">
                    <SubtitleDisplay
                      subtitle={subtitle}
                      themeClass="text-slate-200"
                      fontSizeClass="text-base sm:text-lg"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Hero Timer */}
            <div className="w-full">
              <TimerSection
                timerMode={timerMode}
                onTimerModeChange={onTimerModeChange}
                theme={theme}
                initialSeconds={initialTimerSeconds}
                soundType={soundType}
                onSoundTypeChange={onSoundTypeChange}
                isHeroMode={true}
              />
            </div>
          </div>
        )}
      </main>

      {/* FOOTER TIP & BRANDING */}
      <footer className="text-center z-10 pt-4 opacity-75 text-xs sm:text-sm font-bold flex items-center justify-center gap-2">
        <span className="px-2.5 py-0.5 rounded-full bg-black/20 backdrop-blur">
          💡 Tip: 키보드 스페이스바로 타이머를 시작/일시정지할 수 있습니다.
        </span>
      </footer>
    </div>
  );
};
