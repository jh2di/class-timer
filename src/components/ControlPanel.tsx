import React, { useState } from 'react';
import { ColorTheme, DisplayLayout, PresetItem, SoundType, TimerMode, TrafficSignal } from '../types';
import { COLOR_THEMES, DEFAULT_PRESETS } from '../data/presets';
import {
  Palette,
  LayoutGrid,
  Clock,
  Volume2,
  ListPlus,
  ChevronUp,
  ChevronDown,
  Sparkles,
  CupSoda,
  CheckSquare,
  Users,
  BookOpen,
  Megaphone,
  PlusCircle,
} from 'lucide-react';

interface ControlPanelProps {
  currentTheme: ColorTheme;
  onSelectTheme: (theme: ColorTheme) => void;
  layout: DisplayLayout;
  onSelectLayout: (layout: DisplayLayout) => void;
  onApplyPreset: (preset: PresetItem) => void;
  onCustomTimeApply: (minutes: number) => void;
  soundType: SoundType;
  onSoundTypeChange: (sound: SoundType) => void;
  signal: TrafficSignal;
  onSignalChange: (sig: TrafficSignal) => void;
  timerMode: TimerMode;
  onTimerModeChange: (mode: TimerMode) => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  currentTheme,
  onSelectTheme,
  layout,
  onSelectLayout,
  onApplyPreset,
  onCustomTimeApply,
  soundType,
  onSoundTypeChange,
  timerMode,
  onTimerModeChange,
}) => {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'presets' | 'themes' | 'layouts' | 'custom'>('presets');
  const [customMinInput, setCustomMinInput] = useState<number>(5);

  const getPresetIcon = (iconName: string) => {
    switch (iconName) {
      case 'CupSoda':
      case 'Coffee':
        return <CupSoda className="w-5 h-5" />;
      case 'CheckSquare':
        return <CheckSquare className="w-5 h-5" />;
      case 'Users':
        return <Users className="w-5 h-5" />;
      case 'BookOpen':
        return <BookOpen className="w-5 h-5" />;
      case 'Megaphone':
        return <Megaphone className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 transition-all duration-300 pointer-events-auto">
      {/* Collapse/Expand Toggle Tab */}
      <div className="flex justify-center -mb-2">
        <button
          type="button"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="flex items-center gap-2 px-5 py-2 rounded-t-2xl bg-slate-900 text-amber-300 font-bold text-xs shadow-2xl border-t border-x border-slate-700 hover:bg-slate-800 transition transform hover:-translate-y-0.5"
        >
          {isCollapsed ? (
            <>
              <ChevronUp className="w-4 h-4 text-amber-400" />
              <span>선생님 도구함 열기 (테마 / 프리셋 설정)</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4 text-amber-400" />
              <span>도구함 접기</span>
            </>
          )}
        </button>
      </div>

      {!isCollapsed && (
        <div className="bg-slate-950/95 border-t border-slate-800 text-slate-100 p-4 md:p-6 backdrop-blur-xl shadow-2xl max-w-7xl mx-auto rounded-t-3xl">
          {/* CONTROL TABS */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('presets')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-2xl font-bold text-xs sm:text-sm transition ${
                  activeTab === 'presets'
                    ? 'bg-amber-400 text-slate-950 shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <ListPlus className="w-4 h-4" />
                추천 프리셋 (쉬는시간/모둠/자습)
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('themes')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-2xl font-bold text-xs sm:text-sm transition ${
                  activeTab === 'themes'
                    ? 'bg-amber-400 text-slate-950 shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Palette className="w-4 h-4" />
                고대비 원색 테마 ({COLOR_THEMES.length})
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('layouts')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-2xl font-bold text-xs sm:text-sm transition ${
                  activeTab === 'layouts'
                    ? 'bg-amber-400 text-slate-950 shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                화면 레이아웃
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('custom')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-2xl font-bold text-xs sm:text-sm transition ${
                  activeTab === 'custom'
                    ? 'bg-amber-400 text-slate-950 shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Clock className="w-4 h-4" />
                타이머 직접 설정
              </button>
            </div>

            {/* Quick Mode Switcher */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-bold hidden sm:inline">모드:</span>
              <button
                type="button"
                onClick={() => onTimerModeChange(timerMode === 'timer' ? 'stopwatch' : 'timer')}
                className="px-3 py-1.5 rounded-xl bg-slate-900 text-amber-300 border border-slate-700 hover:bg-slate-800 font-bold text-xs flex items-center gap-1"
              >
                {timerMode === 'timer' ? '⏱️ 스톱워치로 전환' : '⏳ 카운트다운 전환'}
              </button>
            </div>
          </div>

          {/* TAB CONTENT 1: PRESETS */}
          {activeTab === 'presets' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {DEFAULT_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onApplyPreset(preset)}
                  className="flex flex-col items-start text-left p-3.5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-400 hover:bg-slate-800/80 transition-all transform hover:-translate-y-1 group shadow-md"
                >
                  <div className="p-2 rounded-xl bg-amber-400/10 text-amber-400 group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors mb-2">
                    {getPresetIcon(preset.iconName)}
                  </div>
                  <span className="font-black text-sm text-white line-clamp-1 mb-0.5">{preset.title}</span>
                  <span className="text-xs font-bold text-amber-300">
                    {preset.durationMinutes > 0 ? `${preset.durationMinutes}분 설정` : '타이머 없음'}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* TAB CONTENT 2: HIGH CONTRAST THEMES */}
          {activeTab === 'themes' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
              {COLOR_THEMES.map((theme) => {
                const isSelected = currentTheme.id === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => onSelectTheme(theme)}
                    className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition transform hover:scale-102 ${
                      theme.bgClass
                    } ${isSelected ? 'ring-4 ring-amber-400 border-amber-400 scale-105 font-black' : 'border-slate-700 opacity-90'}`}
                  >
                    <span className="text-xs font-bold text-center line-clamp-1">{theme.name}</span>
                    <span className="mt-1 px-2 py-0.5 rounded text-[10px] bg-black/30 font-mono">가독성 원색</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* TAB CONTENT 3: LAYOUTS */}
          {activeTab === 'layouts' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => onSelectLayout('split')}
                className={`p-4 rounded-2xl border-2 text-left transition ${
                  layout === 'split'
                    ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold'
                    : 'bg-slate-900 text-slate-200 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="font-black text-base mb-1">⚖️ 분할 레이아웃 (추천)</div>
                <div className="text-xs opacity-90">안내 문구와 타이머가 화면 좌우/상하로 균형있게 배치됩니다.</div>
              </button>

              <button
                type="button"
                onClick={() => onSelectLayout('text-hero')}
                className={`p-4 rounded-2xl border-2 text-left transition ${
                  layout === 'text-hero'
                    ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold'
                    : 'bg-slate-900 text-slate-200 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="font-black text-base mb-1">📢 지시문 강조 레이아웃</div>
                <div className="text-xs opacity-90">지시 사항이 대형 텍스트로 화면을 가득 채우고 타이머는 하단에 위치합니다.</div>
              </button>

              <button
                type="button"
                onClick={() => onSelectLayout('timer-hero')}
                className={`p-4 rounded-2xl border-2 text-left transition ${
                  layout === 'timer-hero'
                    ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold'
                    : 'bg-slate-900 text-slate-200 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="font-black text-base mb-1">⏱️ 타이머 강조 레이아웃</div>
                <div className="text-xs opacity-90">거대한 타이머 시계가 화면 중심을 차지하여 멀리서도 잘 보입니다.</div>
              </button>
            </div>
          )}

          {/* TAB CONTENT 4: CUSTOM TIME */}
          {activeTab === 'custom' && (
            <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-bold text-sm text-slate-300">사용자 지정 분 설정:</span>
                <input
                  type="number"
                  min={1}
                  max={120}
                  value={customMinInput}
                  onChange={(e) => setCustomMinInput(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-24 px-3 py-2 bg-slate-950 text-amber-300 font-black text-lg rounded-xl border border-slate-700 text-center focus:outline-none"
                />
                <span className="font-bold text-sm text-slate-300">분</span>

                <button
                  type="button"
                  onClick={() => onCustomTimeApply(customMinInput)}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-black text-sm hover:bg-amber-300 transition"
                >
                  <PlusCircle className="w-4 h-4" /> {customMinInput}분 타이머 설정
                </button>
              </div>

              {/* Sound Type Selector */}
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-amber-300" />
                <span className="text-xs text-slate-400 font-bold">알림음:</span>
                <select
                  value={soundType}
                  onChange={(e) => onSoundTypeChange(e.target.value as SoundType)}
                  className="bg-slate-950 text-amber-300 font-bold text-xs rounded-xl px-3 py-2 border border-slate-700 focus:outline-none"
                >
                  <option value="chime">🔔 학교 종소리</option>
                  <option value="beep">🚨 삐- 경고음</option>
                  <option value="fanfare">🎺 축하 팡파레</option>
                  <option value="marimba">🎵 소프트 멜로디</option>
                  <option value="silent">🔕 무음</option>
                </select>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
