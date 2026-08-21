import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Accessibility,
  Eye,
  Ear,
  HeartHandshake,
  Sun,
  Type,
  CheckCircle2
} from 'lucide-react';
import {
  setAccessibilityMode,
  toggleHighContrast,
  toggleLargeText
} from '../../store/accessibilitySlice';
import { TRANSLATIONS } from '../../lib/translations';

export function AccessibilityToolbar({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const currentLanguage = useSelector((state) => state.chat.language);
  const { mode, highContrast, largeText } = useSelector((state) => state.accessibility);

  const t = TRANSLATIONS[currentLanguage]?.accessibility || TRANSLATIONS.en.accessibility;

  if (!isOpen) return null;

  const modes = [
    {
      id: 'STANDARD',
      title: t.standard,
      desc: 'Fastest walking route with standard signage.',
      icon: Accessibility,
      color: 'border-slate-300 dark:border-slate-700'
    },
    {
      id: 'WHEELCHAIR',
      title: t.wheelchair,
      desc: 'Avoids all stairs. Highlights ramps, elevators, and wide corridors.',
      icon: HeartHandshake,
      color: 'border-blue-400 bg-blue-50/50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300'
    },
    {
      id: 'BLIND',
      title: t.blind,
      desc: 'Automatic voice guidance, tactile strips, and acoustic cues.',
      icon: Eye,
      color: 'border-purple-400 bg-purple-50/50 dark:bg-purple-950/30 text-purple-700 dark:text-purple-300'
    },
    {
      id: 'DEAF',
      title: t.deaf,
      desc: 'High-visibility visual beacons, flash indicators, and detailed maps.',
      icon: Ear,
      color: 'border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300'
    },
    {
      id: 'ELDERLY',
      title: t.elderly,
      desc: 'Large typography, gentle walking pace, and resting bench waypoints.',
      icon: Sun,
      color: 'border-amber-400 bg-amber-50/50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300'
    }
  ];

  return (
    <div className="border-b border-amber-200 bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 p-4 dark:border-amber-900/60 dark:from-slate-900 dark:via-amber-950/30 dark:to-slate-900 shadow-inner">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between pb-3">
          <div className="flex items-center gap-2">
            <Accessibility className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">
              {t.title} - Inclusive Patient Experience
            </h4>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => dispatch(toggleHighContrast())}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
                highContrast
                  ? 'bg-amber-600 text-white'
                  : 'bg-white text-slate-700 border border-slate-300 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
              {t.highContrast} {highContrast ? '✓' : ''}
            </button>

            <button
              onClick={() => dispatch(toggleLargeText())}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
                largeText
                  ? 'bg-amber-600 text-white'
                  : 'bg-white text-slate-700 border border-slate-300 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Type className="h-3.5 w-3.5" />
              {t.largeText} {largeText ? '✓' : ''}
            </button>

            <button
              onClick={onClose}
              className="text-xs text-slate-500 hover:text-slate-800 dark:text-slate-400 underline ml-2"
            >
              Close
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
          {modes.map((m) => {
            const Icon = m.icon;
            const isSelected = mode === m.id;
            return (
              <button
                key={m.id}
                onClick={() => dispatch(setAccessibilityMode(m.id))}
                className={`relative flex flex-col items-start p-3 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'border-2 border-amber-500 bg-white dark:bg-slate-800 shadow-md ring-2 ring-amber-400/30'
                    : 'bg-white/80 dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 hover:border-amber-300'
                }`}
              >
                {isSelected && (
                  <CheckCircle2 className="absolute top-2 right-2 h-4 w-4 text-amber-600 dark:text-amber-400" />
                )}
                <div className="flex items-center gap-2 mb-1">
                  <div className="p-1.5 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-bold text-xs text-slate-900 dark:text-white">
                    {m.title}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-2">
                  {m.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
