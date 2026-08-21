import React from 'react';
import {
  Sparkles,
  AlertTriangle,
  TrendingUp,
  Users,
  Clock,
  CheckCircle,
  Lightbulb
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';

export function AIInsightsWidget() {
  const insights = [
    {
      id: 'ins-01',
      title: 'Elevator Bank A Congestion Surge Predicted (10:30 AM - 11:30 AM)',
      type: 'BOTTLENECK_WARNING',
      severity: 'HIGH',
      description: '45 outpatients scheduled between Floor 1 Labs and Floor 2 Cardiology. AI recommendation: Enable Express Elevator Mode for Bank A to reduce waiting by 42%.',
      impact: '-8 min avg transit delay',
      icon: AlertTriangle,
      color: 'border-amber-400 bg-amber-50/50 dark:bg-amber-950/20 text-amber-800 dark:text-amber-200'
    },
    {
      id: 'ins-02',
      title: 'Multilingual Voice Demand Spiking (Tamil & Telugu: 43%)',
      type: 'OPERATIONAL_INSIGHT',
      severity: 'MEDIUM',
      description: 'High volume of vernacular queries for Cardiology and Diagnostics. RAG agent auto-translating preparation guidelines with 98.4% satisfaction.',
      impact: '+35% faster patient intake',
      icon: TrendingUp,
      color: 'border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-200'
    },
    {
      id: 'ins-03',
      title: 'Wheelchair Route Optimization Active',
      type: 'ACCESSIBILITY_OPTIMIZATION',
      severity: 'LOW',
      description: '32 wheelchair requests routed via Main Lobby Ground Floor ramp directly to Elevator Bank A without traversing stair corridors.',
      impact: 'Zero reported mobility blocks',
      icon: Lightbulb,
      color: 'border-blue-400 bg-blue-50/50 dark:bg-blue-950/20 text-blue-800 dark:text-blue-200'
    }
  ];

  return (
    <Card className="border-brand-200 dark:border-brand-900 bg-gradient-to-br from-white to-brand-50/30 dark:from-slate-900 dark:to-brand-950/20">
      <CardHeader className="pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-brand-100 dark:bg-brand-900 text-brand-700 dark:text-brand-300">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-base font-extrabold text-slate-900 dark:text-white">
                AI Operational Intelligence & Predictive Triage
              </CardTitle>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Continuous real-time optimization across departments, patient flows, and mobility routes.
              </p>
            </div>
          </div>
          <Badge variant="brand" className="animate-pulse">Live Stream</Badge>
        </div>
      </CardHeader>

      <CardContent className="pt-4 space-y-3">
        {insights.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className={`rounded-2xl p-4 border transition-all ${item.color}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 font-bold text-xs">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.title}</span>
                </div>
                <Badge
                  variant={item.severity === 'HIGH' ? 'danger' : item.severity === 'MEDIUM' ? 'warning' : 'clinical'}
                  className="text-[10px]"
                >
                  {item.severity}
                </Badge>
              </div>
              <p className="mt-2 text-xs opacity-90 leading-relaxed font-normal">
                {item.description}
              </p>
              <div className="mt-2 text-[11px] font-bold text-brand-700 dark:text-brand-300">
                Expected Impact: {item.impact}
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
