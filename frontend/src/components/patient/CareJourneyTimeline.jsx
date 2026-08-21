import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import {
  GitBranch,
  CheckCircle2,
  Clock,
  MapPin,
  Stethoscope,
  Activity,
  ClipboardCheck,
  CalendarCheck,
  Sparkles,
  ArrowRight,
  ChevronRight
} from 'lucide-react';
import { api } from '../../services/api';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { TRANSLATIONS } from '../../lib/translations';

export function CareJourneyTimeline({ onNavigateToRoom }) {
  const currentLanguage = useSelector((state) => state.chat.language);
  const [activePreset, setActivePreset] = useState('cardiac');
  const [customQuery, setCustomQuery] = useState('I was referred for a cardiac evaluation.');
  const [currentJourney, setCurrentJourney] = useState({
    title: 'Comprehensive Cardiac Care Journey',
    estimatedTotalTimeMinutes: 80,
    steps: [
      {
        stepNumber: 1,
        title: 'Registration & Insurance Check-In',
        department: 'Main Lobby Reception',
        floor: 'Ground Floor',
        room: 'Counter 2',
        estimatedMinutes: 10,
        status: 'COMPLETED',
        description: 'MRN check, biometric identity match, and TPA pre-authorization.'
      },
      {
        stepNumber: 2,
        title: 'Cardiology Specialist Consultation',
        department: 'Cardiology Department',
        floor: 'Floor 2',
        room: 'Room 214',
        estimatedMinutes: 25,
        status: 'IN_PROGRESS',
        description: 'Clinical examination and symptom history with Dr. Sarah Jenkins.'
      },
      {
        stepNumber: 3,
        title: '12-Lead Electrocardiogram (ECG)',
        department: 'Diagnostic Cardiology',
        floor: 'Floor 2',
        room: 'Room 216',
        estimatedMinutes: 15,
        status: 'PENDING',
        description: 'Resting electrophysiological heart rhythm tracing.'
      },
      {
        stepNumber: 4,
        title: 'Central Pathology Blood Draw',
        department: 'Central Pathology Lab',
        floor: 'Floor 1',
        room: 'Room 108',
        estimatedMinutes: 15,
        status: 'PENDING',
        description: 'Lipid profile, Cardiac Troponin, and renal panel.'
      },
      {
        stepNumber: 5,
        title: 'Results Review & Follow-Up Care Plan',
        department: 'Cardiology Department',
        floor: 'Floor 2',
        room: 'Room 214',
        estimatedMinutes: 15,
        status: 'PENDING',
        description: 'Review diagnostic findings and finalize medication plan.'
      }
    ]
  });

  const [loading, setLoading] = useState(false);

  const t = TRANSLATIONS[currentLanguage]?.journey || TRANSLATIONS.en.journey;

  const handleGenerate = async (queryText) => {
    const text = queryText || customQuery;
    if (!text.trim()) return;

    setLoading(true);
    try {
      const res = await api.generateCareJourney({
        referralText: text,
        language: currentLanguage
      });

      if (res?.data) {
        setCurrentJourney(res.data);
      }
    } catch (err) {
      console.error('Care journey error:', err);
    } finally {
      setLoading(false);
    }
  };

  const markStepDone = (index) => {
    const updated = { ...currentJourney };
    updated.steps = updated.steps.map((step, idx) => {
      if (idx < index) return { ...step, status: 'COMPLETED' };
      if (idx === index) return { ...step, status: 'COMPLETED' };
      if (idx === index + 1) return { ...step, status: 'IN_PROGRESS' };
      return { ...step, status: 'PENDING' };
    });
    setCurrentJourney(updated);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-clinical-700 via-brand-700 to-clinical-800 p-6 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md">
              <GitBranch className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight">{t.title}</h2>
              <p className="text-xs sm:text-sm text-clinical-100">{t.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-2xl backdrop-blur-md border border-white/20">
            <Clock className="h-4 w-4 text-brand-300" />
            <div className="text-xs">
              <span className="text-brand-200 block text-[10px] uppercase font-bold">Total Duration</span>
              <span className="font-extrabold text-white">~{currentJourney.estimatedTotalTimeMinutes || 75} mins</span>
            </div>
          </div>
        </div>

        {/* Preset Pathways Quick Selector */}
        <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-white/15">
          <span className="text-xs font-semibold text-clinical-200 self-center mr-1">
            Presets:
          </span>
          <button
            onClick={() => {
              setActivePreset('cardiac');
              setCustomQuery('I was referred for a cardiac evaluation.');
              handleGenerate('I was referred for a cardiac evaluation.');
            }}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
              activePreset === 'cardiac'
                ? 'bg-white text-clinical-900 shadow-sm'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            🫀 Cardiac Evaluation Pathway
          </button>

          <button
            onClick={() => {
              setActivePreset('ortho');
              setCustomQuery('Referred for bilateral knee osteoarthritis evaluation.');
              handleGenerate('Referred for bilateral knee osteoarthritis evaluation.');
            }}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
              activePreset === 'ortho'
                ? 'bg-white text-clinical-900 shadow-sm'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            🦴 Orthopedic Joint Pathway
          </button>

          <button
            onClick={() => {
              setActivePreset('general');
              setCustomQuery('General outpatient health review.');
              handleGenerate('General outpatient health review.');
            }}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
              activePreset === 'general'
                ? 'bg-white text-clinical-900 shadow-sm'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            🏥 General Outpatient Pathway
          </button>
        </div>
      </div>

      {/* Visual Timeline Stepper */}
      <Card>
        <CardHeader className="border-b border-slate-100 pb-4 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Activity className="h-5 w-5 text-clinical-600" />
              {currentJourney.title}
            </CardTitle>
            <Badge variant="clinical">{currentJourney.steps.length} Milestones</Badge>
          </div>
        </CardHeader>

        <CardContent className="pt-6">
          <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-200 dark:border-slate-700 space-y-8 my-2">
            {currentJourney.steps.map((step, idx) => {
              const isDone = step.status === 'COMPLETED';
              const isCurrent = step.status === 'IN_PROGRESS';

              return (
                <div key={idx} className="relative group">
                  {/* Stepper Node Icon */}
                  <div
                    onClick={() => markStepDone(idx)}
                    className={`absolute -left-[35px] sm:-left-[43px] flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border-2 transition-all cursor-pointer ${
                      isDone
                        ? 'border-emerald-500 bg-emerald-500 text-white shadow-md shadow-emerald-500/30'
                        : isCurrent
                        ? 'border-brand-600 bg-white dark:bg-slate-900 text-brand-600 ring-4 ring-brand-400/20'
                        : 'border-slate-300 bg-white dark:bg-slate-900 text-slate-400'
                    }`}
                    title="Click to toggle step status"
                  >
                    {isDone ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <span className="text-xs font-black">{idx + 1}</span>
                    )}
                  </div>

                  {/* Step Card */}
                  <div
                    className={`rounded-2xl p-4 sm:p-5 border transition-all ${
                      isCurrent
                        ? 'border-brand-500 bg-brand-50/40 dark:bg-brand-950/30 shadow-md ring-1 ring-brand-400/30'
                        : isDone
                        ? 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/60 opacity-90'
                        : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                            {step.title}
                          </h4>
                          {isCurrent && (
                            <Badge variant="brand" className="animate-pulse text-[10px]">
                              Current Step
                            </Badge>
                          )}
                          {isDone && (
                            <Badge variant="success" className="text-[10px]">
                              Completed
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {step.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                        <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-brand-600" />
                          ~{step.estimatedMinutes} mins
                        </span>
                      </div>
                    </div>

                    {/* Step Location & Action */}
                    <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                        <MapPin className="h-4 w-4 text-rose-500 shrink-0" />
                        <span className="font-bold">{step.department}</span>
                        <span className="text-slate-400">•</span>
                        <span>{step.floor} ({step.room})</span>
                      </div>

                      <Button
                        size="sm"
                        variant={isCurrent ? 'primary' : 'outline'}
                        onClick={() => {
                          if (onNavigateToRoom) {
                            onNavigateToRoom({
                              departmentName: step.department,
                              room: step.room,
                              floor: step.floor.includes('2') ? 2 : step.floor.includes('1') ? 1 : 0
                            });
                          }
                        }}
                        className="text-xs"
                      >
                        Navigate to {step.room}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
