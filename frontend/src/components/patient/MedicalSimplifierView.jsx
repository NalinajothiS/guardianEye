import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import {
  FileText,
  Sparkles,
  Volume2,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  Globe,
  BookOpen
} from 'lucide-react';
import { api } from '../../services/api';
import { textToSpeech } from '../../services/textToSpeech';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { TRANSLATIONS } from '../../lib/translations';

export function MedicalSimplifierView() {
  const currentLanguage = useSelector((state) => state.chat.language);
  const [selectedLang, setSelectedLang] = useState(currentLanguage || 'en');
  const [inputText, setInputText] = useState('Hypertension with elevated systolic blood pressure.');
  const [simplifiedResult, setSimplifiedResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const t = TRANSLATIONS[selectedLang]?.simplifier || TRANSLATIONS.en.simplifier;

  const handleSimplify = async (customText) => {
    const textToProcess = customText || inputText;
    if (!textToProcess.trim()) return;

    setLoading(true);
    try {
      const response = await api.simplifyMedicalTerm({
        medicalText: textToProcess,
        language: selectedLang
      });

      if (response?.data) {
        setSimplifiedResult(response.data);
      }
    } catch (err) {
      console.error('Simplifier error:', err);
    } finally {
      setLoading(false);
    }
  };

  const playAudio = () => {
    if (simplifiedResult?.simplifiedText) {
      textToSpeech.speak({
        text: simplifiedResult.simplifiedText,
        language: selectedLang
      });
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 p-6 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md">
            <BookOpen className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">{t.title}</h2>
            <p className="text-xs sm:text-sm text-amber-100">{t.subtitle}</p>
          </div>
        </div>

        {/* Safety Guardrail Banner */}
        <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-black/20 p-3 text-xs text-amber-50 backdrop-blur-sm border border-white/10">
          <ShieldAlert className="h-4 w-4 shrink-0 text-amber-300 mt-0.5" />
          <span>
            <strong>Safety & Ethical Guardrail:</strong> GuardianEye simplifies clinical terminology into accessible plain language for patient clarity. The system does not diagnose diseases or prescribe treatments.
          </span>
        </div>
      </div>

      {/* Main Interactive Card */}
      <Card>
        <CardHeader className="border-b border-slate-100 pb-4 dark:border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <CardTitle className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="h-5 w-5 text-amber-600" />
              Clinical Terminology Input
            </CardTitle>

            {/* Target Language Switcher */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">Output Language:</span>
              <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                <Globe className="h-3.5 w-3.5 text-slate-400 ml-1" />
                <select
                  value={selectedLang}
                  onChange={(e) => setSelectedLang(e.target.value)}
                  className="bg-transparent text-xs font-bold text-slate-700 dark:text-slate-200 outline-none pr-1 cursor-pointer"
                >
                  <option value="en">English</option>
                  <option value="ta">தமிழ் (Tamil)</option>
                  <option value="hi">हिन्दी (Hindi)</option>
                  <option value="te">తెలుగు (Telugu)</option>
                </select>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4 pt-4">
          {/* Preset Clinical Samples */}
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
              {t.sampleRecords}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {t.samples.map((sample, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setInputText(sample.text);
                    handleSimplify(sample.text);
                  }}
                  className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-left hover:border-amber-400 hover:bg-amber-50/50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800 transition-all text-xs"
                >
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 block">
                      {sample.label}
                    </span>
                    <span className="text-[11px] text-slate-500 line-clamp-1">{sample.text}</span>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400 shrink-0 ml-2" />
                </button>
              ))}
            </div>
          </div>

          {/* Textarea Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              {t.inputLabel}
            </label>
            <textarea
              rows={3}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="e.g. Follow-up with cardiology for arrhythmia evaluation..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          {/* Simplify Button */}
          <Button
            onClick={() => handleSimplify()}
            disabled={!inputText.trim() || loading}
            className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 animate-spin" />
                Simplifying Medical Jargon...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                {t.buttonText}
              </span>
            )}
          </Button>

          {/* Simplified Output Card */}
          {simplifiedResult && (
            <div className="mt-6 rounded-2xl border-2 border-emerald-300 bg-emerald-50/70 p-5 dark:border-emerald-800 dark:bg-emerald-950/40 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-emerald-200/80 pb-3 dark:border-emerald-800">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  <span className="font-extrabold text-sm text-emerald-900 dark:text-emerald-200">
                    {t.outputLabel}
                  </span>
                </div>
                <button
                  onClick={playAudio}
                  className="flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-emerald-800 shadow-xs hover:bg-emerald-100 dark:bg-slate-800 dark:text-emerald-300 transition-colors"
                >
                  <Volume2 className="h-4 w-4" />
                  Listen
                </button>
              </div>

              <p className="mt-3 text-sm sm:text-base font-medium text-slate-900 dark:text-white leading-relaxed">
                {simplifiedResult.simplifiedText}
              </p>

              <div className="mt-4 pt-3 border-t border-emerald-200/60 dark:border-emerald-800 text-[11px] text-emerald-800/80 dark:text-emerald-400">
                {simplifiedResult.disclaimer}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
