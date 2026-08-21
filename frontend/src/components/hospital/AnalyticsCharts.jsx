import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid
} from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Users, Compass, FileCheck, PhoneMissed, Globe, Accessibility } from 'lucide-react';

export function AnalyticsCharts() {
  const hourlyFlow = [
    { hour: '08:00', patients: 14, navigations: 12 },
    { hour: '09:00', patients: 32, navigations: 28 },
    { hour: '10:00', patients: 45, navigations: 41 },
    { hour: '11:00', patients: 38, navigations: 35 },
    { hour: '12:00', patients: 22, navigations: 19 },
    { hour: '13:00', patients: 18, navigations: 15 },
    { hour: '14:00', patients: 29, navigations: 25 },
    { hour: '15:00', patients: 36, navigations: 31 },
    { hour: '16:00', patients: 24, navigations: 20 }
  ];

  const departmentTraffic = [
    { name: 'Cardiology', visits: 42, avgWait: 18 },
    { name: 'Pathology Lab', visits: 68, avgWait: 8 },
    { name: 'Radiology (MRI)', visits: 35, avgWait: 22 },
    { name: 'Orthopedics', visits: 28, avgWait: 15 },
    { name: 'Neurology', visits: 19, avgWait: 25 },
    { name: 'Pharmacy', visits: 110, avgWait: 5 }
  ];

  const languageData = [
    { name: 'English', value: 45, color: '#3B82F6' },
    { name: 'Tamil (தமிழ்)', value: 35, color: '#10B981' },
    { name: 'Hindi (हिन्दी)', value: 12, color: '#F59E0B' },
    { name: 'Telugu (తెలుగు)', value: 8, color: '#8B5CF6' }
  ];

  const accessibilityData = [
    { name: 'Standard Route', count: 98, color: '#64748B' },
    { name: 'Wheelchair / Ramp', count: 32, color: '#0EA5E9' },
    { name: 'Voice Guidance (Blind)', count: 10, color: '#EC4899' },
    { name: 'Large Text (Elderly)', count: 8, color: '#F97316' }
  ];

  return (
    <div className="space-y-6">
      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-brand-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Patients Today</p>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">148</h3>
              <p className="text-[11px] text-emerald-600 font-semibold mt-1">↑ 14% vs yesterday</p>
            </div>
            <div className="p-3 rounded-2xl bg-brand-50 dark:bg-brand-950 text-brand-600">
              <Users className="h-6 w-6" />
            </div>
          </div>
        </Card>

        <Card className="border-l-4 border-l-clinical-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Navigation Requests</p>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">226</h3>
              <p className="text-[11px] text-emerald-600 font-semibold mt-1">98.2% waypoint accuracy</p>
            </div>
            <div className="p-3 rounded-2xl bg-clinical-50 dark:bg-clinical-950 text-clinical-600">
              <Compass className="h-6 w-6" />
            </div>
          </div>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Referral Volume</p>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">38</h3>
              <p className="text-[11px] text-purple-600 font-semibold mt-1">12 clinic networks active</p>
            </div>
            <div className="p-3 rounded-2xl bg-purple-50 dark:bg-purple-950 text-purple-600">
              <FileCheck className="h-6 w-6" />
            </div>
          </div>
        </Card>

        <Card className="border-l-4 border-l-rose-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Missed Follow-Ups</p>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">7</h3>
              <p className="text-[11px] text-rose-600 font-semibold mt-1">3 pending AI recalls</p>
            </div>
            <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950 text-rose-600">
              <PhoneMissed className="h-6 w-6" />
            </div>
          </div>
        </Card>
      </div>

      {/* Row 1: Hourly Flow & Department Congestion */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hourly Flow Area Chart */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-slate-900 dark:text-white">
              Hourly Patient Volume & AI Navigation Traffic
            </CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hourlyFlow} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPatients" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0D9488" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#0D9488" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorNav" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="hour" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    fontSize: '12px',
                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                    color: '#fff',
                    border: 'none'
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Area type="monotone" dataKey="patients" name="Patients In Facility" stroke="#0D9488" fillOpacity={1} fill="url(#colorPatients)" />
                <Area type="monotone" dataKey="navigations" name="Wayfinding Queries" stroke="#3B82F6" fillOpacity={1} fill="url(#colorNav)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Department Visits Bar Chart */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-slate-900 dark:text-white">
              Department Patient Traffic & Wait Time Load
            </CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentTraffic} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} interval={0} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    fontSize: '12px',
                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                    color: '#fff',
                    border: 'none'
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="visits" name="Patient Visits" fill="#0D9488" radius={[6, 6, 0, 0]} />
                <Bar dataKey="avgWait" name="Avg Wait (Mins)" fill="#F59E0B" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Row 2: Multilingual Distribution & Accessibility Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Language Pie Chart */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Globe className="h-4 w-4 text-brand-600" />
              Multilingual Query Distribution (%)
            </CardTitle>
          </CardHeader>
          <CardContent className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={languageData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {languageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    fontSize: '12px',
                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                    color: '#fff',
                    border: 'none'
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Accessibility Bar Breakdown */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Accessibility className="h-4 w-4 text-amber-600" />
              Accessibility Routing Demands
            </CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={accessibilityData}
                margin={{ top: 10, right: 20, left: 30, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 10 }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    fontSize: '12px',
                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                    color: '#fff',
                    border: 'none'
                  }}
                />
                <Bar dataKey="count" name="Routed Patients" fill="#0EA5E9" radius={[0, 6, 6, 0]}>
                  {accessibilityData.map((entry, index) => (
                    <Cell key={`cell-acc-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
