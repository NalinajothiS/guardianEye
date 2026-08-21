import React from 'react';
import { useSelector } from 'react-redux';
import { ShieldX, Lock } from 'lucide-react';

const ROLE_LABELS = {
  PATIENT: { label: 'Patient', color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200', icon: '🩺' },
  HOSPITAL_ADMIN: { label: 'Hospital Admin', color: 'text-brand-600', bg: 'bg-brand-50 border-brand-200', icon: '🏥' },
  CLINIC_STAFF: { label: 'Clinic Staff', color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200', icon: '🏨' },
};

/**
 * RoleGuard — Renders children only if the current user's role is in the `roles` array.
 * Otherwise shows an Access Denied screen with the required roles listed.
 *
 * @param {string[]} roles  - Allowed roles, e.g. ['HOSPITAL_ADMIN', 'CLINIC_STAFF']
 * @param {ReactNode} children - Content to render when access is granted
 */
export function RoleGuard({ roles = [], children }) {
  const user = useSelector((state) => state.auth.user);
  const currentRole = user?.role || 'PATIENT';

  // Access granted
  if (roles.includes(currentRole)) {
    return <>{children}</>;
  }

  // Access denied
  const currentMeta = ROLE_LABELS[currentRole] || ROLE_LABELS.PATIENT;
  const requiredLabels = roles.map((r) => ROLE_LABELS[r]?.label || r);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 py-16 text-center">
      {/* Icon */}
      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-red-50 to-rose-100 shadow-lg shadow-red-100 dark:from-red-950 dark:to-rose-900">
        <ShieldX className="h-12 w-12 text-red-500 dark:text-red-400" />
      </div>

      {/* Title */}
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Access Restricted
        </h2>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
          This section is not available for your current role.
        </p>
      </div>

      {/* Current role pill */}
      <div className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${currentMeta.bg} ${currentMeta.color} dark:bg-opacity-10`}>
        <span>{currentMeta.icon}</span>
        <span>You are signed in as: <strong>{currentMeta.label}</strong></span>
      </div>

      {/* Required roles */}
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
          <Lock className="h-3.5 w-3.5" />
          <span>Required Role{requiredLabels.length > 1 ? 's' : ''}</span>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {roles.map((r) => {
            const meta = ROLE_LABELS[r];
            return (
              <span
                key={r}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold ${meta?.bg || 'bg-slate-100 border-slate-200'} ${meta?.color || 'text-slate-600'} dark:bg-opacity-10`}
              >
                <span>{meta?.icon}</span>
                <span>{meta?.label || r}</span>
              </span>
            );
          })}
        </div>
      </div>

      {/* Hint */}
      <p className="text-xs text-slate-400 dark:text-slate-500">
        Switch your role using the role selector in the top navbar to access this section.
      </p>
    </div>
  );
}
