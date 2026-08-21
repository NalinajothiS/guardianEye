import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Eye,
  Activity,
  Compass,
  FileText,
  GitBranch,
  Building2,
  Database,
  Globe,
  UserCheck,
  Volume2,
  Accessibility,
  FolderLock
} from 'lucide-react';
import { setLanguage } from '../../store/chatSlice';
import { switchRole } from '../../store/authSlice';
import { TRANSLATIONS } from '../../lib/translations';

// ─── Role metadata ────────────────────────────────────────────────
const ROLE_META = {
  PATIENT: {
    label: 'Patient',
    badge: 'bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300',
    icon: '🩺',
  },
  HOSPITAL_ADMIN: {
    label: 'Hospital Admin',
    badge: 'bg-brand-100 text-brand-700 border-brand-300 dark:bg-brand-950 dark:text-brand-300',
    icon: '🏥',
  },
  CLINIC_STAFF: {
    label: 'Clinic Staff',
    badge: 'bg-amber-100 text-amber-700 border-amber-300 dark:bg-amber-950 dark:text-amber-300',
    icon: '🏨',
  },
};

// ─── Tab → allowed roles mapping ─────────────────────────────────
// Tabs not listed here are visible to ALL roles.
// Listed tabs are RESTRICTED to the roles specified.
const TAB_ROLES = {
  chat:       ['PATIENT', 'HOSPITAL_ADMIN', 'CLINIC_STAFF'],
  map:        ['PATIENT', 'HOSPITAL_ADMIN', 'CLINIC_STAFF'],
  simplifier: ['PATIENT', 'HOSPITAL_ADMIN', 'CLINIC_STAFF'],
  journey:    ['PATIENT'],
  vault:      ['PATIENT'],
  operations: ['HOSPITAL_ADMIN', 'CLINIC_STAFF'],
  fhir:       ['HOSPITAL_ADMIN', 'CLINIC_STAFF'],
};

export function Navbar({ activeTab, setActiveTab, onOpenVoiceModal, onToggleAccessibility }) {
  const dispatch = useDispatch();
  const currentLanguage = useSelector((state) => state.chat.language);
  const user = useSelector((state) => state.auth.user);
  const accessibilityMode = useSelector((state) => state.accessibility.mode);

  const currentRole = user?.role || 'PATIENT';
  const roleMeta = ROLE_META[currentRole] || ROLE_META.PATIENT;
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  // All nav items — filtered below by role
  const allNavItems = [
    { id: 'chat',       label: t.nav.patientPortal,    icon: Activity  },
    { id: 'map',        label: t.nav.hospitalMap,       icon: Compass   },
    { id: 'simplifier', label: t.nav.medicalSimplifier, icon: FileText  },
    { id: 'journey',    label: t.nav.careJourney,       icon: GitBranch },
    { id: 'vault',      label: 'Document Vault',        icon: FolderLock },
    { id: 'operations', label: t.nav.hospitalOps,       icon: Building2 },
    { id: 'fhir',       label: t.nav.fhirExplorer,      icon: Database  },
  ];

  // Only keep tabs the current role is allowed to see
  const visibleNavItems = allNavItems.filter(
    (item) => !TAB_ROLES[item.id] || TAB_ROLES[item.id].includes(currentRole)
  );

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Brand + Role Badge */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-600 to-clinical-500 text-white shadow-md shadow-brand-500/20">
            <Eye className="h-6 w-6 animate-pulse" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
              Guardian<span className="text-brand-600 dark:text-brand-400">Eye</span>
            </span>
            {/* Role badge — updates dynamically when role changes */}
            <span
              className={`mt-0.5 inline-flex items-center gap-1 self-start rounded-full border px-2 py-0.5 text-[10px] font-bold leading-none ${roleMeta.badge}`}
            >
              <span>{roleMeta.icon}</span>
              <span>{roleMeta.label}</span>
            </span>
          </div>
        </div>

        {/* Desktop Navigation Tabs — role-filtered */}
        <nav className="hidden lg:flex items-center gap-1">
          {visibleNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-tab-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-brand-50 text-brand-700 shadow-sm dark:bg-brand-950/60 dark:text-brand-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? 'text-brand-600 dark:text-brand-400' : ''}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Controls: Language, Voice, Role, Accessibility */}
        <div className="flex items-center gap-2">

          {/* Language Selector */}
          <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            <Globe className="h-4 w-4 text-slate-400 ml-1.5" />
            <select
              value={currentLanguage}
              onChange={(e) => dispatch(setLanguage(e.target.value))}
              className="bg-transparent text-xs font-bold text-slate-700 dark:text-slate-200 outline-none pr-2 cursor-pointer"
            >
              <option value="en">EN (English)</option>
              <option value="ta">தமிழ் (Tamil)</option>
              <option value="hi">हिन्दी (Hindi)</option>
              <option value="te">తెలుగు (Telugu)</option>
            </select>
          </div>

          {/* Voice Assistant Shortcut */}
          <button
            onClick={onOpenVoiceModal}
            title="Open Voice Assistant (Multilingual)"
            id="btn-voice-assistant"
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-brand-600 to-clinical-600 px-3 py-2 text-xs font-bold text-white shadow-sm hover:opacity-90 active:scale-95 transition-all"
          >
            <Volume2 className="h-4 w-4" />
            <span className="hidden sm:inline">Voice Assistant</span>
          </button>

          {/* Role Switcher */}
          <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
            <UserCheck className="h-3.5 w-3.5 text-brand-600 ml-1" />
            <select
              id="role-switcher"
              value={currentRole}
              onChange={(e) => dispatch(switchRole(e.target.value))}
              className="bg-transparent text-xs font-medium text-slate-700 dark:text-slate-300 outline-none pr-1 cursor-pointer"
            >
              <option value="PATIENT">🩺 Patient (Harini)</option>
              <option value="HOSPITAL_ADMIN">🏥 Hospital Admin (CMO)</option>
              <option value="CLINIC_STAFF">🏨 Clinic Staff</option>
            </select>
          </div>

          {/* Accessibility Mode Trigger */}
          <button
            id="btn-accessibility"
            onClick={onToggleAccessibility}
            title="Accessibility Settings"
            className={`rounded-xl p-2 transition-all ${
              accessibilityMode !== 'STANDARD'
                ? 'bg-amber-100 text-amber-800 ring-2 ring-amber-400 dark:bg-amber-950 dark:text-amber-300'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
            }`}
          >
            <Accessibility className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Sub-Navigation — role-filtered */}
      <div className="flex lg:hidden overflow-x-auto border-t border-slate-200 px-4 py-2 dark:border-slate-800 gap-1">
        {visibleNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`mobile-nav-tab-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-brand-600 text-white'
                  : 'text-slate-600 bg-slate-100 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}
