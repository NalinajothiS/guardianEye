import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Mic,
  MicOff,
  Volume2,
  X,
  Globe,
  Sparkles,
  MapPin,
  CheckCircle2,
  Compass,
  ArrowRight
} from 'lucide-react';
import { setLanguage } from '../../store/chatSlice';
import { setActiveRoute } from '../../store/navigationSlice';
import { speechRecognition } from '../../services/speechRecognition';
import { textToSpeech } from '../../services/textToSpeech';
import { api } from '../../services/api';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { TRANSLATIONS } from '../../lib/translations';

export function VoiceAssistantModal({ isOpen, onClose, onNavigateToMap }) {
  const dispatch = useDispatch();
  const currentLanguage = useSelector((state) => state.chat.language);
  const accessibilityMode = useSelector((state) => state.accessibility.mode);

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [voiceResult, setVoiceResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  const quickVoiceSamples = {
    ta: [
      "எனக்கு இதய மருத்துவரை பார்க்க வேண்டும்",
      "எனது இரத்த பரிசோதனை எங்கு செய்ய வேண்டும்?",
      "ரேடியாலஜிக்கு சக்கர நாற்காலி பாதை எங்கே?"
    ],
    hi: [
      "मुझे दिल के डॉक्टर को देखना है।",
      "मुझे अपने खून की जांच कहां करानी चाहिए?",
      "रेडियोलॉजी के लिए व्हीलचेयर का रास्ता बताएं।"
    ],
    te: [
      "నాకు గుండె నిపుణుడిని కలవాలి.",
      "రక్త పరీక్ష ఎక్కడ చేయించుకోవాలి?",
      "రేడియాలజీకి వీల్‌చైర్ మార్గం ఎక్కడ?"
    ],
    en: [
      "I need to see a heart specialist.",
      "Where should I go for my blood test?",
      "Wheelchair accessible route to Radiology"
    ]
  };

  const handleVoiceSubmit = async (textToProcess) => {
    const query = textToProcess || transcript;
    if (!query.trim()) return;

    setLoading(true);
    try {
      const res = await api.sendVoiceTranscript({
        transcript: query,
        language: currentLanguage,
        accessibilityMode
      });

      if (res?.data) {
        setVoiceResult(res.data);
        // Play TTS audio
        if (res.data.speechResponse) {
          textToSpeech.speak({
            text: res.data.speechResponse,
            language: res.data.detectedLanguage || currentLanguage
          });
        }
      }
    } catch (err) {
      console.error('Voice processing error:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleMic = () => {
    if (isListening) {
      speechRecognition.stopListening();
      setIsListening(false);
    } else {
      setIsListening(true);
      setTranscript('');
      speechRecognition.startListening({
        language: currentLanguage,
        onResult: ({ transcript: resText, isFinal }) => {
          setTranscript(resText);
          if (isFinal) {
            setIsListening(false);
            handleVoiceSubmit(resText);
          }
        },
        onError: () => setIsListening(false),
        onEnd: () => setIsListening(false)
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative z-50 w-full max-w-xl rounded-3xl bg-slate-900 text-white p-6 sm:p-8 shadow-2xl border border-slate-700 overflow-hidden">
        {/* Top Controls */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-brand-400" />
            <h3 className="font-extrabold text-base sm:text-lg tracking-tight">
              Multilingual Voice Navigation
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {/* Language Picker */}
            <div className="flex items-center gap-1 rounded-xl bg-slate-800 px-2 py-1 border border-slate-700">
              <Globe className="h-3.5 w-3.5 text-slate-400" />
              <select
                value={currentLanguage}
                onChange={(e) => dispatch(setLanguage(e.target.value))}
                className="bg-transparent text-xs font-bold text-white outline-none cursor-pointer pr-1"
              >
                <option value="en">English</option>
                <option value="ta">தமிழ்</option>
                <option value="hi">हिन्दी</option>
                <option value="te">తెలుగు</option>
              </select>
            </div>

            <button
              onClick={onClose}
              className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Visualizer & Mic Area */}
        <div className="py-8 text-center flex flex-col items-center">
          {/* Animated Waveform Rings */}
          <div className="relative flex items-center justify-center mb-6">
            {isListening && (
              <>
                <div className="absolute h-36 w-36 rounded-full bg-brand-500/20 animate-ping" />
                <div className="absolute h-28 w-28 rounded-full bg-brand-500/40 animate-pulse" />
              </>
            )}

            <button
              onClick={toggleMic}
              className={`relative z-10 flex h-20 w-20 items-center justify-center rounded-full shadow-2xl transition-transform active:scale-95 ${
                isListening
                  ? 'bg-rose-600 text-white ring-4 ring-rose-400/50'
                  : 'bg-gradient-to-tr from-brand-600 to-clinical-500 text-white hover:opacity-95'
              }`}
            >
              {isListening ? <MicOff className="h-8 w-8" /> : <Mic className="h-8 w-8" />}
            </button>
          </div>

          <p className="font-bold text-sm text-slate-200">
            {isListening ? 'Listening in real-time... Speak now' : 'Tap the microphone or select a prompt below'}
          </p>

          {/* Transcript Display */}
          {transcript && (
            <div className="mt-4 w-full rounded-2xl bg-slate-800/80 p-4 border border-slate-700 text-center text-sm font-semibold text-brand-300">
              "{transcript}"
            </div>
          )}

          {loading && (
            <div className="mt-4 flex items-center gap-2 text-xs text-brand-400 animate-pulse">
              <Sparkles className="h-4 w-4 animate-spin" />
              Processing speech intent & querying RAG hospital knowledge...
            </div>
          )}
        </div>

        {/* Sample Voice Prompts */}
        <div className="space-y-2 mb-4">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block text-center">
            Or Click A Simulated Voice Prompt:
          </span>
          <div className="grid grid-cols-1 gap-2">
            {(quickVoiceSamples[currentLanguage] || quickVoiceSamples.en).map((sample, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setTranscript(sample);
                  handleVoiceSubmit(sample);
                }}
                className="flex items-center justify-between rounded-xl bg-slate-800/90 p-3 text-left text-xs font-medium text-slate-200 hover:bg-slate-700 hover:text-white border border-slate-700/60 transition-all"
              >
                <span>"{sample}"</span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400 shrink-0 ml-2" />
              </button>
            ))}
          </div>
        </div>

        {/* Voice AI Result Response Card */}
        {voiceResult && (
          <div className="rounded-2xl bg-gradient-to-b from-brand-950/80 to-slate-900 p-4 border border-brand-800 animate-fadeIn space-y-3">
            <div className="flex items-center justify-between border-b border-brand-900/80 pb-2">
              <span className="text-xs font-extrabold text-brand-300 flex items-center gap-1.5">
                <Volume2 className="h-4 w-4" />
                AI Voice Response ({voiceResult.detectedLanguage?.toUpperCase()})
              </span>
              <button
                onClick={() =>
                  textToSpeech.speak({
                    text: voiceResult.speechResponse,
                    language: voiceResult.detectedLanguage
                  })
                }
                className="text-[11px] font-bold text-brand-400 hover:underline"
              >
                Replay Audio
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
              {voiceResult.textResponse}
            </p>

            {voiceResult.navigation && (
              <div className="rounded-xl bg-slate-800/80 p-3 border border-slate-700 flex items-center justify-between">
                <div>
                  <div className="font-bold text-xs text-white">
                    {voiceResult.navigation.departmentName}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {voiceResult.navigation.floorDisplay} • Room {voiceResult.navigation.room}
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => {
                    dispatch(setActiveRoute(voiceResult.navigation));
                    onClose();
                    if (onNavigateToMap) onNavigateToMap();
                  }}
                  className="text-xs"
                >
                  <Compass className="h-3.5 w-3.5" />
                  View Map
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
