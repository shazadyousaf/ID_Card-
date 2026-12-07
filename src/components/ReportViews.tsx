import React, { useMemo, useState } from 'react';
import {
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Printer,
  Scissors,
  SlidersHorizontal,
  Square,
} from 'lucide-react';
import {
  CardOrientation,
  CardSettings,
  StaffCardRecord,
  VisitorCardRecord,
} from '../types';
import { StaffCardBack, StaffCardFront, VisitorCardWithTitle } from './IDCardVisual';

/* ============================================================================
 * REPORT 1: rptSingleIDCard (Single ID Card Report)
 * ========================================================================== */
interface SingleIDReportProps {
  records: StaffCardRecord[];
  activeId: string;
  settings: CardSettings;
  onSelectId: (id: string) => void;
  onUpdateSettings: (patch: Partial<CardSettings>) => void;
}

export const SingleIDReportView: React.FC<SingleIDReportProps> = ({
  records,
  activeId,
  settings,
  onSelectId,
  onUpdateSettings,
}) => {
  const [includeHeaderSlip, setIncludeHeaderSlip] = useState(false);

  const index = Math.max(
    0,
    records.findIndex((r) => r.id === activeId)
  );
  const record = records[index];

  if (!record) {
    return (
      <div className="p-12 text-center text-sm text-slate-600">
        No staff records available to preview in rptSingleIDCard.
      </div>
    );
  }

  const displayName = [record.title, record.fullName].filter(Boolean).join(' ');

  return (
    <div className="flex flex-col h-full">
      {/* Report Toolbar */}
      <div className="no-print px-6 py-3 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => onSelectId(records[index - 1].id)}
            className="p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
            aria-label="Previous staff record"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <select
            value={record.id}
            onChange={(e) => onSelectId(e.target.value)}
            className="px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A] max-w-[240px]"
          >
            {records.map((r) => (
              <option key={r.id} value={r.id}>
                {r.cardNumber} — {[r.title, r.fullName].filter(Boolean).join(' ')}
              </option>
            ))}
          </select>

          <button
            type="button"
            disabled={index >= records.length - 1}
            onClick={() => onSelectId(records[index + 1].id)}
            className="p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
            aria-label="Next staff record"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <span className="text-xs text-slate-500 font-mono tabular-nums ml-1">
            {index + 1}/{records.length}
          </span>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-md">
            {(['landscape', 'portrait'] as CardOrientation[]).map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => onUpdateSettings({ cardOrientation: o })}
                className={`px-2.5 py-1 text-xs font-medium rounded capitalize transition-colors whitespace-nowrap shrink-0 ${
                  settings.cardOrientation === o
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {o}
              </button>
            ))}
          </div>

          <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer whitespace-nowrap">
            <input
              type="checkbox"
              checked={settings.showBackSide}
              onChange={(e) => onUpdateSettings({ showBackSide: e.target.checked })}
              className="rounded border-slate-300 text-[#A4373A]"
            />
            <span>Back Side</span>
          </label>

          <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer whitespace-nowrap">
            <input
              type="checkbox"
              checked={settings.showCutMarks}
              onChange={(e) => onUpdateSettings({ showCutMarks: e.target.checked })}
              className="rounded border-slate-300 text-[#A4373A]"
            />
            <span>Cut Marks</span>
          </label>

          <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer whitespace-nowrap">
            <input
              type="checkbox"
              checked={includeHeaderSlip}
              onChange={(e) => setIncludeHeaderSlip(e.target.checked)}
              className="rounded border-slate-300 text-[#A4373A]"
            />
            <span>Filing Header</span>
          </label>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#A4373A] rounded-md hover:bg-[#8B2C2F] transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Single Card</span>
          </button>
        </div>
      </div>

      {/* Print Preview Drafting Canvas */}
      <div className="print-canvas-wrapper flex-1 overflow-auto bg-[#ECEFF3] p-6 sm:p-10 flex justify-center items-start">
        <div
          className="print-sheet bg-white border border-slate-300 shadow-sm p-[14mm] flex flex-col justify-between"
          style={{
            width: settings.paperSize === 'A4' ? '210mm' : '215.9mm',
            minHeight: settings.paperSize === 'A4' ? '297mm' : '279.4mm',
          }}
        >
          <div>
            {includeHeaderSlip && (
              <div className="mb-8 pb-4 border-b border-slate-200 flex items-end justify-between gap-4">
                <div>
                  <div className="text-[10px] font-mono text-slate-400">
                    REPORT: rptSingleIDCard · CR80 STANDARD
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                    {settings.organizationName}
                  </h2>
                  <p className="text-xs text-slate-600">
                    Individual Staff Identification Print Sheet — {displayName} ({record.cardNumber})
                  </p>
                </div>
                <div className="text-right font-mono text-[11px] text-slate-500">
                  <div>Issue: {record.issueDate}</div>
                  <div>Expiry: {record.expiryDate}</div>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-[10mm] pt-4">
              <div className="flex flex-col items-center gap-2">
                <span className="no-print text-[11px] font-mono text-slate-400">
                  Front · {settings.cardOrientation === 'landscape' ? '85.6 × 53.98 mm' : '53.98 × 85.6 mm'}
                </span>
                <StaffCardFront
                  record={record}
                  settings={settings}
                  showCutMarks={settings.showCutMarks}
                />
              </div>

              {settings.showBackSide && (
                <div className="flex flex-col items-center gap-2">
                  <span className="no-print text-[11px] font-mono text-slate-400">
                    Reverse · Verification & Return
                  </span>
                  <StaffCardBack
                    record={record}
                    settings={settings}
                    showCutMarks={settings.showCutMarks}
                  />
                </div>
              )}
            </div>
          </div>

          {includeHeaderSlip && (
            <div className="mt-10 pt-3 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-400 font-mono">
              <span>tblStaffCards · Record ID: {record.id}</span>
              <span>Page 1 of 1 · {settings.paperSize}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * REPORT 2: rptMultiIDCardPage (Multiple ID Cards on Single Page Report)
 * ========================================================================== */
interface MultiIDReportProps {
  records: StaffCardRecord[];
  settings: CardSettings;
  onTogglePrint: (id: string) => void;
  onUpdateSettings: (patch: Partial<CardSettings>) => void;
}

export const MultiIDReportView: React.FC<MultiIDReportProps> = ({
  records,
  settings,
  onTogglePrint,
  onUpdateSettings,
}) => {
  const [scope, setScope] = useState<'selected' | 'active' | 'all'>('selected');
  const [showPicker, setShowPicker] = useState(false);
  const [includeBacksSheet, setIncludeBacksSheet] = useState(false);

  const printableRecords = useMemo(() => {
    if (scope === 'selected') return records.filter((r) => r.selectedForPrint);
    if (scope === 'active') return records.filter((r) => r.status === 'Active');
    return records;
  }, [records, scope]);

  const isLandscape = settings.cardOrientation === 'landscape';
  // Landscape CR80 (85.6 x 53.98mm) fits cleanly 2 columns x 4 rows = 8 cards per single A4/Letter page
  // Portrait CR80 (53.98 x 85.6mm) fits cleanly 3 columns x 3 rows = 9 cards on A4 (or 3 x 2 = 6 on Letter)
  const cardsPerPage = isLandscape ? 8 : settings.paperSize === 'A4' ? 9 : 6;

  const pages = useMemo(() => {
    const chunks: StaffCardRecord[][] = [];
    for (let i = 0; i < printableRecords.length; i += cardsPerPage) {
      chunks.push(printableRecords.slice(i, i + cardsPerPage));
    }
    return chunks.length > 0 ? chunks : [[]];
  }, [printableRecords, cardsPerPage]);

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="no-print px-6 py-3 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-md">
            <button
              type="button"
              onClick={() => setScope('selected')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                scope === 'selected'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Queued ({records.filter((r) => r.selectedForPrint).length})
            </button>
            <button
              type="button"
              onClick={() => setScope('active')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                scope === 'active'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Active Only ({records.filter((r) => r.status === 'Active').length})
            </button>
            <button
              type="button"
              onClick={() => setScope('all')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                scope === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All ({records.length})
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowPicker((v) => !v)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Select Cards</span>
          </button>

          <span className="text-xs font-mono text-slate-500 tabular-nums">
            {isLandscape ? '2×4 Grid (8/page)' : settings.paperSize === 'A4' ? '3×3 Grid (9/page)' : '3×2 Grid (6/page)'}
          </span>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-md">
            {(['landscape', 'portrait'] as CardOrientation[]).map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => onUpdateSettings({ cardOrientation: o })}
                className={`px-2.5 py-1 text-xs font-medium rounded capitalize transition-colors whitespace-nowrap shrink-0 ${
                  settings.cardOrientation === o
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {o}
              </button>
            ))}
          </div>

          <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer whitespace-nowrap">
            <input
              type="checkbox"
              checked={settings.showCutMarks}
              onChange={(e) => onUpdateSettings({ showCutMarks: e.target.checked })}
              className="rounded border-slate-300 text-[#A4373A]"
            />
            <Scissors className="w-3.5 h-3.5 text-slate-500" />
            <span>Cut Marks</span>
          </label>

          <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer whitespace-nowrap">
            <input
              type="checkbox"
              checked={includeBacksSheet}
              onChange={(e) => setIncludeBacksSheet(e.target.checked)}
              className="rounded border-slate-300 text-[#A4373A]"
            />
            <span>Duplex Backs</span>
          </label>

          <button
            type="button"
            disabled={printableRecords.length === 0}
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#A4373A] rounded-md hover:bg-[#8B2C2F] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Batch Page ({printableRecords.length})</span>
          </button>
        </div>
      </div>

      {/* Optional Inline Record Selector Drawer */}
      {showPicker && (
        <div className="no-print px-6 py-3 bg-slate-50 border-b border-slate-200">
          <div className="text-xs font-semibold text-slate-700 mb-2">
            Check records to include in Queued batch (rptMultiIDCardPage):
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-h-36 overflow-auto">
            {records.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => onTogglePrint(r.id)}
                className="flex items-center gap-2 px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded hover:border-slate-300 text-left"
              >
                {r.selectedForPrint ? (
                  <CheckSquare className="w-3.5 h-3.5 text-[#A4373A] shrink-0" />
                ) : (
                  <Square className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                )}
                <span className="truncate font-medium text-slate-800">
                  {r.cardNumber} · {r.fullName}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Print Sheets */}
      <div className="print-canvas-wrapper flex-1 overflow-auto bg-[#ECEFF3] p-6 sm:p-10 flex flex-col items-center gap-8">
        {printableRecords.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-lg p-12 text-center max-w-md">
            <p className="text-sm font-semibold text-slate-900">No cards selected for batch page</p>
            <p className="text-xs text-slate-500 mt-1">
              Click "Select Cards" above or switch scope to "Active Only" to populate this multi-card sheet.
            </p>
          </div>
        ) : (
          pages.map((pageCards, pageIdx) => (
            <React.Fragment key={pageIdx}>
              {/* Front Side Sheet */}
              <div
                className="print-sheet bg-white border border-slate-300 shadow-sm p-[10mm] flex flex-col justify-between"
                style={{
                  width: settings.paperSize === 'A4' ? '210mm' : '215.9mm',
                  minHeight: settings.paperSize === 'A4' ? '297mm' : '279.4mm',
                }}
              >
                <div>
                  <div className="mb-3 pb-2 border-b border-slate-200 flex items-center justify-between text-[9px] text-slate-500 font-mono">
                    <span>
                      rptMultiIDCardPage · {settings.organizationName} · Front Side
                    </span>
                    <span>
                      Page {pageIdx + 1} of {pages.length} · {pageCards.length} Cards
                    </span>
                  </div>

                  <div
                    className={`grid justify-items-center gap-x-[6mm] gap-y-[5mm] pt-1 ${
                      isLandscape ? 'grid-cols-2' : 'grid-cols-3'
                    }`}
                  >
                    {pageCards.map((rec) => (
                      <StaffCardFront
                        key={rec.id}
                        record={rec}
                        settings={settings}
                        showCutMarks={settings.showCutMarks}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-2 border-t border-slate-100 flex items-center justify-between text-[8.5px] text-slate-400 font-mono">
                  <span>Scale 100% · CR80 Exact Print</span>
                  <span>{settings.paperSize} Sheet</span>
                </div>
              </div>

              {/* Optional Reverse Side Sheet */}
              {includeBacksSheet && (
                <div
                  className="print-sheet bg-white border border-slate-300 shadow-sm p-[10mm] flex flex-col justify-between"
                  style={{
                    width: settings.paperSize === 'A4' ? '210mm' : '215.9mm',
                    minHeight: settings.paperSize === 'A4' ? '297mm' : '279.4mm',
                  }}
                >
                  <div>
                    <div className="mb-3 pb-2 border-b border-slate-200 flex items-center justify-between text-[9px] text-slate-500 font-mono">
                      <span>
                        rptMultiIDCardPage · {settings.organizationName} · Reverse Side (Duplex)
                      </span>
                      <span>
                        Page {pageIdx + 1} Reverse · {pageCards.length} Cards
                      </span>
                    </div>

                    <div
                      className={`grid justify-items-center gap-x-[6mm] gap-y-[5mm] pt-1 ${
                        isLandscape ? 'grid-cols-2' : 'grid-cols-3'
                      }`}
                    >
                      {pageCards.map((rec) => (
                        <StaffCardBack
                          key={rec.id}
                          record={rec}
                          settings={settings}
                          showCutMarks={settings.showCutMarks}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-2 border-t border-slate-100 flex items-center justify-between text-[8.5px] text-slate-400 font-mono">
                    <span>Duplex Alignment · Flip on Long Edge</span>
                    <span>{settings.paperSize} Sheet</span>
                  </div>
                </div>
              )}
            </React.Fragment>
          ))
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * REPORT 3: rptVisitorIDCard (Visitor ID Card with Name Title Report)
 * ========================================================================== */
interface VisitorIDReportProps {
  records: VisitorCardRecord[];
  activeId: string;
  settings: CardSettings;
  onSelectId: (id: string) => void;
  onUpdateSettings: (patch: Partial<CardSettings>) => void;
}

export const VisitorIDReportView: React.FC<VisitorIDReportProps> = ({
  records,
  activeId,
  settings,
  onSelectId,
  onUpdateSettings,
}) => {
  const [layoutMode, setLayoutMode] = useState<'single' | 'multi'>('single');
  const [includeGateSlip, setIncludeGateSlip] = useState(true);

  const index = Math.max(
    0,
    records.findIndex((r) => r.id === activeId)
  );
  const record = records[index];

  const multiVisitors = useMemo(
    () => records.filter((r) => r.selectedForPrint),
    [records]
  );

  if (!record) {
    return (
      <div className="p-12 text-center text-sm text-slate-600">
        No visitor records available in tblVisitorPasses.
      </div>
    );
  }

  const titledFullName = [record.nameTitle, record.fullName].filter(Boolean).join(' ');

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="no-print px-6 py-3 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-md">
            <button
              type="button"
              onClick={() => setLayoutMode('single')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                layoutMode === 'single'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Single Visitor Pass
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode('multi')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                layoutMode === 'multi'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Multi-Pass Sheet ({multiVisitors.length})
            </button>
          </div>

          {layoutMode === 'single' && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={index === 0}
                onClick={() => onSelectId(records[index - 1].id)}
                className="p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <select
                value={record.id}
                onChange={(e) => onSelectId(e.target.value)}
                className="px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A] max-w-[260px]"
              >
                {records.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.passNumber} — {[r.nameTitle, r.fullName].filter(Boolean).join(' ')} ({r.visitorTitle})
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={index >= records.length - 1}
                onClick={() => onSelectId(records[index + 1].id)}
                className="p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-md">
            {(['landscape', 'portrait'] as CardOrientation[]).map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => onUpdateSettings({ cardOrientation: o })}
                className={`px-2.5 py-1 text-xs font-medium rounded capitalize transition-colors whitespace-nowrap shrink-0 ${
                  settings.cardOrientation === o
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {o}
              </button>
            ))}
          </div>

          {layoutMode === 'single' && (
            <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={includeGateSlip}
                onChange={(e) => setIncludeGateSlip(e.target.checked)}
                className="rounded border-slate-300 text-[#A4373A]"
              />
              <span>Gate Escort Slip</span>
            </label>
          )}

          <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer whitespace-nowrap">
            <input
              type="checkbox"
              checked={settings.showCutMarks}
              onChange={(e) => onUpdateSettings({ showCutMarks: e.target.checked })}
              className="rounded border-slate-300 text-[#A4373A]"
            />
            <span>Cut Marks</span>
          </label>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#A4373A] rounded-md hover:bg-[#8B2C2F] transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Visitor Report</span>
          </button>
        </div>
      </div>

      {/* Print Sheet */}
      <div className="print-canvas-wrapper flex-1 overflow-auto bg-[#ECEFF3] p-6 sm:p-10 flex justify-center items-start">
        <div
          className="print-sheet bg-white border border-slate-300 shadow-sm p-[12mm] flex flex-col justify-between"
          style={{
            width: settings.paperSize === 'A4' ? '210mm' : '215.9mm',
            minHeight: settings.paperSize === 'A4' ? '297mm' : '279.4mm',
          }}
        >
          {layoutMode === 'single' ? (
            <div>
              <div className="mb-6 pb-3 border-b border-slate-200 flex items-end justify-between">
                <div>
                  <div className="text-[9.5px] font-mono text-slate-400">
                    REPORT: rptVisitorIDCard · VISITOR PASS WITH NAME TITLE
                  </div>
                  <h2 className="text-base font-bold text-slate-900 mt-0.5">
                    {settings.organizationName}
                  </h2>
                </div>
                <div className="text-right font-mono text-[10px] text-slate-500">
                  <div>Pass No: {record.passNumber}</div>
                  <div>Date: {record.visitDate}</div>
                </div>
              </div>

              {/* Card Centered */}
              <div className="flex justify-center py-6">
                <VisitorCardWithTitle
                  record={record}
                  settings={settings}
                  showCutMarks={settings.showCutMarks}
                />
              </div>

              {/* Structured Visitor Name Title & Gate Verification Slip */}
              {includeGateSlip && (
                <div className="mt-8 border border-slate-200 rounded-md p-5 bg-slate-50/50">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Visitor Gate Clearance & Escort Log
                    </h3>
                    <span className="font-mono text-xs font-semibold text-slate-800">
                      {record.passNumber}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Name Title</span>
                      <span className="font-semibold text-slate-900">{record.nameTitle || '—'}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Titled Full Name</span>
                      <span className="font-semibold text-slate-900">{titledFullName}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Visitor Title / Capacity</span>
                      <span className="font-semibold text-slate-900">{record.visitorTitle}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Organization</span>
                      <span className="text-slate-800">{record.organization}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Host & Department</span>
                      <span className="text-slate-800">
                        {record.hostName} · {record.department}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Access Zone & Expiry</span>
                      <span className="text-slate-800 font-mono">
                        {record.accessZone} ({record.validUntil})
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 grid grid-cols-3 gap-6 text-[10px] text-slate-500">
                    <div>
                      <div className="h-6 border-b border-slate-300 mb-1" />
                      <span>Visitor Signature</span>
                    </div>
                    <div>
                      <div className="h-6 border-b border-slate-300 mb-1" />
                      <span>Host Verification ({record.hostName})</span>
                    </div>
                    <div>
                      <div className="h-6 border-b border-slate-300 mb-1" />
                      <span>Security Officer Stamp</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div>
              <div className="mb-3 pb-2 border-b border-slate-200 flex items-center justify-between text-[9px] text-slate-500 font-mono">
                <span>
                  rptVisitorIDCard · Batch Visitor Sheet · {settings.organizationName}
                </span>
                <span>{multiVisitors.length} Visitor Passes</span>
              </div>

              {multiVisitors.length === 0 ? (
                <div className="py-16 text-center text-xs text-slate-500">
                  No visitor records checked for batch print in tblVisitorPasses.
                </div>
              ) : (
                <div
                  className={`grid justify-items-center gap-x-[6mm] gap-y-[5mm] pt-2 ${
                    settings.cardOrientation === 'landscape' ? 'grid-cols-2' : 'grid-cols-3'
                  }`}
                >
                  {multiVisitors.map((v) => (
                    <VisitorCardWithTitle
                      key={v.id}
                      record={v}
                      settings={settings}
                      showCutMarks={settings.showCutMarks}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="mt-6 pt-2 border-t border-slate-100 flex items-center justify-between text-[8.5px] text-slate-400 font-mono">
            <span>tblVisitorPasses · Bound expression: Trim([NameTitle] &amp; " " &amp; [FullName])</span>
            <span>{settings.paperSize} · Scale 100%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
