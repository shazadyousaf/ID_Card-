import React, { useMemo, useState } from 'react';
import {
  CheckSquare,
  Download,
  FileText,
  Plus,
  Printer,
  Search,
  Square,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { StaffCardRecord, VisitorCardRecord } from '../types';

interface StaffDatasheetProps {
  records: StaffCardRecord[];
  onTogglePrint: (id: string) => void;
  onSelectAllPrint: (selected: boolean) => void;
  onEditRecord: (id: string) => void;
  onPreviewSingle: (id: string) => void;
  onDeleteRecord: (id: string) => void;
  onAddNew: () => void;
  onOpenMultiReport: () => void;
}

export const StaffDatasheetView: React.FC<StaffDatasheetProps> = ({
  records,
  onTogglePrint,
  onSelectAllPrint,
  onEditRecord,
  onPreviewSingle,
  onDeleteRecord,
  onAddNew,
  onOpenMultiReport,
}) => {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Pending' | 'Inactive'>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return records.filter((r) => {
      const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
      const matchesQuery =
        !q ||
        r.fullName.toLowerCase().includes(q) ||
        r.cardNumber.toLowerCase().includes(q) ||
        r.department.toLowerCase().includes(q) ||
        r.jobTitle.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [records, query, statusFilter]);

  const selectedCount = records.filter((r) => r.selectedForPrint).length;
  const allFilteredSelected = filtered.length > 0 && filtered.every((r) => r.selectedForPrint);

  const exportCsv = () => {
    const headers = ['CardNumber', 'Title', 'FullName', 'JobTitle', 'Department', 'BloodGroup', 'IssueDate', 'ExpiryDate', 'Status'];
    const rows = filtered.map((r) =>
      [r.cardNumber, r.title, r.fullName, r.jobTitle, r.department, r.bloodGroup, r.issueDate, r.expiryDate, r.status]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(',')
    );
    const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tblStaffCards_export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Datasheet Toolbar */}
      <div className="px-6 py-4 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, ID number, department..."
              className="pl-9 pr-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-md w-64 focus:outline-none focus:border-[#A4373A] focus:bg-white transition-colors"
            />
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md">
            {(['All', 'Active', 'Pending', 'Inactive'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  statusFilter === status
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenMultiReport}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5 text-[#A4373A]" />
            <span>Batch Sheet ({selectedCount})</span>
          </button>

          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          <button
            type="button"
            onClick={onAddNew}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#A4373A] rounded-md hover:bg-[#8B2C2F] transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Staff Record</span>
          </button>
        </div>
      </div>

      {/* Datasheet Table */}
      <div className="flex-1 overflow-auto bg-white">
        {filtered.length === 0 ? (
          <div className="py-20 px-6 text-center max-w-md mx-auto">
            <p className="text-sm font-semibold text-slate-900">No matching staff records</p>
            <p className="text-xs text-slate-500 mt-1">
              Clear your search filter or add a new staff member to tblStaffCards.
            </p>
            <button
              type="button"
              onClick={onAddNew}
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#A4373A] rounded-md hover:bg-[#8B2C2F]"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add First Staff Card</span>
            </button>
          </div>
        ) : (
          <table className="w-full border-collapse text-left">
            <thead className="sticky top-0 z-10 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
              <tr>
                <th className="py-2.5 pl-6 pr-2 w-10">
                  <button
                    type="button"
                    onClick={() => onSelectAllPrint(!allFilteredSelected)}
                    className="text-slate-500 hover:text-slate-900 flex items-center"
                    title="Toggle all for Multi-Card Single Page Report"
                  >
                    {allFilteredSelected ? (
                      <CheckSquare className="w-4 h-4 text-[#A4373A]" />
                    ) : (
                      <Square className="w-4 h-4" />
                    )}
                  </button>
                </th>
                <th className="py-2.5 px-3 whitespace-nowrap">Card Number</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Name & Title</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Designation</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Department</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Expiry</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Status</th>
                <th className="py-2.5 pl-3 pr-6 text-right whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.map((row) => {
                const statusColor =
                  row.status === 'Active'
                    ? 'text-emerald-700'
                    : row.status === 'Pending'
                    ? 'text-amber-700'
                    : 'text-slate-500';

                return (
                  <tr
                    key={row.id}
                    className="h-[42px] hover:bg-slate-50/90 transition-colors group"
                  >
                    <td className="py-2 pl-6 pr-2">
                      <button
                        type="button"
                        onClick={() => onTogglePrint(row.id)}
                        className="text-slate-400 hover:text-slate-900 flex items-center"
                        aria-label={`Select ${row.fullName} for batch print`}
                      >
                        {row.selectedForPrint ? (
                          <CheckSquare className="w-4 h-4 text-[#A4373A]" />
                        ) : (
                          <Square className="w-4 h-4" />
                        )}
                      </button>
                    </td>
                    <td className="py-2 px-3 font-mono text-xs font-medium text-slate-800 whitespace-nowrap">
                      {row.cardNumber}
                    </td>
                    <td className="py-2 px-3 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onEditRecord(row.id)}
                        className="font-medium text-slate-900 hover:text-[#A4373A] text-left"
                      >
                        {[row.title, row.fullName].filter(Boolean).join(' ')}
                      </button>
                    </td>
                    <td className="py-2 px-3 text-xs text-slate-600 max-w-[200px] truncate">
                      {row.jobTitle}
                    </td>
                    <td className="py-2 px-3 text-xs text-slate-600 whitespace-nowrap">
                      {row.department}
                    </td>
                    <td className="py-2 px-3 font-mono text-xs text-slate-600 whitespace-nowrap">
                      {row.expiryDate}
                    </td>
                    <td className={`py-2 px-3 text-xs font-medium whitespace-nowrap ${statusColor}`}>
                      {row.status}
                    </td>
                    <td className="py-2 pl-3 pr-6 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onPreviewSingle(row.id)}
                          className="px-2 py-1 text-xs font-medium text-slate-700 hover:text-[#A4373A] hover:bg-slate-100 rounded transition-colors inline-flex items-center gap-1"
                          title="Open in rptSingleIDCard"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Single ID</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onEditRecord(row.id)}
                          className="px-2 py-1 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRecord(row.id)}
                          className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                          aria-label={`Delete ${row.fullName}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Datasheet Record Count Footer */}
      <div className="px-6 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
        <span className="tabular-nums">
          Table: tblStaffCards · Showing {filtered.length} of {records.length} records
        </span>
        <span className="tabular-nums">
          {selectedCount} queued for Multi-Card Single Page Report
        </span>
      </div>
    </div>
  );
};

interface VisitorDatasheetProps {
  records: VisitorCardRecord[];
  onEditRecord: (id: string) => void;
  onPreviewVisitor: (id: string) => void;
  onTogglePrint: (id: string) => void;
  onDeleteRecord: (id: string) => void;
  onAddNew: () => void;
}

export const VisitorDatasheetView: React.FC<VisitorDatasheetProps> = ({
  records,
  onEditRecord,
  onPreviewVisitor,
  onTogglePrint,
  onDeleteRecord,
  onAddNew,
}) => {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Checked In' | 'Checked Out'>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return records.filter((r) => {
      const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
      const matchesQuery =
        !q ||
        r.fullName.toLowerCase().includes(q) ||
        r.nameTitle.toLowerCase().includes(q) ||
        r.visitorTitle.toLowerCase().includes(q) ||
        r.passNumber.toLowerCase().includes(q) ||
        r.hostName.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [records, query, statusFilter]);

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search visitor name, title, pass #..."
              className="pl-9 pr-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-md w-64 focus:outline-none focus:border-[#A4373A] focus:bg-white transition-colors"
            />
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md">
            {(['All', 'Checked In', 'Checked Out'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  statusFilter === status
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onAddNew}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#A4373A] rounded-md hover:bg-[#8B2C2F] transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Register Visitor Pass</span>
        </button>
      </div>

      <div className="flex-1 overflow-auto bg-white">
        {filtered.length === 0 ? (
          <div className="py-20 px-6 text-center max-w-md mx-auto">
            <p className="text-sm font-semibold text-slate-900">No visitor records found</p>
            <p className="text-xs text-slate-500 mt-1">
              Add a visitor with a Name Title to generate their Visitor ID Pass report.
            </p>
            <button
              type="button"
              onClick={onAddNew}
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#A4373A] rounded-md hover:bg-[#8B2C2F]"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Register Visitor</span>
            </button>
          </div>
        ) : (
          <table className="w-full border-collapse text-left">
            <thead className="sticky top-0 z-10 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
              <tr>
                <th className="py-2.5 pl-6 pr-2 w-10">Print</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Pass No.</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Name Title</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Full Name</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Visitor Title / Role</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Host & Dept</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Valid Until</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Status</th>
                <th className="py-2.5 pl-3 pr-6 text-right whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.map((row) => (
                <tr key={row.id} className="h-[42px] hover:bg-slate-50/90 transition-colors">
                  <td className="py-2 pl-6 pr-2">
                    <button
                      type="button"
                      onClick={() => onTogglePrint(row.id)}
                      className="text-slate-400 hover:text-slate-900 flex items-center"
                    >
                      {row.selectedForPrint ? (
                        <CheckSquare className="w-4 h-4 text-[#A4373A]" />
                      ) : (
                        <Square className="w-4 h-4" />
                      )}
                    </button>
                  </td>
                  <td className="py-2 px-3 font-mono text-xs font-medium text-slate-800 whitespace-nowrap">
                    {row.passNumber}
                  </td>
                  <td className="py-2 px-3 text-xs font-semibold text-amber-800 whitespace-nowrap">
                    {row.nameTitle || '—'}
                  </td>
                  <td className="py-2 px-3 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onEditRecord(row.id)}
                      className="font-medium text-slate-900 hover:text-[#A4373A] text-left"
                    >
                      {row.fullName}
                    </button>
                  </td>
                  <td className="py-2 px-3 text-xs text-slate-600 max-w-[180px] truncate">
                    {row.visitorTitle}
                  </td>
                  <td className="py-2 px-3 text-xs text-slate-600 whitespace-nowrap">
                    {row.hostName} · {row.department}
                  </td>
                  <td className="py-2 px-3 font-mono text-xs text-slate-600 whitespace-nowrap">
                    {row.validUntil}
                  </td>
                  <td
                    className={`py-2 px-3 text-xs font-medium whitespace-nowrap ${
                      row.status === 'Checked In' ? 'text-emerald-700' : 'text-slate-500'
                    }`}
                  >
                    {row.status}
                  </td>
                  <td className="py-2 pl-3 pr-6 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onPreviewVisitor(row.id)}
                        className="px-2 py-1 text-xs font-medium text-slate-700 hover:text-[#A4373A] hover:bg-slate-100 rounded transition-colors inline-flex items-center gap-1"
                        title="Open in rptVisitorIDCard"
                      >
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>Visitor Pass</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onEditRecord(row.id)}
                        className="px-2 py-1 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteRecord(row.id)}
                        className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                        aria-label={`Delete ${row.fullName}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="px-6 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
        <span className="tabular-nums">
          Table: tblVisitorPasses · Showing {filtered.length} of {records.length} visitor logs
        </span>
        <span>Name Title field binds directly to rptVisitorIDCard</span>
      </div>
    </div>
  );
};
