import React, { useState } from 'react';
import {
  Database,
  Code,
  Eye,
  FileCheck,
  Download,
  Copy,
  CheckCircle,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  mockFHIRPatients,
  mockFHIRAppointments,
  mockFHIRObservations,
  mockFHIRReferrals,
  mockFHIRPractitioners
} from '../../lib/mockFHIR.js';

export function FHIRResourceInspector() {
  const [selectedResourceType, setSelectedResourceType] = useState('Patient');
  const [viewMode, setViewMode] = useState('visual'); // 'visual' | 'json'
  const [copied, setCopied] = useState(false);

  const resourceMap = {
    Patient: mockFHIRPatients,
    Appointment: mockFHIRAppointments,
    Observation: mockFHIRObservations,
    ServiceRequest: mockFHIRReferrals,
    Practitioner: mockFHIRPractitioners
  };

  const currentResources = resourceMap[selectedResourceType] || mockFHIRPatients;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeResource = currentResources[selectedIndex] || currentResources[0];

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(activeResource, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 text-white shadow-xl border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600/30 text-indigo-400 backdrop-blur-md border border-indigo-500/30">
            <Database className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              HL7 FHIR R4 & SMART-on-FHIR Inspector
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Interoperable health data models conforming to US Core and international FHIR R4 specifications.
            </p>
          </div>
        </div>

        <Badge variant="clinical" className="text-xs self-start sm:self-center">
          HL7 FHIR Release 4 (R4)
        </Badge>
      </div>

      {/* Resource Type Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 p-2 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {['Patient', 'Appointment', 'Observation', 'ServiceRequest', 'Practitioner'].map((type) => {
            const isActive = selectedResourceType === type;
            return (
              <button
                key={type}
                onClick={() => {
                  setSelectedResourceType(type);
                  setSelectedIndex(0);
                }}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>

        {/* View Toggle (Visual vs JSON) */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setViewMode('visual')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewMode === 'visual'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            Visual Explorer
          </button>

          <button
            onClick={() => setViewMode('json')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewMode === 'json'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
            }`}
          >
            <Code className="h-3.5 w-3.5" />
            Raw FHIR JSON
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Resource Selector Sidebar (Col 1) */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block px-1">
            Available {selectedResourceType} Records:
          </span>
          {currentResources.map((res, idx) => {
            const isSelected = selectedIndex === idx;
            return (
              <button
                key={res.id || idx}
                onClick={() => setSelectedIndex(idx)}
                className={`w-full flex flex-col items-start p-3 rounded-2xl border text-left transition-all ${
                  isSelected
                    ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/40 shadow-sm ring-1 ring-indigo-400/40'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                }`}
              >
                <span className="font-bold text-xs text-slate-900 dark:text-white">
                  {res.id}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                  {res.name?.[0]?.text || res.description || res.code?.text || res.qualification?.[0]?.code?.text || 'Resource Entry'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Content Viewer (Col 3) */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader className="border-b border-slate-100 pb-3 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Database className="h-4 w-4 text-indigo-600" />
                    {activeResource?.resourceType} / {activeResource?.id}
                  </CardTitle>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Profile: http://hl7.org/fhir/StructureDefinition/{activeResource?.resourceType}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleCopyJSON}
                    className="text-xs"
                  >
                    {copied ? (
                      <>
                        <CheckCircle className="h-3.5 w-3.5 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy JSON
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-4">
              {viewMode === 'visual' ? (
                <div className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                      <span className="font-bold text-slate-500 block mb-1">Resource Meta</span>
                      <p><strong>Resource Type:</strong> {activeResource?.resourceType}</p>
                      <p><strong>Resource ID:</strong> {activeResource?.id}</p>
                      <p><strong>Last Updated:</strong> {activeResource?.meta?.lastUpdated || new Date().toISOString()}</p>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                      <span className="font-bold text-slate-500 block mb-1">Identifiers & Standards</span>
                      <p><strong>System:</strong> {activeResource?.identifier?.[0]?.system || 'http://guardianeye.health'}</p>
                      <p><strong>Value / MRN:</strong> {activeResource?.identifier?.[0]?.value || 'MRN-784920'}</p>
                      <p><strong>Active Status:</strong> {activeResource?.active ? 'Active' : 'True'}</p>
                    </div>
                  </div>

                  {/* Summary Details */}
                  <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/30 space-y-2">
                    <span className="font-bold text-indigo-900 dark:text-indigo-300 block">
                      FHIR Clinical Representation Summary:
                    </span>
                    <pre className="text-[11px] font-mono text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                      {JSON.stringify(activeResource, null, 2)}
                    </pre>
                  </div>
                </div>
              ) : (
                /* Raw Formatted JSON */
                <div className="relative rounded-2xl bg-slate-950 p-4 overflow-x-auto">
                  <pre className="text-xs font-mono text-emerald-400 leading-relaxed">
                    {JSON.stringify(activeResource, null, 2)}
                  </pre>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
