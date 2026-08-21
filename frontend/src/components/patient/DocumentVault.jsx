import React from 'react';
import {
  FileText,
  Download,
  Eye,
  ShieldCheck,
  Calendar,
  Activity,
  User,
  Heart
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export function DocumentVault() {
  const documents = [
    {
      id: 'doc-01',
      title: 'Discharge Summary & Cardiology Referral Note',
      issuer: 'Adyar Primary Healthcare Center',
      date: '2026-08-18',
      type: 'Clinical Referral',
      fhirResourceType: 'ServiceRequest/ref-701',
      summary: 'Patient evaluated for episodic palpitations and elevated systolic BP (142 mmHg). Referred for 12-lead ECG and Echo at GuardianEye Memorial Hospital.',
      simplified: 'Your clinic doctor noted elevated blood pressure and irregular heart flutter, and referred you to the hospital heart specialist for ECG testing.'
    },
    {
      id: 'doc-02',
      title: 'Central Diagnostic Blood Panel Report',
      issuer: 'GuardianEye Pathology Laboratory',
      date: '2026-08-20',
      type: 'Laboratory Observation',
      fhirResourceType: 'Observation/obs-901',
      summary: 'Systolic BP: 142 mmHg (High), Diastolic BP: 92 mmHg (High), Fasting Blood Glucose: 104 mg/dL (Normal).',
      simplified: 'Your blood pressure is slightly elevated above normal targets. Blood sugar level is in the healthy range.'
    },
    {
      id: 'doc-03',
      title: 'Insurance Cashless Pre-Authorization Approval',
      issuer: 'Star Health TPA Desk',
      date: '2026-08-21',
      type: 'Insurance TPA',
      fhirResourceType: 'Coverage/cov-110',
      summary: 'Pre-authorization granted for outpatient cardiac diagnostics and consultations at 100% cashless tier.',
      simplified: 'Your health insurance has approved cashless coverage for your consultations and tests today.'
    }
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-slate-900 via-brand-950 to-slate-900 p-6 text-white shadow-xl border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600/30 text-brand-400 backdrop-blur-md border border-brand-500/30">
            <FileText className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">Patient Document Vault</h2>
            <p className="text-xs sm:text-sm text-slate-300">
              SMART-on-FHIR clinical summaries and plain-language medical records.
            </p>
          </div>
        </div>

        <Badge variant="brand" className="text-xs self-start sm:self-center">
          MRN-784920 (Harini Sundararaman)
        </Badge>
      </div>

      <div className="space-y-4">
        {documents.map((doc) => (
          <Card key={doc.id} className="hover:border-brand-300 dark:hover:border-brand-800">
            <CardHeader className="pb-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant="clinical">{doc.type}</Badge>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {doc.date}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-brand-600 dark:text-brand-400 font-bold">
                  FHIR: {doc.fhirResourceType}
                </span>
              </div>
              <CardTitle className="text-base text-slate-900 dark:text-white mt-1">
                {doc.title}
              </CardTitle>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Issued by: {doc.issuer}
              </div>
            </CardHeader>

            <CardContent className="space-y-3 pt-2">
              <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                <strong>Clinical Summary:</strong> {doc.summary}
              </div>

              <div className="rounded-xl bg-amber-50/80 p-3 text-xs text-amber-900 border border-amber-200/80 dark:bg-amber-950/30 dark:text-amber-200 dark:border-amber-900/60">
                <strong>Plain-Language Explanation:</strong> {doc.simplified}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
