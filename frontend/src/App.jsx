import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Navbar } from './components/layout/Navbar';
import { AccessibilityToolbar } from './components/layout/AccessibilityToolbar';
import { RoleGuard } from './components/layout/RoleGuard';
import { AIAssistantChat } from './components/patient/AIAssistantChat';
import { InteractiveHospitalMap } from './components/patient/InteractiveHospitalMap';
import { MedicalSimplifierView } from './components/patient/MedicalSimplifierView';
import { CareJourneyTimeline } from './components/patient/CareJourneyTimeline';
import { OperationsDashboard } from './components/hospital/OperationsDashboard';
import { FHIRResourceInspector } from './components/fhir/FHIRResourceInspector';
import { VoiceAssistantModal } from './components/patient/VoiceAssistantModal';
import { DocumentVault } from './components/patient/DocumentVault';
import { Eye, ShieldCheck } from 'lucide-react';
import { TRANSLATIONS } from './lib/translations';

// Which tabs each role is allowed to see — mirrors Navbar.jsx TAB_ROLES
const ROLE_ALLOWED_TABS = {
  PATIENT:        ['chat', 'map', 'simplifier', 'journey', 'vault'],
  HOSPITAL_ADMIN: ['chat', 'map', 'simplifier', 'operations', 'fhir'],
  CLINIC_STAFF:   ['chat', 'map', 'simplifier', 'operations', 'fhir'],
};

// First (default) tab per role
const ROLE_DEFAULT_TAB = {
  PATIENT:        'chat',
  HOSPITAL_ADMIN: 'operations',
  CLINIC_STAFF:   'operations',
};

export default function App() {
  const [activeTab, setActiveTab] = useState('chat');
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const [isAccessibilityOpen, setIsAccessibilityOpen] = useState(false);

  const currentLanguage = useSelector((state) => state.chat.language);
  const accessibility = useSelector((state) => state.accessibility);
  const user = useSelector((state) => state.auth.user);

  const currentRole = user?.role || 'PATIENT';
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  // ── Auto-reset active tab when role changes ──────────────────────
  // If the new role doesn't include the current tab, jump to that role's default tab.
  useEffect(() => {
    const allowed = ROLE_ALLOWED_TABS[currentRole] || ROLE_ALLOWED_TABS.PATIENT;
    if (!allowed.includes(activeTab)) {
      setActiveTab(ROLE_DEFAULT_TAB[currentRole] || 'chat');
    }
  }, [currentRole]); // eslint-disable-line react-hooks/exhaustive-deps

  // Accessibility CSS classes
  const containerClasses = [
    'min-h-screen flex flex-col',
    accessibility.highContrast ? 'accessibility-high-contrast' : '',
    accessibility.largeText ? 'accessibility-large-text' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={containerClasses}>
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenVoiceModal={() => setIsVoiceModalOpen(true)}
        onToggleAccessibility={() => setIsAccessibilityOpen(!isAccessibilityOpen)}
      />

      {/* Accessibility Settings Toolbar */}
      <AccessibilityToolbar
        isOpen={isAccessibilityOpen}
        onClose={() => setIsAccessibilityOpen(false)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">

        {/* ── Tabs visible to ALL roles ─────────────────────── */}
        {activeTab === 'chat' && (
          <AIAssistantChat
            onNavigateToMap={() => setActiveTab('map')}
            onNavigateToJourney={() => setActiveTab('journey')}
          />
        )}

        {activeTab === 'map' && <InteractiveHospitalMap />}

        {activeTab === 'simplifier' && <MedicalSimplifierView />}

        {/* ── PATIENT-only tabs ────────────────────────────── */}
        {activeTab === 'journey' && (
          <RoleGuard roles={['PATIENT']}>
            <CareJourneyTimeline
              onNavigateToRoom={() => setActiveTab('map')}
            />
          </RoleGuard>
        )}

        {activeTab === 'vault' && (
          <RoleGuard roles={['PATIENT']}>
            <DocumentVault />
          </RoleGuard>
        )}

        {/* ── ADMIN + STAFF tabs ───────────────────────────── */}
        {activeTab === 'operations' && (
          <RoleGuard roles={['HOSPITAL_ADMIN', 'CLINIC_STAFF']}>
            <OperationsDashboard />
          </RoleGuard>
        )}

        {activeTab === 'fhir' && (
          <RoleGuard roles={['HOSPITAL_ADMIN', 'CLINIC_STAFF']}>
            <FHIRResourceInspector />
          </RoleGuard>
        )}
      </main>

      {/* Voice Assistant Modal */}
      <VoiceAssistantModal
        isOpen={isVoiceModalOpen}
        onClose={() => setIsVoiceModalOpen(false)}
        onNavigateToMap={() => setActiveTab('map')}
      />

      {/* Footer */}
      <footer className="border-t border-slate-200/80 bg-white/80 py-4 text-center text-xs text-slate-500 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-400">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300">
            <Eye className="h-4 w-4 text-brand-600" />
            <span>GuardianEye Platform</span>
            <span className="text-slate-400">•</span>
            <span className="text-xs font-normal">"Guiding Every Patient Through Healthcare, Intelligently."</span>
          </div>
          <div className="flex items-center gap-3 text-[11px]">
            <span className="flex items-center gap-1 text-emerald-600 font-bold">
              <ShieldCheck className="h-3.5 w-3.5" />
              SMART-on-FHIR R4 Compliant
            </span>
            <span>•</span>
            <span>HIPAA-Aligned Logging</span>
            <span>•</span>
            <span className="text-brand-600 font-bold">Multi-Agent LangGraph RAG</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

