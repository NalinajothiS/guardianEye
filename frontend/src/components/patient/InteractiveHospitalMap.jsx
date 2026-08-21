import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Compass,
  MapPin,
  Clock,
  CheckCircle2,
  Accessibility,
  ArrowRight,
  Layers,
  Info,
  Navigation,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { setCurrentFloor, setSelectedDepartment, clearRoute } from '../../store/navigationSlice';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export function InteractiveHospitalMap() {
  const dispatch = useDispatch();
  const { currentFloor, activeRoute, selectedDepartment } = useSelector(
    (state) => state.navigation
  );
  const accessibilityMode = useSelector((state) => state.accessibility.mode);
  const currentLanguage = useSelector((state) => state.chat.language);

  const [activeTabFloor, setActiveTabFloor] = useState(currentFloor || 0);

  // Synchronize when currentFloor in Redux updates
  React.useEffect(() => {
    setActiveTabFloor(currentFloor);
  }, [currentFloor]);

  const floorsData = [
    {
      level: 0,
      name: 'Ground Floor (Level 0)',
      wing: 'Main Atrium & Diagnostics',
      rooms: [
        { id: 'G-001', code: 'EMERG', name: 'Emergency & Trauma Bay', x: 80, y: 70, w: 140, h: 90, color: '#F43F5E', wait: '0m', doctor: 'Dr. Arthur Vance' },
        { id: 'G-102', code: 'RAD', name: 'Radiology (MRI/CT/X-Ray)', x: 260, y: 70, w: 180, h: 90, color: '#3B82F6', wait: '22m', doctor: 'Dr. Elena Rostova' },
        { id: 'G-110', code: 'PHARM', name: 'Central Pharmacy', x: 480, y: 70, w: 140, h: 90, color: '#10B981', wait: '5m', doctor: 'Susan Reed, PharmD' },
        { id: 'G-105', code: 'TPA', name: 'Insurance & TPA Help Desk', x: 80, y: 220, w: 150, h: 80, color: '#8B5CF6', wait: '8m', doctor: 'Billing Staff' },
        { id: 'LOBBY', code: 'MAIN_LOBBY', name: 'Main Hospital Reception', x: 270, y: 220, w: 170, h: 80, color: '#0D9488', wait: '3m', doctor: 'Patient Relations' },
        { id: 'CAFE', code: 'CAFE', name: 'Garden Cafe & Rest Area', x: 480, y: 220, w: 140, h: 80, color: '#F59E0B', wait: '0m', doctor: 'Hospital Services' }
      ]
    },
    {
      level: 1,
      name: 'First Floor (Level 1)',
      wing: 'Pathology & Outpatient Clinics',
      rooms: [
        { id: '104', code: 'PED', name: 'Pediatrics & Child Wellness', x: 80, y: 70, w: 150, h: 90, color: '#EC4899', wait: '10m', doctor: 'Dr. Kavita Narayanan' },
        { id: '108', code: 'LAB', name: 'Central Pathology & Blood Lab', x: 260, y: 70, w: 180, h: 90, color: '#0EA5E9', wait: '8m', doctor: 'Dr. Ramesh Patel' },
        { id: '118', code: 'ORTH', name: 'Orthopedics & Joint Care', x: 480, y: 70, w: 150, h: 90, color: '#F97316', wait: '15m', doctor: 'Dr. Rajeshwar Sharma' },
        { id: '120', code: 'PHYSIO', name: 'Physical Therapy Gym', x: 80, y: 220, w: 150, h: 80, color: '#14B8A6', wait: '12m', doctor: 'Rehab Specialists' },
        { id: 'NS-1', code: 'NURSE_1', name: 'Nursing Station 1', x: 280, y: 220, w: 140, h: 80, color: '#64748B', wait: '2m', doctor: 'Staff Nurse' },
        { id: 'WAIT-1', code: 'LOUNGE_1', name: 'Patient Waiting Lounge', x: 480, y: 220, w: 150, h: 80, color: '#A855F7', wait: '0m', doctor: 'Comfort Seating' }
      ]
    },
    {
      level: 2,
      name: 'Second Floor (Level 2)',
      wing: 'Cardiology & Renal Pavilion',
      rooms: [
        { id: '214', code: 'CARD', name: 'Cardiology & Cardiac Care', x: 80, y: 70, w: 170, h: 90, color: '#EF4444', wait: '18m', doctor: 'Dr. Sarah Jenkins' },
        { id: '216', code: 'ECG', name: '12-Lead ECG & Echo Suite', x: 280, y: 70, w: 160, h: 90, color: '#E11D48', wait: '10m', doctor: 'Cardiac Techs' },
        { id: '228', code: 'NEPH', name: 'Nephrology & Dialysis', x: 480, y: 70, w: 150, h: 90, color: '#06B6D4', wait: '14m', doctor: 'Dr. Anand Chandrasekar' },
        { id: 'NS-2', code: 'NURSE_2', name: 'Nursing Station 2 (ICU Stepdown)', x: 80, y: 220, w: 160, h: 80, color: '#64748B', wait: '0m', doctor: 'Charge Nurse' },
        { id: 'CCU', code: 'CCU', name: 'Cardiac Care Unit (CCU)', x: 280, y: 220, w: 160, h: 80, color: '#DC2626', wait: '0m', doctor: 'Intensivist Team' },
        { id: 'WAIT-2', code: 'LOUNGE_2', name: 'Quiet Family Lounge', x: 480, y: 220, w: 150, h: 80, color: '#A855F7', wait: '0m', doctor: 'Rest Area' }
      ]
    },
    {
      level: 3,
      name: 'Third Floor (Level 3)',
      wing: 'Neurosciences & Oncology',
      rooms: [
        { id: '305', code: 'NEUR', name: 'Neurology & Brain Sciences', x: 80, y: 70, w: 170, h: 90, color: '#6366F1', wait: '25m', doctor: 'Dr. Marcus Thorne' },
        { id: '320', code: 'ONCO', name: 'Comprehensive Oncology', x: 280, y: 70, w: 170, h: 90, color: '#D946EF', wait: '12m', doctor: 'Dr. Priya Ananthakrishnan' },
        { id: 'DAYCARE', code: 'DAYCARE', name: 'Infusion & Chemo Bay', x: 480, y: 70, w: 150, h: 90, color: '#C026D3', wait: '5m', doctor: 'Oncology Nurses' },
        { id: 'EEG', code: 'EEG', name: 'EEG & Sleep Lab', x: 80, y: 220, w: 160, h: 80, color: '#4F46E5', wait: '15m', doctor: 'Neuro Techs' },
        { id: 'NS-3', code: 'NURSE_3', name: 'Nursing Station 3', x: 280, y: 220, w: 150, h: 80, color: '#64748B', wait: '0m', doctor: 'Staff Nurse' },
        { id: 'MEDIT', code: 'MEDIT', name: 'Meditation & Chapel', x: 480, y: 220, w: 150, h: 80, color: '#10B981', wait: '0m', doctor: 'Spiritual Care' }
      ]
    }
  ];

  const currentFloorData = floorsData.find((f) => f.level === activeTabFloor) || floorsData[0];

  const handleRoomClick = (room) => {
    dispatch(
      setSelectedDepartment({
        name: room.name,
        code: room.code,
        room: room.id,
        floor: activeTabFloor,
        doctor: room.doctor,
        waitTimeMinutes: parseInt(room.wait) || 10
      })
    );
  };

  const isWheelchair = accessibilityMode === 'WHEELCHAIR';

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-brand-700 via-clinical-700 to-brand-800 p-6 text-white shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Compass className="h-6 w-6 text-brand-300 animate-spin-slow" />
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              GuardianEye 2.5D Hospital Wayfinder
            </h2>
          </div>
          <p className="text-sm text-brand-100 max-w-xl">
            Interactive multi-floor indoor hospital navigation with wheelchair-accessible ramps, elevator routes, and real-time room tracking.
          </p>
        </div>

        {/* Active Route pill */}
        {activeRoute ? (
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/20">
            <div className="text-right">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-brand-200">
                Active Nav Target
              </div>
              <div className="font-black text-sm text-white">
                {activeRoute.departmentName} (Rm {activeRoute.room})
              </div>
            </div>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => dispatch(clearRoute())}
              className="text-xs"
            >
              Clear Route
            </Button>
          </div>
        ) : (
          <Badge variant="brand" className="bg-white/20 text-white border-white/30 text-xs px-3 py-1.5">
            Select a room or ask AI to route
          </Badge>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Floor Map View (Col Span 2) */}
        <div className="lg:col-span-2 space-y-4">
          {/* Floor Tabs */}
          <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-2 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-x-auto">
            <div className="flex items-center gap-1">
              <Layers className="h-4 w-4 text-slate-400 ml-2 mr-1" />
              {floorsData.map((f) => {
                const isActive = activeTabFloor === f.level;
                const hasDestination = activeRoute && activeRoute.floor === f.level;
                return (
                  <button
                    key={f.level}
                    onClick={() => {
                      setActiveTabFloor(f.level);
                      dispatch(setCurrentFloor(f.level));
                    }}
                    className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-brand-600 text-white shadow-sm'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                    }`}
                  >
                    Floor {f.level}
                    {hasDestination && (
                      <span className="flex h-2 w-2 rounded-full bg-rose-400 animate-ping" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-2 pr-2 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <span className="h-3 w-3 rounded bg-blue-500 inline-block" /> Elevator Bank
              </span>
              <span className="flex items-center gap-1">
                <span className="h-3 w-3 rounded bg-amber-500 inline-block" /> Ramp / Stairs
              </span>
            </div>
          </div>

          {/* SVG Map Canvas */}
          <div className="relative rounded-3xl border border-slate-200/80 bg-slate-950 p-6 shadow-inner overflow-hidden">
            {/* Map Header */}
            <div className="flex items-center justify-between text-white pb-4 border-b border-slate-800">
              <div>
                <h3 className="font-extrabold text-base tracking-tight flex items-center gap-2">
                  {currentFloorData.name}
                  <span className="text-xs font-normal text-slate-400">({currentFloorData.wing})</span>
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={isWheelchair ? 'success' : 'brand'}>
                  {isWheelchair ? '♿ Step-Free Ramp Route' : '🚶 Standard Route'}
                </Badge>
              </div>
            </div>

            {/* SVG Schematic Canvas */}
            <div className="my-4 overflow-x-auto flex justify-center">
              <svg
                viewBox="0 0 700 370"
                className="w-full max-w-[700px] h-[340px] select-none"
              >
                {/* Background Grid */}
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="1" />
                  </pattern>
                  {/* Glowing filter */}
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="4" result="glow" />
                    <feComposite in="SourceGraphic" in2="glow" operator="over" />
                  </filter>
                </defs>
                <rect width="700" height="370" fill="url(#grid)" />

                {/* Main Hallway Corridor */}
                <rect
                  x="60"
                  y="170"
                  width="580"
                  height="40"
                  rx="6"
                  fill="rgba(30, 41, 59, 0.9)"
                  stroke="rgba(148, 163, 184, 0.3)"
                  strokeWidth="1.5"
                />
                <text x="350" y="195" fill="#94A3B8" fontSize="11" textAnchor="middle" fontWeight="bold">
                  CENTRAL MEDICAL CORRIDOR (LEVEL {activeTabFloor})
                </text>

                {/* Elevator Bank A (West) */}
                <g transform="translate(10, 165)">
                  <rect width="40" height="50" rx="6" fill="#1E3A8A" stroke="#3B82F6" strokeWidth="2" />
                  <text x="20" y="28" fill="#FFFFFF" fontSize="9" textAnchor="middle" fontWeight="bold">
                    LIFT A
                  </text>
                  <text x="20" y="40" fill="#93C5FD" fontSize="8" textAnchor="middle">
                    ♿ Ramp
                  </text>
                </g>

                {/* Elevator Bank B & Stairs (East) */}
                <g transform="translate(650, 165)">
                  <rect width="40" height="50" rx="6" fill="#1E3A8A" stroke="#3B82F6" strokeWidth="2" />
                  <text x="20" y="28" fill="#FFFFFF" fontSize="9" textAnchor="middle" fontWeight="bold">
                    LIFT B
                  </text>
                  <text x="20" y="40" fill="#93C5FD" fontSize="8" textAnchor="middle">
                    Stairs
                  </text>
                </g>

                {/* Rooms Rendering */}
                {currentFloorData.rooms.map((room) => {
                  const isDestination =
                    activeRoute &&
                    activeRoute.floor === activeTabFloor &&
                    (activeRoute.room === room.id || activeRoute.departmentCode === room.code);
                  const isSelected = selectedDepartment?.code === room.code;

                  return (
                    <g
                      key={room.id}
                      onClick={() => handleRoomClick(room)}
                      className="cursor-pointer transition-transform hover:opacity-90"
                    >
                      {/* Room Box */}
                      <rect
                        x={room.x}
                        y={room.y}
                        width={room.w}
                        height={room.h}
                        rx="12"
                        fill={isDestination ? '#BE123C' : isSelected ? '#0D9488' : '#0F172A'}
                        stroke={isDestination ? '#FB7185' : isSelected ? '#2DD4BF' : 'rgba(148, 163, 184, 0.4)'}
                        strokeWidth={isDestination || isSelected ? '3' : '1.5'}
                        filter={isDestination ? 'url(#glow)' : undefined}
                      />

                      {/* Room Number Badge */}
                      <rect
                        x={room.x + 8}
                        y={room.y + 8}
                        width="46"
                        height="18"
                        rx="4"
                        fill={room.color}
                      />
                      <text
                        x={room.x + 31}
                        y={room.y + 21}
                        fill="#FFFFFF"
                        fontSize="10"
                        textAnchor="middle"
                        fontWeight="bold"
                      >
                        {room.id}
                      </text>

                      {/* Wait Time Indicator */}
                      <text
                        x={room.x + room.w - 10}
                        y={room.y + 21}
                        fill="#94A3B8"
                        fontSize="9"
                        textAnchor="end"
                      >
                        ⏱ {room.wait}
                      </text>

                      {/* Room Name */}
                      <text
                        x={room.x + 12}
                        y={room.y + 45}
                        fill="#F8FAFC"
                        fontSize="11"
                        fontWeight="bold"
                      >
                        {room.name.length > 20 ? room.name.substring(0, 18) + '...' : room.name}
                      </text>

                      {/* Doctor Name */}
                      <text
                        x={room.x + 12}
                        y={room.y + 64}
                        fill="#94A3B8"
                        fontSize="9"
                      >
                        {room.doctor}
                      </text>

                      {/* Destination Icon Indicator */}
                      {isDestination && (
                        <g transform={`translate(${room.x + room.w / 2 - 10}, ${room.y + room.h / 2 - 10})`}>
                          <circle cx="10" cy="10" r="14" fill="#E11D48" className="animate-ping opacity-75" />
                          <circle cx="10" cy="10" r="10" fill="#E11D48" />
                          <text x="10" y="14" fill="#FFFFFF" fontSize="10" textAnchor="middle" fontWeight="bold">★</text>
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Animated Navigation Route Line (if on active floor) */}
                {activeRoute && activeRoute.floor === activeTabFloor && (
                  <g>
                    {/* Path from Elevator A to target room */}
                    <path
                      d="M 50 190 L 160 190 L 160 160"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="4"
                      strokeDasharray="6 4"
                      className="animate-pulse"
                    />
                    <circle cx="50" cy="190" r="5" fill="#22D3EE" />
                    <circle cx="160" cy="160" r="5" fill="#E11D48" />
                  </g>
                )}
              </svg>
            </div>

            {/* Bottom Status Bar */}
            <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800 gap-2">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-rose-400" />
                Click on any room to view specialty services & wait times
              </span>
              <span>📍 Origin: Main Lobby Reception (Ground Floor)</span>
            </div>
          </div>
        </div>

        {/* Turn-by-Turn Guidance & Room Details Panel (Col Span 1) */}
        <div className="space-y-4">
          {/* Active Navigation Summary */}
          {activeRoute ? (
            <Card className="border-brand-300 dark:border-brand-800 bg-gradient-to-b from-brand-50/50 to-white dark:from-slate-900 dark:to-slate-950">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <Badge variant="brand" className="text-xs">Live Turn-by-Turn Guide</Badge>
                  <span className="text-xs font-bold text-brand-700 dark:text-brand-300 flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    ~{activeRoute.estimatedWalkTimeMinutes || 3} mins
                  </span>
                </div>
                <CardTitle className="text-base text-slate-900 dark:text-white mt-1">
                  Destination: {activeRoute.departmentName}
                </CardTitle>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {activeRoute.floorDisplay} • Room {activeRoute.room} • {activeRoute.wing}
                </div>
              </CardHeader>
              <CardContent className="space-y-3 pt-2">
                {/* Waypoint Steps */}
                <div className="space-y-2.5">
                  {(activeRoute.waypoints || []).map((wp, idx) => {
                    const stepText = wp.instruction?.[currentLanguage] || wp.instruction?.en || wp.instruction;
                    return (
                      <div
                        key={idx}
                        className="flex items-start gap-3 rounded-xl bg-white p-3 shadow-xs border border-slate-200 dark:bg-slate-800 dark:border-slate-700"
                      >
                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                          {idx + 1}
                        </div>
                        <div className="text-xs">
                          <p className="font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
                            {stepText}
                          </p>
                          {wp.landmark && (
                            <span className="text-[10px] text-slate-400 mt-0.5 inline-block">
                              Landmark: {wp.landmark}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-xl bg-slate-100 p-3 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  <strong>Accessibility Route:</strong> {activeRoute.accessibilityRoute}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Info className="h-4 w-4 text-brand-600" />
                  Department Inspector
                </CardTitle>
              </CardHeader>
              <CardContent>
                {selectedDepartment ? (
                  <div className="space-y-3 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                      <span className="font-bold text-sm text-slate-900 dark:text-white">
                        {selectedDepartment.name}
                      </span>
                      <Badge variant="clinical">Floor {selectedDepartment.floor}</Badge>
                    </div>

                    <div className="space-y-1 text-slate-600 dark:text-slate-400">
                      <p><strong>Room Number:</strong> {selectedDepartment.room}</p>
                      <p><strong>Head Specialist:</strong> {selectedDepartment.doctor}</p>
                      <p><strong>Current Queue Wait:</strong> ~{selectedDepartment.waitTimeMinutes} minutes</p>
                    </div>

                    <Button
                      onClick={() => {
                        dispatch(
                          setActiveRoute({
                            departmentName: selectedDepartment.name,
                            departmentCode: selectedDepartment.code,
                            floor: selectedDepartment.floor,
                            floorDisplay: `Floor ${selectedDepartment.floor}`,
                            room: selectedDepartment.room,
                            wing: 'Central Tower',
                            estimatedWalkTimeMinutes: 3,
                            accessibilityRoute: 'Elevator Bank A → Direct Corridor',
                            waypoints: [
                              { instruction: { en: 'Start at Ground Floor Lobby' } },
                              { instruction: { en: `Take Elevator A to Floor ${selectedDepartment.floor}` } },
                              { instruction: { en: `Proceed to Room ${selectedDepartment.room}` } }
                            ]
                          })
                        );
                      }}
                      className="w-full text-xs font-bold"
                    >
                      Route To This Department
                    </Button>
                  </div>
                ) : (
                  <div className="py-6 text-center text-slate-400 text-xs">
                    <MapPin className="h-8 w-8 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
                    Click any room on the floor map to view details and start live navigation.
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Quick Department Directory */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold text-slate-800 dark:text-slate-200">
                Major Clinical Hubs
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { name: 'Cardiology (Heart)', floor: 2, room: '214', wait: '18m' },
                { name: 'Central Pathology Lab', floor: 1, room: '108', wait: '8m' },
                { name: 'Radiology (MRI/CT)', floor: 0, room: 'G-102', wait: '22m' },
                { name: 'Orthopedics & Joint', floor: 1, room: '118', wait: '15m' },
                { name: 'Emergency Trauma', floor: 0, room: 'G-001', wait: '0m' }
              ].map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setActiveTabFloor(item.floor);
                    dispatch(setCurrentFloor(item.floor));
                  }}
                  className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer text-xs transition-colors border border-transparent hover:border-slate-200"
                >
                  <div>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{item.name}</span>
                    <div className="text-[10px] text-slate-400">Floor {item.floor} • Room {item.room}</div>
                  </div>
                  <Badge variant="default" className="text-[10px]">
                    {item.wait}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
