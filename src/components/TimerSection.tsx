import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Plus, Minus, Flag, Timer as TimerIcon, StopCircle } from 'lucide-react';
import { TimerMode, SoundType, ColorTheme, LapTime } from '../types';
import { playTickSound, playCompletionSound } from '../utils/audio';
import confetti from 'canvas-confetti';

interface TimerSectionProps {
  timerMode: TimerMode;
  onTimerModeChange: (mode: TimerMode) => void;
  theme: ColorTheme;
  initialSeconds?: number;
  soundType: SoundType;
  onSoundTypeChange: (sound: SoundType) => void;
  isHeroMode?: boolean;
}

export const TimerSection: React.FC<TimerSectionProps> = ({
  timerMode,
  onTimerModeChange,
  theme,
  initialSeconds = 600,
  soundType,
  onSoundTypeChange,
  isHeroMode = false,
}) => {
  // Countdown Timer State
  const [totalSeconds, setTotalSeconds] = useState<number>(initialSeconds);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(initialSeconds);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [tickingEnabled, setTickingEnabled] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  // Stopwatch State
  const [stopwatchMs, setStopwatchMs] = useState<number>(0);
  const [isStopwatchRunning, setIsStopwatchRunning] = useState<boolean>(false);
  const [laps, setLaps] = useState<LapTime[]>([]);

  // Update remaining if initialSeconds changes externally (e.g. from preset selection)
  useEffect(() => {
    setTotalSeconds(initialSeconds);
    setRemainingSeconds(initialSeconds);
    setIsTimerRunning(false);
    setIsFinished(false);
  }, [initialSeconds]);

  // Handle Timer Countdown interval
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    if (isTimerRunning && remainingSeconds > 0) {
      interval = setInterval(() => {
        setRemainingSeconds((prev) => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            setIsFinished(true);
            playCompletionSound(soundType);
            try {
              confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
              });
            } catch (e) {
              console.warn('Confetti error:', e);
            }
            return 0;
          }
          if (tickingEnabled) {
            playTickSound();
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, remainingSeconds, soundType, tickingEnabled]);

  // Handle Stopwatch interval
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    if (isStopwatchRunning) {
      const startTime = Date.now() - stopwatchMs;
      interval = setInterval(() => {
        setStopwatchMs(Date.now() - startTime);
      }, 10);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isStopwatchRunning, stopwatchMs]);

  // Quick adjust remaining time
  const adjustTimer = useCallback((amountSeconds: number) => {
    setRemainingSeconds((prev) => {
      const next = Math.max(0, prev + amountSeconds);
      if (next > totalSeconds) {
        setTotalSeconds(next);
      }
      return next;
    });
    setIsFinished(false);
  }, [totalSeconds]);

  // Format Helper for Countdown Timer
  const formatCountdown = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    const pad = (n: number) => String(n).padStart(2, '0');

    if (hrs > 0) {
      return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
    }
    return `${pad(mins)}:${pad(secs)}`;
  };

  // Format Helper for Stopwatch
  const formatStopwatch = (ms: number) => {
    const totalSecs = Math.floor(ms / 1000);
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    const hundredths = Math.floor((ms % 1000) / 10);

    const pad = (n: number) => String(n).padStart(2, '0');
    return `${pad(mins)}:${pad(secs)}.${pad(hundredths)}`;
  };

  const handleStopwatchLap = () => {
    if (stopwatchMs === 0) return;
    const newLap: LapTime = {
      id: Date.now(),
      timeMs: stopwatchMs,
      formatted: formatStopwatch(stopwatchMs),
    };
    setLaps((prev) => [newLap, ...prev]);
  };

  const progressPercent = totalSeconds > 0 ? Math.min(100, Math.max(0, (remainingSeconds / totalSeconds) * 100)) : 0;

  return (
    <div className={`flex flex-col items-center justify-center transition-all w-full ${isHeroMode ? 'p-4 md:p-8' : 'p-3'}`}>
      {/* Mode Switcher Tabs */}
      <div className="flex items-center gap-1.5 p-1 bg-slate-900/80 rounded-2xl border border-slate-800 backdrop-blur mb-4 shadow-lg">
        <button
          type="button"
          onClick={() => onTimerModeChange('timer')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
            timerMode === 'timer'
              ? 'bg-amber-400 text-slate-950 shadow-md scale-102'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <TimerIcon className="w-4 h-4" />
          카운트다운 타이머
        </button>
        <button
          type="button"
          onClick={() => onTimerModeChange('stopwatch')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
            timerMode === 'stopwatch'
              ? 'bg-amber-400 text-slate-950 shadow-md scale-102'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <StopCircle className="w-4 h-4" />
          스톱워치
        </button>
      </div>

      {/* Main Clock Card Container */}
      <div
        className={`relative flex flex-col items-center justify-center w-full max-w-2xl sm:max-w-3xl rounded-3xl p-4 sm:p-6 md:p-8 border-4 transition-all shadow-2xl overflow-hidden ${
          theme.timerBg
        } ${isFinished ? 'animate-bounce border-red-500 shadow-red-500/50' : ''}`}
      >
        {/* Visual Progress Bar overlay for Timer */}
        {timerMode === 'timer' && (
          <div className="absolute top-0 left-0 right-0 h-3 bg-black/20 overflow-hidden">
            <div
              className={`h-full transition-all duration-1000 ${
                remainingSeconds < 60 ? 'bg-red-500 animate-pulse' : 'bg-amber-400'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        )}

        {/* TIME DISPLAY */}
        {timerMode === 'timer' ? (
          <div className="flex flex-col items-center my-1">
            <div
              className={`font-black tracking-wider leading-none select-none font-mono drop-shadow-md text-center ${
                isHeroMode
                  ? 'text-5xl sm:text-6xl md:text-8xl lg:text-[8.5rem]'
                  : 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl'
              } ${isFinished ? 'text-red-400 animate-pulse' : ''}`}
            >
              {formatCountdown(remainingSeconds)}
            </div>

            {isFinished && (
              <div className="mt-3 px-6 py-2 bg-red-600 text-white font-black text-xl md:text-3xl rounded-2xl animate-pulse shadow-lg">
                🎉 시간이 모두 종료되었습니다!
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center my-1">
            <div
              className={`font-black tracking-wider leading-none select-none font-mono drop-shadow-md text-center ${
                isHeroMode
                  ? 'text-4xl sm:text-5xl md:text-7xl lg:text-8xl'
                  : 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl'
              }`}
            >
              {formatStopwatch(stopwatchMs)}
            </div>
          </div>
        )}

        {/* Quick Time Add Controls for Countdown Timer */}
        {timerMode === 'timer' && (
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4 mb-2">
            <button
              type="button"
              onClick={() => adjustTimer(60)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900/80 text-white font-bold text-sm hover:bg-slate-800 transition active:scale-95 border border-slate-700"
            >
              <Plus className="w-3.5 h-3.5 text-amber-400" /> 1분
            </button>
            <button
              type="button"
              onClick={() => adjustTimer(300)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900/80 text-white font-bold text-sm hover:bg-slate-800 transition active:scale-95 border border-slate-700"
            >
              <Plus className="w-3.5 h-3.5 text-amber-400" /> 5분
            </button>
            <button
              type="button"
              onClick={() => adjustTimer(600)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900/80 text-white font-bold text-sm hover:bg-slate-800 transition active:scale-95 border border-slate-700"
            >
              <Plus className="w-3.5 h-3.5 text-amber-400" /> 10분
            </button>
            <button
              type="button"
              onClick={() => adjustTimer(-60)}
              disabled={remainingSeconds <= 0}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900/80 text-white font-bold text-sm hover:bg-slate-800 disabled:opacity-40 transition active:scale-95 border border-slate-700"
            >
              <Minus className="w-3.5 h-3.5 text-red-400" /> 1분
            </button>
          </div>
        )}

        {/* PRIMARY ACTION BUTTONS (Start / Pause / Reset) */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
          {timerMode === 'timer' ? (
            <>
              {!isTimerRunning ? (
                <button
                  type="button"
                  onClick={() => {
                    if (remainingSeconds === 0) {
                      setTotalSeconds(300);
                      setRemainingSeconds(300);
                    }
                    setIsTimerRunning(true);
                    setIsFinished(false);
                  }}
                  className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-amber-400 text-slate-950 font-black text-xl hover:bg-amber-300 transition-all transform hover:scale-105 active:scale-95 shadow-xl border-2 border-slate-950"
                >
                  <Play className="w-7 h-7 fill-slate-950" />
                  시작
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsTimerRunning(false)}
                  className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-amber-500 text-slate-950 font-black text-xl hover:bg-amber-400 transition-all transform hover:scale-105 active:scale-95 shadow-xl border-2 border-slate-950"
                >
                  <Pause className="w-7 h-7 fill-slate-950" />
                  일시정지
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setIsTimerRunning(false);
                  setTotalSeconds(0);
                  setRemainingSeconds(0);
                  setIsFinished(false);
                }}
                className="flex items-center gap-2 px-5 py-4 rounded-2xl bg-slate-900 text-white font-bold text-lg hover:bg-slate-800 transition transform hover:scale-105 active:scale-95 border border-slate-700 shadow-md"
              >
                <RotateCcw className="w-5 h-5" />
                초기화
              </button>
            </>
          ) : (
            <>
              {!isStopwatchRunning ? (
                <button
                  type="button"
                  onClick={() => setIsStopwatchRunning(true)}
                  className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-amber-400 text-slate-950 font-black text-xl hover:bg-amber-300 transition-all transform hover:scale-105 active:scale-95 shadow-xl border-2 border-slate-950"
                >
                  <Play className="w-7 h-7 fill-slate-950" />
                  스톱워치 시작
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsStopwatchRunning(false)}
                  className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-amber-500 text-slate-950 font-black text-xl hover:bg-amber-400 transition-all transform hover:scale-105 active:scale-95 shadow-xl border-2 border-slate-950"
                >
                  <Pause className="w-7 h-7 fill-slate-950" />
                  일시정지
                </button>
              )}

              <button
                type="button"
                onClick={handleStopwatchLap}
                disabled={!isStopwatchRunning && stopwatchMs === 0}
                className="flex items-center gap-2 px-5 py-4 rounded-2xl bg-slate-800 text-white font-bold text-lg hover:bg-slate-700 disabled:opacity-40 transition border border-slate-600 shadow-md"
              >
                <Flag className="w-5 h-5 text-amber-400" />
                기록 (Lap)
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsStopwatchRunning(false);
                  setStopwatchMs(0);
                  setLaps([]);
                }}
                className="flex items-center gap-2 px-5 py-4 rounded-2xl bg-slate-900 text-white font-bold text-lg hover:bg-slate-800 transition border border-slate-700 shadow-md"
              >
                <RotateCcw className="w-5 h-5" />
                리셋
              </button>
            </>
          )}
        </div>

        {/* Audio Ticking & Sound Selector for Timer Mode */}
        {timerMode === 'timer' && (
          <div className="flex flex-wrap items-center justify-center gap-4 mt-6 pt-4 border-t border-slate-800/80 w-full text-xs sm:text-sm text-slate-300">
            {/* Ticking sound toggle */}
            <button
              type="button"
              onClick={() => setTickingEnabled(!tickingEnabled)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border transition ${
                tickingEnabled
                  ? 'bg-amber-400 text-slate-950 font-bold border-amber-300'
                  : 'bg-slate-900/90 text-slate-300 border-slate-700 hover:text-white'
              }`}
            >
              {tickingEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              초침 소리 ({tickingEnabled ? 'ON' : 'OFF'})
            </button>

            {/* Alarm Sound Type Selector */}
            <div className="flex items-center gap-1.5 bg-slate-900/90 px-3 py-1.5 rounded-xl border border-slate-700">
              <span className="text-slate-400 font-semibold">종료 알림:</span>
              <select
                value={soundType}
                onChange={(e) => {
                  const val = e.target.value as SoundType;
                  onSoundTypeChange(val);
                  playCompletionSound(val);
                }}
                className="bg-slate-950 text-amber-300 font-bold rounded-lg px-2 py-0.5 border border-slate-700 focus:outline-none"
              >
                <option value="chime">🔔 학교 종소리 (Chime)</option>
                <option value="beep">🚨 삐- 경고음 (Beep)</option>
                <option value="fanfare">🎺 축하 팡파레 (Fanfare)</option>
                <option value="marimba">🎵 소프트 멜로디 (Marimba)</option>
                <option value="silent">🔕 무음 (Visual Only)</option>
              </select>
            </div>
          </div>
        )}

        {/* Stopwatch Lap List */}
        {timerMode === 'stopwatch' && laps.length > 0 && (
          <div className="mt-6 w-full max-w-md bg-slate-900/90 p-4 rounded-2xl border border-slate-700 max-h-40 overflow-y-auto">
            <div className="text-xs font-bold text-amber-400 mb-2 flex justify-between">
              <span>기록 순서</span>
              <span>경과 시간</span>
            </div>
            <div className="space-y-1 divide-y divide-slate-800">
              {laps.map((lap, index) => (
                <div key={lap.id} className="pt-1.5 flex justify-between text-sm font-mono text-slate-200">
                  <span className="text-slate-400 font-bold">Lap {laps.length - index}</span>
                  <span className="font-black text-amber-300">{lap.formatted}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
