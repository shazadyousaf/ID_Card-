import React, { useState } from 'react';
import { CardOrientation, CardSettings, StaffCardRecord, VisitorCardRecord } from '../types';

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ID';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const BarcodeStrip: React.FC<{ code: string; width?: number; height?: number }> = ({
  code,
  width = 140,
  height = 20,
}) => {
  const seed = hashString(code || 'ID-0000');
  const bars: { x: number; w: number }[] = [];
  let cursor = 2;
  let idx = 0;
  while (cursor < width - 4) {
    const val = (seed >> (idx % 24)) ^ (code.charCodeAt(idx % Math.max(code.length, 1)) + idx * 7);
    const barW = (Math.abs(val) % 3) + 1;
    const gapW = ((Math.abs(val >> 2) % 2) + 1) * 1.1;
    bars.push({ x: cursor, w: barW });
    cursor += barW + gapW;
    idx++;
  }

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="block shrink-0"
      aria-label={`Barcode ${code}`}
    >
      <rect x="0" y="0" width={width} height={height} fill="#ffffff" />
      {bars.map((b, i) => (
        <rect key={i} x={b.x} y={1} width={b.w} height={height - 2} fill="#0f172a" />
      ))}
    </svg>
  );
};

export const QrMatrixSvg: React.FC<{ code: string; size?: number }> = ({ code, size = 44 }) => {
  const seed = hashString(code || 'QR');
  const cells = 9;
  const cellSize = size / cells;
  const rects: { r: number; c: number }[] = [];

  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const inTopLeft = r < 3 && c < 3;
      const inTopRight = r < 3 && c >= cells - 3;
      const inBottomLeft = r >= cells - 3 && c < 3;
      if (inTopLeft || inTopRight || inBottomLeft) {
        const isBorder =
          (r === 0 || r === 2 || c === 0 || c === 2 || c === cells - 1 || c === cells - 3 || r === cells - 1 || r === cells - 3);
        const isCenter =
          (r === 1 && c === 1) || (r === 1 && c === cells - 2) || (r === cells - 2 && c === 1);
        if (isBorder || isCenter) rects.push({ r, c });
      } else {
        const bit = ((seed >> ((r * cells + c) % 28)) ^ (r * 3 + c * 5)) & 1;
        if (bit === 1) rects.push({ r, c });
      }
    }
  }

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="block bg-white p-0.5 border border-slate-200">
      {rects.map((cell, i) => (
        <rect
          key={i}
          x={cell.c * cellSize}
          y={cell.r * cellSize}
          width={cellSize}
          height={cellSize}
          fill="#0f172a"
        />
      ))}
    </svg>
  );
};

const CrestEmblem: React.FC<{ color: string; size?: number }> = ({ color, size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className="shrink-0">
    <path
      d="M14 2L24 6V13.5C24 19.6 19.7 24.4 14 26C8.3 24.4 4 19.6 4 13.5V6L14 2Z"
      fill="#ffffff"
      fillOpacity="0.16"
      stroke="#ffffff"
      strokeWidth="1.6"
    />
    <path d="M14 7.5L18.5 17.5H16.3L15.3 15.1H12.7L11.7 17.5H9.5L14 7.5ZM14 10.6L13.2 13.3H14.8L14 10.6Z" fill="#ffffff" />
    <circle cx="14" cy="21" r="1.2" fill={color === '#ffffff' ? '#ffffff' : '#ffffff'} fillOpacity="0.85" />
  </svg>
);

const PortraitBox: React.FC<{
  photoUrl: string;
  fullName: string;
  accentColor: string;
  className?: string;
}> = ({ photoUrl, fullName, accentColor, className = '' }) => {
  const [imgError, setImgError] = useState(false);
  const initials = getInitials(fullName);

  if (!photoUrl || imgError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-100 border border-slate-300 text-slate-600 select-none overflow-hidden ${className}`}
      >
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold text-xs tracking-wide"
          style={{ backgroundColor: accentColor }}
        >
          {initials}
        </div>
        <span className="mt-1 text-[7px] uppercase tracking-wider text-slate-400 font-medium">No Photo</span>
      </div>
    );
  }

  return (
    <img
      src={photoUrl}
      alt={`ID portrait of ${fullName}`}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`object-cover object-top border border-slate-300 bg-slate-100 ${className}`}
    />
  );
};

interface StaffCardFrontProps {
  record: StaffCardRecord;
  settings: CardSettings;
  orientation?: CardOrientation;
  showCutMarks?: boolean;
}

export const StaffCardFront: React.FC<StaffCardFrontProps> = ({
  record,
  settings,
  orientation = settings.cardOrientation,
  showCutMarks = false,
}) => {
  const accent = settings.cardAccentColor;
  const displayName = [record.title, record.fullName].filter(Boolean).join(' ');

  if (orientation === 'portrait') {
    return (
      <div
        className="id-card-unit relative bg-white overflow-hidden flex flex-col justify-between select-none"
        style={{
          width: '53.98mm',
          height: '85.6mm',
          border: showCutMarks ? '1px dashed #94a3b8' : '1px solid #cbd5e1',
          borderRadius: showCutMarks ? '0px' : '3.2mm',
        }}
      >
        {/* Header Band */}
        <div className="px-2.5 pt-2 pb-2 text-white relative" style={{ backgroundColor: accent }}>
          <div className="mx-auto mb-1.5 w-6 h-1 rounded-full bg-white/35" title="Lanyard Slot Guide" />
          <div className="flex items-center gap-1.5">
            <CrestEmblem color={accent} size={20} />
            <div className="min-w-0">
              <div className="text-[7.5px] font-bold leading-tight tracking-tight truncate">
                {settings.organizationName}
              </div>
              <div className="text-[5.5px] text-white/80 leading-tight truncate">
                {settings.organizationSubtitle}
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 px-2.5 pt-2 pb-1.5 flex flex-col items-center text-center">
          <PortraitBox
            photoUrl={record.photoUrl}
            fullName={record.fullName}
            accentColor={accent}
            className="w-[22mm] h-[25mm] rounded-[1.5mm]"
          />

          <div className="mt-1.5 w-full">
            <div className="text-[9.5px] font-bold text-slate-900 leading-tight truncate">
              {displayName}
            </div>
            <div className="text-[6.8px] font-semibold leading-tight mt-0.5 truncate" style={{ color: accent }}>
              {record.jobTitle}
            </div>
            <div className="text-[6px] text-slate-500 leading-tight mt-0.5 truncate">
              {record.department}
            </div>
          </div>

          <div className="mt-2 w-full border-t border-slate-200 pt-1.5 grid grid-cols-2 gap-x-1.5 gap-y-0.5 text-left text-[5.8px]">
            <div>
              <span className="text-slate-400 block leading-none">ID Number</span>
              <span className="font-mono font-semibold text-slate-800">{record.cardNumber}</span>
            </div>
            <div>
              <span className="text-slate-400 block leading-none">Valid Thru</span>
              <span className="font-mono font-medium text-slate-800">{record.expiryDate}</span>
            </div>
          </div>
        </div>

        {/* Footer Barcode */}
        <div className="px-2.5 pb-2 pt-1 border-t border-slate-100 flex flex-col items-center bg-slate-50/80">
          <BarcodeStrip code={record.cardNumber} width={145} height={14} />
          <div className="w-full flex items-center justify-between text-[5px] text-slate-500 mt-0.5 font-mono">
            <span>{record.cardNumber}</span>
            <span className="uppercase font-sans font-semibold text-slate-700">{record.status}</span>
          </div>
        </div>
      </div>
    );
  }

  // Landscape CR80: 85.6mm x 53.98mm
  return (
    <div
      className="id-card-unit relative bg-white overflow-hidden flex flex-col justify-between select-none"
      style={{
        width: '85.6mm',
        height: '53.98mm',
        border: showCutMarks ? '1px dashed #94a3b8' : '1px solid #cbd5e1',
        borderRadius: showCutMarks ? '0px' : '3.2mm',
      }}
    >
      {/* Top Organization Banner */}
      <div className="px-3 py-1.5 text-white flex items-center justify-between gap-2" style={{ backgroundColor: accent }}>
        <div className="flex items-center gap-2 min-w-0">
          <CrestEmblem color={accent} size={20} />
          <div className="min-w-0">
            <div className="text-[8.5px] font-bold leading-tight tracking-tight truncate">
              {settings.organizationName}
            </div>
            <div className="text-[5.8px] text-white/85 leading-tight truncate">
              {settings.organizationSubtitle}
            </div>
          </div>
        </div>
        <span className="text-[6px] font-semibold uppercase tracking-wider bg-white/15 px-1.5 py-0.5 rounded-[1mm] shrink-0">
          Staff ID
        </span>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-3 py-2 flex items-center gap-2.5">
        <PortraitBox
          photoUrl={record.photoUrl}
          fullName={record.fullName}
          accentColor={accent}
          className="w-[20.5mm] h-[25mm] rounded-[1.5mm] shrink-0"
        />

        <div className="flex-1 min-w-0 flex flex-col justify-between h-[25mm]">
          <div>
            <div className="text-[10.5px] font-bold text-slate-900 leading-tight truncate">
              {displayName}
            </div>
            <div className="text-[7.2px] font-semibold leading-tight mt-0.5 truncate" style={{ color: accent }}>
              {record.jobTitle}
            </div>
            <div className="text-[6.2px] text-slate-600 leading-tight mt-0.5 truncate">
              {record.department}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 pt-1 border-t border-slate-200 text-[5.8px]">
            <div>
              <span className="text-slate-400 block leading-none">ID Card No.</span>
              <span className="font-mono font-semibold text-slate-900">{record.cardNumber}</span>
            </div>
            <div>
              <span className="text-slate-400 block leading-none">Blood · Valid Thru</span>
              <span className="font-mono font-medium text-slate-800">
                {record.bloodGroup} · {record.expiryDate}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Security Strip */}
      <div className="px-3 py-1 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-2">
        <BarcodeStrip code={record.cardNumber} width={118} height={13} />
        <div className="text-right leading-tight">
          <div className="text-[5.5px] font-semibold text-slate-700 truncate max-w-[34mm]">
            {settings.signatoryName}
          </div>
          <div className="text-[4.8px] text-slate-400 truncate max-w-[34mm]">
            {settings.signatoryTitle}
          </div>
        </div>
      </div>
    </div>
  );
};

export const StaffCardBack: React.FC<{
  record: StaffCardRecord;
  settings: CardSettings;
  orientation?: CardOrientation;
  showCutMarks?: boolean;
}> = ({ record, settings, orientation = settings.cardOrientation, showCutMarks = false }) => {
  const accent = settings.cardAccentColor;
  const isPortrait = orientation === 'portrait';

  return (
    <div
      className="id-card-unit relative bg-white overflow-hidden flex flex-col justify-between select-none"
      style={{
        width: isPortrait ? '53.98mm' : '85.6mm',
        height: isPortrait ? '85.6mm' : '53.98mm',
        border: showCutMarks ? '1px dashed #94a3b8' : '1px solid #cbd5e1',
        borderRadius: showCutMarks ? '0px' : '3.2mm',
      }}
    >
      {/* Magnetic Stripe Simulation */}
      <div className="mt-2.5 h-[7mm] w-full bg-slate-900" />

      <div className={`flex-1 px-3 py-2 flex ${isPortrait ? 'flex-col justify-between' : 'flex-row items-center justify-between gap-3'}`}>
        <div className="space-y-1 text-[5.8px] text-slate-600 leading-snug flex-1">
          <div className="text-[6.5px] font-bold text-slate-900">Cardholder Verification</div>
          <div className="grid grid-cols-1 gap-0.5 font-mono text-[5.5px] text-slate-700">
            <span>Tel: {record.phone}</span>
            <span className="truncate">Email: {record.email}</span>
            <span>Issued: {record.issueDate} · Blood: {record.bloodGroup}</span>
          </div>
          <p className="text-[5.2px] text-slate-500 pt-1 border-t border-slate-100">
            This identification card remains the property of {settings.organizationName}. If found, please return to:
          </p>
          <p className="text-[5.5px] font-semibold text-slate-800">{settings.emergencyContact}</p>
        </div>

        <div className={`flex ${isPortrait ? 'flex-row items-center justify-between w-full pt-1' : 'flex-col items-end gap-1'} shrink-0`}>
          <QrMatrixSvg code={`${record.cardNumber}|${record.fullName}`} size={isPortrait ? 38 : 44} />
          <div className="text-right">
            <div className="w-16 border-b border-slate-400 mb-0.5" />
            <div className="text-[5px] font-semibold text-slate-700">{settings.signatoryName}</div>
            <div className="text-[4.6px] text-slate-400">Authorized Signatory</div>
          </div>
        </div>
      </div>

      <div className="h-[2mm] w-full" style={{ backgroundColor: accent }} />
    </div>
  );
};

export const VisitorCardWithTitle: React.FC<{
  record: VisitorCardRecord;
  settings: CardSettings;
  orientation?: CardOrientation;
  showCutMarks?: boolean;
}> = ({ record, settings, orientation = settings.cardOrientation, showCutMarks = false }) => {
  const accent = settings.visitorAccentColor;
  const titledFullName = [record.nameTitle, record.fullName].filter(Boolean).join(' ');

  if (orientation === 'portrait') {
    return (
      <div
        className="id-card-unit relative bg-white overflow-hidden flex flex-col justify-between select-none"
        style={{
          width: '53.98mm',
          height: '85.6mm',
          border: showCutMarks ? '1px dashed #94a3b8' : '1px solid #cbd5e1',
          borderRadius: showCutMarks ? '0px' : '3.2mm',
        }}
      >
        <div className="px-2.5 pt-2 pb-1.5 text-white" style={{ backgroundColor: accent }}>
          <div className="mx-auto mb-1 w-6 h-1 rounded-full bg-white/35" />
          <div className="flex items-center justify-between gap-1">
            <span className="text-[8px] font-bold tracking-wider uppercase">Visitor Pass</span>
            <span className="font-mono text-[6px] bg-black/20 px-1 py-0.5 rounded-[0.8mm]">
              {record.passNumber}
            </span>
          </div>
          <div className="text-[5.8px] text-white/90 truncate mt-0.5">{settings.organizationName}</div>
        </div>

        <div className="flex-1 px-2.5 pt-1.5 pb-1 flex flex-col items-center text-center">
          <PortraitBox
            photoUrl={record.photoUrl}
            fullName={record.fullName}
            accentColor={accent}
            className="w-[19mm] h-[21.5mm] rounded-[1.5mm]"
          />

          <div className="mt-1.5 w-full">
            <div className="text-[5.5px] uppercase tracking-wider text-slate-400 font-semibold">
              Name Title & Guest
            </div>
            <div className="text-[9.2px] font-bold text-slate-900 leading-tight truncate">
              {titledFullName}
            </div>
            <div className="text-[6.5px] font-semibold leading-tight mt-0.5 truncate" style={{ color: accent }}>
              {record.visitorTitle || 'Authorized Visitor'}
            </div>
            <div className="text-[5.8px] text-slate-500 leading-tight truncate">
              {record.organization}
            </div>
          </div>

          <div className="mt-1.5 w-full border-t border-slate-200 pt-1 text-left space-y-0.5 text-[5.6px]">
            <div className="flex justify-between gap-1">
              <span className="text-slate-400">Host:</span>
              <span className="font-medium text-slate-800 truncate">{record.hostName}</span>
            </div>
            <div className="flex justify-between gap-1">
              <span className="text-slate-400">Dept:</span>
              <span className="font-medium text-slate-800 truncate">{record.department}</span>
            </div>
            <div className="flex justify-between gap-1">
              <span className="text-slate-400">Valid:</span>
              <span className="font-mono text-slate-800">{record.validUntil}</span>
            </div>
          </div>
        </div>

        <div className="px-2.5 pb-1.5 pt-1 border-t border-slate-100 bg-slate-50 flex flex-col items-center">
          <BarcodeStrip code={record.passNumber} width={140} height={12} />
          <div className="text-[5px] text-slate-500 mt-0.5 truncate w-full text-center">
            {record.accessZone}
          </div>
        </div>
      </div>
    );
  }

  // Landscape Visitor Card with Name Title (85.6mm x 53.98mm)
  return (
    <div
      className="id-card-unit relative bg-white overflow-hidden flex flex-col justify-between select-none"
      style={{
        width: '85.6mm',
        height: '53.98mm',
        border: showCutMarks ? '1px dashed #94a3b8' : '1px solid #cbd5e1',
        borderRadius: showCutMarks ? '0px' : '3.2mm',
      }}
    >
      {/* Header */}
      <div className="px-3 py-1.5 text-white flex items-center justify-between gap-2" style={{ backgroundColor: accent }}>
        <div className="flex items-center gap-2 min-w-0">
          <CrestEmblem color={accent} size={18} />
          <div className="min-w-0">
            <div className="text-[8.2px] font-bold leading-tight tracking-tight truncate">
              VISITOR IDENTIFICATION PASS
            </div>
            <div className="text-[5.5px] text-white/90 leading-tight truncate">
              {settings.organizationName}
            </div>
          </div>
        </div>
        <span className="font-mono text-[6.2px] font-semibold bg-black/20 px-1.5 py-0.5 rounded-[1mm] shrink-0">
          {record.passNumber}
        </span>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-3 py-2 flex items-center gap-2.5">
        <PortraitBox
          photoUrl={record.photoUrl}
          fullName={record.fullName}
          accentColor={accent}
          className="w-[19.5mm] h-[24mm] rounded-[1.5mm] shrink-0"
        />

        <div className="flex-1 min-w-0 flex flex-col justify-between h-[24.5mm]">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-[6.2px] font-mono uppercase tracking-wider text-slate-400 shrink-0">
                [{record.nameTitle || 'Guest'}]
              </span>
              <span className="text-[10.2px] font-bold text-slate-900 leading-tight truncate">
                {titledFullName}
              </span>
            </div>
            <div className="text-[7px] font-semibold leading-tight mt-0.5 truncate" style={{ color: accent }}>
              {record.visitorTitle || 'Authorized Visitor'} · {record.organization}
            </div>
            <div className="text-[5.8px] text-slate-500 leading-tight mt-0.5 truncate">
              Purpose: {record.purpose}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 pt-1 border-t border-slate-200 text-[5.6px]">
            <div className="truncate">
              <span className="text-slate-400 block leading-none">Host / Dept</span>
              <span className="font-medium text-slate-800">
                {record.hostName} ({record.department})
              </span>
            </div>
            <div>
              <span className="text-slate-400 block leading-none">Valid Until</span>
              <span className="font-mono font-semibold text-slate-900">{record.validUntil}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-3 py-1 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-2">
        <BarcodeStrip code={record.passNumber} width={108} height={12} />
        <div className="text-right min-w-0">
          <div className="text-[5.4px] font-semibold text-slate-700 truncate max-w-[39mm]">
            {record.accessZone}
          </div>
          <div className="text-[4.8px] text-slate-400">Must be worn visibly at all times</div>
        </div>
      </div>
    </div>
  );
};
