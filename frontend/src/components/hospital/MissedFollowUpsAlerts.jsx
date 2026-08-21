import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  BellRing,
  CalendarX,
  PhoneCall,
  AlertTriangle,
  CheckCircle,
  Send
} from 'lucide-react';
import { markRecallTriggered } from '../../store/operationsSlice';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export function MissedFollowUpsAlerts() {
  const dispatch = useDispatch();
  const missedList = useSelector((state) => state.operations.missedFollowUps);

  const handleRecall = (id) => {
    dispatch(markRecallTriggered({ id }));
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-amber-50 p-4 border border-amber-200 dark:bg-amber-950/30 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-between">
        <div className="flex items-center gap-2 font-medium">
          <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
          <span>
            <strong>AI Proactive Recall Active:</strong> GuardianEye tracks clinical follow-up compliance to prevent readmissions. Triggering recall dispatches automated multilingual reminders.
          </span>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
          <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-extrabold uppercase text-slate-400 dark:border-slate-800 dark:bg-slate-800/50">
            <tr>
              <th className="px-5 py-3">Patient Name</th>
              <th className="px-5 py-3">Contact Phone</th>
              <th className="px-5 py-3">Department</th>
              <th className="px-5 py-3">Overdue Days</th>
              <th className="px-5 py-3">Clinical Indication</th>
              <th className="px-5 py-3">Risk Tier</th>
              <th className="px-5 py-3 text-right">Automated Recall</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {missedList.map((item) => (
              <tr
                key={item.id}
                className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors"
              >
                <td className="px-5 py-3.5 font-bold text-slate-900 dark:text-white">
                  {item.patientName}
                </td>
                <td className="px-5 py-3.5 font-mono">{item.phone}</td>
                <td className="px-5 py-3.5 font-semibold text-slate-800 dark:text-slate-200">
                  {item.department}
                </td>
                <td className="px-5 py-3.5">
                  <span className="font-extrabold text-rose-600 dark:text-rose-400">
                    +{item.overdueDays} days overdue
                  </span>
                </td>
                <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400">
                  {item.clinicalReason}
                </td>
                <td className="px-5 py-3.5">
                  <Badge variant={item.urgency === 'HIGH' ? 'danger' : 'warning'}>
                    {item.urgency}
                  </Badge>
                </td>
                <td className="px-5 py-3.5 text-right">
                  {item.status === 'RECALL_DISPATCHED' ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle className="h-3.5 w-3.5" />
                      Recall Dispatched
                    </span>
                  ) : (
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => handleRecall(item.id)}
                      className="text-xs font-bold"
                    >
                      <PhoneCall className="h-3.5 w-3.5" />
                      Trigger AI Recall
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
