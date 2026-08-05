import React from 'react';
import { TrafficSignal } from '../types';

interface TrafficLightProps {
  currentSignal: TrafficSignal;
  onSignalChange: (signal: TrafficSignal) => void;
  compact?: boolean;
}

export const TrafficLight: React.FC<TrafficLightProps> = ({
  currentSignal,
  onSignalChange,
  compact = false,
}) => {
  return (
    <div
      className={`inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-slate-900/90 border border-slate-700 shadow-xl backdrop-blur-md transition-all ${
        compact ? 'scale-90' : 'scale-100'
      }`}
    >
      <button
        type="button"
        onClick={() => onSignalChange(currentSignal === 'red' ? 'none' : 'red')}
        title="조용히 (Red - Silent)"
        className={`relative flex items-center justify-center rounded-xl transition-all duration-200 ${
          compact ? 'w-8 h-8' : 'w-10 h-10'
        } ${
          currentSignal === 'red'
            ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(239,68,68,0.8)] scale-105'
            : 'bg-slate-800/80 text-slate-500 hover:text-slate-300 hover:bg-slate-700'
        }`}
      >
        <span
          className={`w-4 h-4 rounded-full bg-red-500 border border-red-300 ${
            currentSignal === 'red' ? 'animate-pulse' : 'opacity-40'
          }`}
        />
        {currentSignal === 'red' && !compact && (
          <span className="absolute -bottom-6 text-[10px] font-bold text-red-400 whitespace-nowrap bg-slate-950 px-1.5 py-0.5 rounded border border-red-900">
            조용히
          </span>
        )}
      </button>

      <button
        type="button"
        onClick={() => onSignalChange(currentSignal === 'yellow' ? 'none' : 'yellow')}
        title="속삭이기 (Yellow - Whisper)"
        className={`relative flex items-center justify-center rounded-xl transition-all duration-200 ${
          compact ? 'w-8 h-8' : 'w-10 h-10'
        } ${
          currentSignal === 'yellow'
            ? 'bg-amber-400 text-slate-950 shadow-[0_0_15px_rgba(251,191,36,0.8)] scale-105 font-bold'
            : 'bg-slate-800/80 text-slate-500 hover:text-slate-300 hover:bg-slate-700'
        }`}
      >
        <span
          className={`w-4 h-4 rounded-full bg-amber-400 border border-amber-200 ${
            currentSignal === 'yellow' ? 'animate-pulse' : 'opacity-40'
          }`}
        />
        {currentSignal === 'yellow' && !compact && (
          <span className="absolute -bottom-6 text-[10px] font-bold text-amber-300 whitespace-nowrap bg-slate-950 px-1.5 py-0.5 rounded border border-amber-900">
            속삭임
          </span>
        )}
      </button>

      <button
        type="button"
        onClick={() => onSignalChange(currentSignal === 'green' ? 'none' : 'green')}
        title="자유 대화 (Green - Discussion)"
        className={`relative flex items-center justify-center rounded-xl transition-all duration-200 ${
          compact ? 'w-8 h-8' : 'w-10 h-10'
        } ${
          currentSignal === 'green'
            ? 'bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.8)] scale-105'
            : 'bg-slate-800/80 text-slate-500 hover:text-slate-300 hover:bg-slate-700'
        }`}
      >
        <span
          className={`w-4 h-4 rounded-full bg-emerald-400 border border-emerald-200 ${
            currentSignal === 'green' ? 'animate-pulse' : 'opacity-40'
          }`}
        />
        {currentSignal === 'green' && !compact && (
          <span className="absolute -bottom-6 text-[10px] font-bold text-emerald-400 whitespace-nowrap bg-slate-950 px-1.5 py-0.5 rounded border border-emerald-900">
            자유 대화
          </span>
        )}
      </button>
    </div>
  );
};
