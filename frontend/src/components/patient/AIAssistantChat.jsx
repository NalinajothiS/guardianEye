import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Compass,
  FileText,
  GitBranch,
  ShieldCheck,
  Sparkles,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowRight,
  Info
} from 'lucide-react';
import { addMessage, setLoading, setVoiceListening, setAudioPlaying } from '../../store/chatSlice';
import { setActiveRoute } from '../../store/navigationSlice';
import { api } from '../../services/api';
import { speechRecognition } from '../../services/speechRecognition';
import { textToSpeech } from '../../services/textToSpeech';
import { TRANSLATIONS } from '../../lib/translations';

export function AIAssistantChat({ onNavigateToMap, onNavigateToJourney }) {
  const dispatch = useDispatch();
  const [inputQuery, setInputQuery] = useState('');
  const messagesEndRef = useRef(null);

  const { messages, language, loading, isVoiceListening, isAudioPlaying } = useSelector(
    (state) => state.chat
  );
  const accessibilityMode = useSelector((state) => state.accessibility.mode);
  const audioFeedbackEnabled = useSelector((state) => state.accessibility.audioFeedbackEnabled);

  const t = TRANSLATIONS[language]?.chat || TRANSLATIONS.en.chat;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (queryText) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim()) return;

    // Add user message to chat
    dispatch(
      addMessage({
        sender: 'user',
        text: textToSend
      })
    );
    setInputQuery('');
    dispatch(setLoading(true));

    try {
      const response = await api.sendChatMessage({
        query: textToSend,
        language,
        accessibilityMode
      });

      if (response?.data) {
        const aiData = response.data;
        dispatch(
          addMessage({
            sender: 'ai',
            text: aiData.text,
            speechText: aiData.speechText,
            intent: aiData.intent,
            confidence: aiData.confidence,
            navigation: aiData.navigation,
            medicalSimplification: aiData.medicalSimplification,
            careJourney: aiData.careJourney,
            ragSources: aiData.ragSources
          })
        );

        // Auto TTS if audio feedback is enabled or user used voice
        if (audioFeedbackEnabled && aiData.speechText) {
          dispatch(setAudioPlaying(true));
          textToSpeech.speak({
            text: aiData.speechText,
            language: aiData.language || language,
            onEnd: () => dispatch(setAudioPlaying(false)),
            onError: () => dispatch(setAudioPlaying(false))
          });
        }
      }
    } catch (err) {
      console.error('Chat error:', err);
      dispatch(
        addMessage({
          sender: 'ai',
          text:
            language === 'ta'
              ? 'மன்னிக்கவும், தகவலைப் பெறுவதில் சிக்கல் ஏற்பட்டது. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.'
              : 'I apologize, an error occurred while retrieving hospital data. Please try again.',
          intent: 'ERROR'
        })
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  const toggleVoiceInput = () => {
    if (isVoiceListening) {
      speechRecognition.stopListening();
      dispatch(setVoiceListening(false));
    } else {
      dispatch(setVoiceListening(true));
      speechRecognition.startListening({
        language,
        onResult: ({ transcript, isFinal }) => {
          setInputQuery(transcript);
          if (isFinal) {
            dispatch(setVoiceListening(false));
            handleSendMessage(transcript);
          }
        },
        onError: (err) => {
          console.error('STT error:', err);
          dispatch(setVoiceListening(false));
        },
        onEnd: () => {
          dispatch(setVoiceListening(false));
        }
      });
    }
  };

  const playTTS = (text) => {
    if (isAudioPlaying) {
      textToSpeech.stop();
      dispatch(setAudioPlaying(false));
    } else {
      dispatch(setAudioPlaying(true));
      textToSpeech.speak({
        text,
        language,
        onEnd: () => dispatch(setAudioPlaying(false)),
        onError: () => dispatch(setAudioPlaying(false))
      });
    }
  };

  const handleRouteClick = (navData) => {
    dispatch(setActiveRoute(navData));
    if (onNavigateToMap) onNavigateToMap();
  };

  return (
    <div className="flex h-[calc(100vh-10rem)] flex-col rounded-3xl border border-slate-200/80 bg-white/90 shadow-xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/90 overflow-hidden">
      {/* Chat Header */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-slate-50 to-brand-50/40 px-6 py-4 dark:border-slate-800 dark:from-slate-900 dark:to-brand-950/20">
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-md shadow-brand-500/30">
            <Sparkles className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              {t.title}
              <span className="rounded-md bg-brand-100 px-2 py-0.5 text-[10px] font-extrabold text-brand-800 dark:bg-brand-900 dark:text-brand-300 uppercase tracking-wider">
                LangGraph Multi-Agent
              </span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              {t.ragVerified}
            </p>
          </div>
        </div>

        {/* Audio control state */}
        {isAudioPlaying && (
          <button
            onClick={() => {
              textToSpeech.stop();
              dispatch(setAudioPlaying(false));
            }}
            className="flex items-center gap-1.5 rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-700 animate-pulse dark:bg-brand-950 dark:text-brand-300"
          >
            <Volume2 className="h-3.5 w-3.5" />
            Speaking... Click to Mute
          </button>
        )}
      </div>

      {/* Message Stream */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-fadeIn`}
            >
              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-3xl p-4 sm:p-5 shadow-sm transition-all ${
                  isUser
                    ? 'bg-gradient-to-br from-brand-600 to-clinical-600 text-white rounded-br-sm'
                    : 'bg-slate-100/90 text-slate-900 dark:bg-slate-800 dark:text-slate-100 rounded-bl-sm border border-slate-200/60 dark:border-slate-700/60'
                }`}
              >
                {/* Message Header */}
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <span className="text-[11px] font-bold opacity-80 uppercase tracking-wider">
                    {isUser ? 'You' : 'GuardianEye AI Agent'}
                  </span>
                  {!isUser && msg.speechText && (
                    <button
                      onClick={() => playTTS(msg.speechText)}
                      className="p-1 rounded-md text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-700 transition-colors"
                      title="Read aloud"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* Message Body */}
                <p className="text-sm sm:text-base leading-relaxed font-normal">{msg.text}</p>

                {/* Navigation Card Component (if RAG/Navigation returned) */}
                {msg.navigation && (
                  <div className="mt-3.5 rounded-2xl bg-white p-4 shadow-sm border border-slate-200 dark:bg-slate-900 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 dark:border-slate-800">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-rose-500" />
                        <span className="font-bold text-sm">{msg.navigation.departmentName}</span>
                      </div>
                      <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-extrabold text-brand-700 dark:bg-brand-950 dark:text-brand-300">
                        {msg.navigation.floorDisplay} • Room {msg.navigation.room}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 my-2.5 text-xs text-slate-600 dark:text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-brand-600" />
                        <span>Walk: ~{msg.navigation.estimatedWalkTimeMinutes} mins</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Wait: ~{msg.navigation.waitTimeMinutes} mins</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl mb-3">
                      <strong>Accessibility:</strong> {msg.navigation.accessibilityRoute}
                    </p>

                    <button
                      onClick={() => handleRouteClick(msg.navigation)}
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-brand-600 py-2.5 text-xs font-bold text-white hover:bg-brand-700 transition-all shadow-sm active:scale-98"
                    >
                      <Compass className="h-4 w-4" />
                      View Interactive Map & Turn Guidance
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}

                {/* Medical Simplification Card */}
                {msg.medicalSimplification && (
                  <div className="mt-3.5 rounded-2xl bg-amber-50/80 p-3.5 border border-amber-200 dark:bg-amber-950/40 dark:border-amber-800 text-slate-900 dark:text-slate-100">
                    <div className="flex items-center gap-2 font-bold text-xs text-amber-800 dark:text-amber-300 mb-1.5">
                      <FileText className="h-4 w-4 text-amber-600" />
                      Simplified Clinical Explanation
                    </div>
                    <p className="text-xs text-amber-900 dark:text-amber-200 mb-2 leading-relaxed">
                      {msg.medicalSimplification.simplifiedText}
                    </p>
                    <p className="text-[10px] text-amber-700/80 dark:text-amber-400 italic">
                      {msg.medicalSimplification.disclaimer}
                    </p>
                  </div>
                )}

                {/* Care Journey Dispatch Card */}
                {msg.careJourney && (
                  <div className="mt-3.5 rounded-2xl bg-clinical-50/80 p-3.5 border border-clinical-200 dark:bg-clinical-950/40 dark:border-clinical-800 text-slate-900 dark:text-slate-100">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-xs text-clinical-800 dark:text-clinical-300 flex items-center gap-1.5">
                        <GitBranch className="h-4 w-4 text-clinical-600" />
                        {msg.careJourney.title}
                      </span>
                      <span className="text-[11px] font-semibold text-clinical-700 dark:text-clinical-400">
                        {msg.careJourney.steps?.length} Steps
                      </span>
                    </div>
                    <button
                      onClick={onNavigateToJourney}
                      className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-clinical-600 py-2 text-xs font-bold text-white hover:bg-clinical-700 transition-all"
                    >
                      Open Step-by-Step Care Pathway
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 rounded-2xl bg-slate-100 px-4 py-3 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300 animate-pulse">
              <Sparkles className="h-4 w-4 text-brand-600 animate-spin" />
              GuardianEye Agents orchestrating RAG knowledge & navigation...
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Queries */}
      <div className="border-t border-slate-100 bg-slate-50/70 px-4 py-2 dark:border-slate-800 dark:bg-slate-950/50">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider shrink-0">
            {t.suggestedNext}
          </span>
          {t.quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(prompt)}
              className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:border-brand-500 hover:bg-brand-50 hover:text-brand-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 transition-all"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Input Form with Voice Support */}
      <div className="border-t border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          {/* Voice Input Button */}
          <button
            type="button"
            onClick={toggleVoiceInput}
            className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-all shadow-sm ${
              isVoiceListening
                ? 'bg-rose-600 text-white animate-bounce ring-4 ring-rose-400/30'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
            title={isVoiceListening ? t.stopListening : t.speak}
          >
            {isVoiceListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </button>

          {/* Text Input */}
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder={isVoiceListening ? t.listening : t.placeholder}
            className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:focus:bg-slate-900 transition-all"
          />

          {/* Send Button */}
          <button
            type="submit"
            disabled={!inputQuery.trim() || loading}
            className="flex h-11 items-center justify-center gap-2 rounded-2xl bg-brand-600 px-5 font-bold text-white shadow-md shadow-brand-500/20 hover:bg-brand-700 disabled:opacity-40 disabled:pointer-events-none transition-all active:scale-95"
          >
            <Send className="h-4 w-4" />
            <span className="hidden sm:inline">{t.send}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
