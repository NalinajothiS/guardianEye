import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import {
  Building2,
  Users,
  FileCheck,
  PhoneMissed,
  BarChart3,
  Sparkles,
  Activity,
  RefreshCw
} from 'lucide-react';
import { AIInsightsWidget } from './AIInsightsWidget';
import { RealTimePatientQueue } from './RealTimePatientQueue';
import { ReferralTriageTable } from './ReferralTriageTable';
import { MissedFollowUpsAlerts } from './MissedFollowUpsAlerts';
import { AnalyticsCharts } from './AnalyticsCharts';
import { Badge } from '../ui/Badge';
import { TRANSLATIONS } from '../../lib/translations';

export function OperationsDashboard() {
  const currentLanguage = useSelector((state) => state.chat.language);
  const [activeTab, setActiveTab] = useState('insights');

  const t = TRANSLATIONS[currentLanguage]?.hospitalOps || TRANSLATIONS.en.hospitalOps;

  const tabs = [
    { id: 'insights', label: 'AI Operational Intelligence', icon: Sparkles },
    { id: 'queue', label: t.patientQueueTab, icon: Users },
    { id: 'referrals', label: t.referralTriageTab, icon: FileCheck },
    { id: 'recalls', label: t.missedFollowUpTab, icon: PhoneMissed },
    { id: 'analytics', label: t.analyticsTab, icon: BarChart3 }
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Operations Command Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-slate-900 via-brand-950 to-slate-900 p-6 text-white shadow-xl border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600/30 text-brand-400 backdrop-blur-md border border-brand-500/30">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">{t.title}</h2>
            <p className="text-xs sm:text-sm text-slate-300">{t.subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="brand" className="text-xs py-1.5 px-3">
            ● Hospital Command Live
          </Badge>
        </div>
      </div>

      {/* Sub Tab Navigation */}
      <div className="flex items-center gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-2 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold transition-all shrink-0 ${
                isActive
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20'
                  : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Active Tab View */}
      <div className="pt-2">
        {activeTab === 'insights' && <AIInsightsWidget />}
        {activeTab === 'queue' && <RealTimePatientQueue />}
        {activeTab === 'referrals' && <ReferralTriageTable />}
        {activeTab === 'recalls' && <MissedFollowUpsAlerts />}
        {activeTab === 'analytics' && <AnalyticsCharts />}
      </div>
    </div>
  );
}
