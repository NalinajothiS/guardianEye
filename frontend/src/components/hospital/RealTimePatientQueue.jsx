import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import {
  Users,
  Clock,
  MapPin,
  CheckCircle,
  AlertCircle,
  Filter,
  Search,
  ArrowRight
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export function RealTimePatientQueue() {
  const queue = useSelector((state) => state.operations.patientQueue);
  const [filterDept, setFilterDept] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredQueue = queue.filter((item) => {
    const matchesDept = filterDept === 'ALL' || item.department.includes(filterDept);
    const matchesSearch =
      item.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.department.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesSearch;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'IN_CONSULTATION':
        return <Badge variant="brand" className="animate-pulse">In Consultation</Badge>;
      case 'CHECKED_IN':
        return <Badge variant="clinical">Checked In (Waiting)</Badge>;
      case 'DIAGNOSTICS':
        return <Badge variant="warning">At Diagnostics (ECG/Lab)</Badge>;
      case 'COMPLETED':
        return <Badge variant="success">Completed</Badge>;
      default:
        return <Badge variant="default">Scheduled</Badge>;
    }
  };

  return (
    <div className="space-y-4">
      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-2 w-full sm:w-72 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search patient name, MRN..."
            className="w-full bg-transparent text-xs text-slate-900 dark:text-white focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center">
          <Filter className="h-4 w-4 text-slate-400" />
          <select
            value={filterDept}
            onChange={(e) => setFilterDept(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 outline-none cursor-pointer"
          >
            <option value="ALL">All Departments</option>
            <option value="Cardiology">Cardiology (Rm 214)</option>
            <option value="Radiology">Radiology (Rm G-102)</option>
            <option value="Orthopedics">Orthopedics (Rm 118)</option>
            <option value="Pathology">Pathology Lab (Rm 108)</option>
          </select>
        </div>
      </div>

      {/* Patients Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
          <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-extrabold uppercase text-slate-400 dark:border-slate-800 dark:bg-slate-800/50">
            <tr>
              <th className="px-5 py-3">Patient Name</th>
              <th className="px-5 py-3">Department & Room</th>
              <th className="px-5 py-3">Assigned Physician</th>
              <th className="px-5 py-3">Slot Time</th>
              <th className="px-5 py-3">Queue Wait</th>
              <th className="px-5 py-3">Accessibility</th>
              <th className="px-5 py-3">Current Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredQueue.map((patient) => (
              <tr
                key={patient.id}
                className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors"
              >
                <td className="px-5 py-3.5 font-bold text-slate-900 dark:text-white">
                  {patient.patientName}
                </td>
                <td className="px-5 py-3.5">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {patient.department}
                  </span>
                </td>
                <td className="px-5 py-3.5 font-medium">{patient.doctorName}</td>
                <td className="px-5 py-3.5 font-mono">{patient.scheduledTime}</td>
                <td className="px-5 py-3.5">
                  <span className="font-bold text-slate-700 dark:text-slate-300">
                    ~{patient.waitTime} mins
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <Badge variant={patient.accessibility === 'WHEELCHAIR' ? 'warning' : 'default'}>
                    {patient.accessibility}
                  </Badge>
                </td>
                <td className="px-5 py-3.5">{getStatusBadge(patient.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
