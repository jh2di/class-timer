import React, { useState, useEffect, useCallback } from 'react';
import { ColorTheme, DisplayLayout, FontSize, PresetItem, SoundType, TimerMode, TrafficSignal } from './types';
import { COLOR_THEMES, DEFAULT_PRESETS } from './data/presets';
import { ClassroomDisplay } from './components/ClassroomDisplay';
import { ControlPanel } from './components/ControlPanel';

export default function App() {
  // State initialization with sensible classroom defaults
  const [title, setTitle] = useState<string>(DEFAULT_PRESETS[0].title);
  const [subtitle, setSubtitle] = useState<string>(DEFAULT_PRESETS[0].subtitle || '');
  const [currentTheme, setCurrentTheme] = useState<ColorTheme>(COLOR_THEMES[0]); // Yellow & Black high-contrast default
  const [layout, setLayout] = useState<DisplayLayout>('split');
  const [fontSize, setFontSize] = useState<FontSize>('huge');
  const [timerMode, setTimerMode] = useState<TimerMode>('timer');
  const [initialTimerSeconds, setInitialTimerSeconds] = useState<number>(600); // 10 minutes default
  const [soundType, setSoundType] = useState<SoundType>('chime');
  const [signal, setSignal] = useState<TrafficSignal>('green');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Apply Preset
  const handleApplyPreset = useCallback((preset: PresetItem) => {
    setTitle(preset.title);
    setSubtitle(preset.subtitle || '');
    if (preset.durationMinutes > 0) {
      setInitialTimerSeconds(preset.durationMinutes * 60 + preset.durationSeconds);
      setTimerMode('timer');
    }
    if (preset.themeId) {
      const foundTheme = COLOR_THEMES.find((t) => t.id === preset.themeId);
      if (foundTheme) setCurrentTheme(foundTheme);
    }
    if (preset.signal) {
      setSignal(preset.signal);
    }
    if (preset.soundType) {
      setSoundType(preset.soundType);
    }
  }, []);

  // Custom Time Apply
  const handleCustomTimeApply = (minutes: number) => {
    setInitialTimerSeconds(minutes * 60);
    setTimerMode('timer');
  };

  // Fullscreen Toggle
  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.warn(`Error attempting to enable fullscreen: ${err.message}`);
      });
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch((err) => {
          console.warn(`Error attempting to exit fullscreen: ${err.message}`);
        });
      }
      setIsFullscreen(false);
    }
  }, []);

  // Keyboard shortcut handlers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore shortcut when typing in input or textarea
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      if (e.code === 'KeyF') {
        e.preventDefault();
        toggleFullscreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleFullscreen]);

  return (
    <div className={`min-h-screen w-full font-sans antialiased flex flex-col relative overflow-hidden transition-colors duration-500 ${currentTheme.bgClass}`}>
      {/* High-visibility Display Container */}
      <ClassroomDisplay
        title={title}
        subtitle={subtitle}
        onTitleChange={setTitle}
        onSubtitleChange={setSubtitle}
        theme={currentTheme}
        layout={layout}
        fontSize={fontSize}
        onFontSizeChange={setFontSize}
        timerMode={timerMode}
        onTimerModeChange={setTimerMode}
        initialTimerSeconds={initialTimerSeconds}
        soundType={soundType}
        onSoundTypeChange={setSoundType}
        signal={signal}
        onSignalChange={setSignal}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
      />

      {/* Floating Collapsible Teacher Toolbar */}
      <ControlPanel
        currentTheme={currentTheme}
        onSelectTheme={setCurrentTheme}
        layout={layout}
        onSelectLayout={setLayout}
        onApplyPreset={handleApplyPreset}
        onCustomTimeApply={handleCustomTimeApply}
        soundType={soundType}
        onSoundTypeChange={setSoundType}
        signal={signal}
        onSignalChange={setSignal}
        timerMode={timerMode}
        onTimerModeChange={setTimerMode}
      />
    </div>
  );
}
