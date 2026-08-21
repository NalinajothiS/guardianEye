import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  FileCheck,
  Clock,
  AlertTriangle,
  Building,
  CheckCircle,
  XCircle,
  ArrowRight
} from 'lucide-react';
import { updateReferralStatus } from '../../store/operationsSlice';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export function ReferralTriageTable() {
  const dispatch = useDispatch();
  const referrals = useSelector((state) => state.operations.referrals);

  const handleAccept = (id) => {
    dispatch(updateReferralStatus({ id, status: 'ACCEPTED' }));
  };

  const handleReject = (id) => {
    dispatch(updateReferralStatus({ id, status: 'REJECTED' }));
  };

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
          <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-extrabold uppercase text-slate-400 dark:border-slate-800 dark:bg-slate-800/50">
            <tr>
              <th className="px-5 py-3">Patient Name</th>
              <th className="px-5 py-3">Originating Primary Clinic</th>
              <th className="px-5 py-3">Referred Department</th>
              <th className="px-5 py-3">Triage Priority</th>
              <th className="px-5 py-3">Clinical Notes & Justification</th>
              <th className="px-5 py-3">Referral Status</th>
              <th className="px-5 py-3 text-right">Intake Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {referrals.map((ref) => (
              <tr
                key={ref.id}
                className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors"
              >
                <td className="px-5 py-3.5 font-bold text-slate-900 dark:text-white">
                  {ref.patientName}
                </td>
                <td className="px-5 py-3.5 font-medium flex items-center gap-1.5 mt-1">
                  <Building className="h-3.5 w-3.5 text-slate-400" />
                  {ref.fromClinic}
                </td>
                <td className="px-5 py-3.5 font-semibold text-slate-800 dark:text-slate-200">
                  {ref.toDepartment}
                </td>
                <td className="px-5 py-3.5">
                  <Badge variant={ref.priority === 'URGENT' ? 'danger' : 'default'}>
                    {ref.priority}
                  </Badge>
                </td>
                <td className="px-5 py-3.5 max-w-xs text-slate-500 dark:text-slate-400">
                  {ref.notes}
                </td>
                <td className="px-5 py-3.5">
                  <Badge
                    variant={
                      ref.status === 'ACCEPTED'
                        ? 'success'
                        : ref.status === 'REJECTED'
                        ? 'danger'
                        : 'warning'
                    }
                  >
                    {ref.status}
                  </Badge>
                </td>
                <td className="px-5 py-3.5 text-right">
                  {ref.status === 'PENDING' ? (
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => handleAccept(ref.id)}
                        className="text-xs"
                      >
                        Accept & Route
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleReject(ref.id)}
                        className="text-xs text-rose-600"
                      >
                        Decline
                      </Button>
                    </div>
                  ) : (
                    <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      ✓ Triaged & Scheduled
                    </span>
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
