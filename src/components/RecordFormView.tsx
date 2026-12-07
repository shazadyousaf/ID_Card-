import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Plus,
  Printer,
  Trash2,
  Upload,
} from 'lucide-react';
import { CardSettings, NameTitle, StaffCardRecord, VisitorCardRecord } from '../types';
import { StaffCardBack, StaffCardFront, VisitorCardWithTitle } from './IDCardVisual';

const NAME_TITLES: NameTitle[] = ['Mr.', 'Ms.', 'Mrs.', 'Dr.', 'Prof.', 'Engr.', ''];

function readPhotoFile(file: File, onLoaded: (dataUrl: string) => void) {
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      onLoaded(reader.result);
    }
  };
  reader.readAsDataURL(file);
}

interface StaffFormViewProps {
  records: StaffCardRecord[];
  activeId: string;
  settings: CardSettings;
  onSelectId: (id: string) => void;
  onUpdate: (updated: StaffCardRecord) => void;
  onAddNew: () => void;
  onDelete: (id: string) => void;
  onPrintSingle: (id: string) => void;
}

export const StaffFormView: React.FC<StaffFormViewProps> = ({
  records,
  activeId,
  settings,
  onSelectId,
  onUpdate,
  onAddNew,
  onDelete,
  onPrintSingle,
}) => {
  const index = Math.max(
    0,
    records.findIndex((r) => r.id === activeId)
  );
  const record = records[index];

  if (!record) {
    return (
      <div className="p-12 text-center">
        <p className="text-sm font-medium text-slate-700">No staff record selected.</p>
        <button
          type="button"
          onClick={onAddNew}
          className="mt-3 px-4 py-2 text-xs font-medium text-white bg-[#A4373A] rounded-md"
        >
          Create First Staff Record
        </button>
      </div>
    );
  }

  const updateField = <K extends keyof StaffCardRecord>(key: K, value: StaffCardRecord[K]) => {
    onUpdate({ ...record, [key]: value });
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Access Form Record Navigator */}
      <div className="px-6 py-3 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => onSelectId(records[0].id)}
            className="p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
            title="First Record"
          >
            <ChevronsLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={index === 0}
            onClick={() => onSelectId(records[index - 1].id)}
            className="p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
            title="Previous Record"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="px-3 text-xs font-mono text-slate-700 tabular-nums">
            Record {index + 1} of {records.length}
          </span>
          <button
            type="button"
            disabled={index >= records.length - 1}
            onClick={() => onSelectId(records[index + 1].id)}
            className="p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
            title="Next Record"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={index >= records.length - 1}
            onClick={() => onSelectId(records[records.length - 1].id)}
            className="p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
            title="Last Record"
          >
            <ChevronsRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onDelete(record.id)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 bg-white border border-slate-200 rounded-md hover:bg-red-50 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete</span>
          </button>
          <button
            type="button"
            onClick={onAddNew}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Record</span>
          </button>
          <button
            type="button"
            onClick={() => onPrintSingle(record.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#A4373A] rounded-md hover:bg-[#8B2C2F] transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Open Single ID Report</span>
          </button>
        </div>
      </div>

      {/* Form Body + Live Preview */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left: Structured Access Form */}
          <div className="xl:col-span-7 bg-white border border-slate-200 rounded-lg p-6 space-y-5">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Staff Identification Entry
                </h2>
                <p className="text-xs text-slate-500">
                  Changes save automatically to tblStaffCards
                </p>
              </div>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={record.selectedForPrint}
                  onChange={(e) => updateField('selectedForPrint', e.target.checked)}
                  className="rounded border-slate-300 text-[#A4373A] focus:ring-[#A4373A]"
                />
                <span>Include in Multi-Card Sheet</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Card Number</label>
                <input
                  type="text"
                  value={record.cardNumber}
                  onChange={(e) => updateField('cardNumber', e.target.value)}
                  className="w-full px-3 py-1.5 text-sm font-mono bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Status</label>
                <select
                  value={record.status}
                  onChange={(e) => updateField('status', e.target.value as StaffCardRecord['status'])}
                  className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                >
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Name Title</label>
                <select
                  value={record.title}
                  onChange={(e) => updateField('title', e.target.value as NameTitle)}
                  className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                >
                  {NAME_TITLES.map((t) => (
                    <option key={t || 'none'} value={t}>
                      {t || '(No Title)'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={record.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Job Title / Role</label>
                <input
                  type="text"
                  value={record.jobTitle}
                  onChange={(e) => updateField('jobTitle', e.target.value)}
                  className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Department</label>
                <input
                  type="text"
                  value={record.department}
                  onChange={(e) => updateField('department', e.target.value)}
                  className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Blood Group</label>
                <select
                  value={record.bloodGroup}
                  onChange={(e) => updateField('bloodGroup', e.target.value)}
                  className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                >
                  {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((bg) => (
                    <option key={bg} value={bg}>
                      {bg}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Phone</label>
                <input
                  type="text"
                  value={record.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  className="w-full px-3 py-1.5 text-sm font-mono bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  value={record.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Issue Date</label>
                  <input
                    type="date"
                    value={record.issueDate}
                    onChange={(e) => updateField('issueDate', e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Expiry Date</label>
                  <input
                    type="date"
                    value={record.expiryDate}
                    onChange={(e) => updateField('expiryDate', e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                  />
                </div>
              </div>
            </div>

            {/* Photo Upload */}
            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-slate-700">ID Card Portrait Photo</div>
                <div className="text-xs text-slate-500">Upload a JPG/PNG headshot for crisp CR80 printing</div>
              </div>
              <div className="flex items-center gap-2">
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-300 rounded-md hover:bg-slate-100 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) readPhotoFile(file, (url) => updateField('photoUrl', url));
                    }}
                  />
                </label>
                {record.photoUrl && (
                  <button
                    type="button"
                    onClick={() => updateField('photoUrl', '')}
                    className="px-2.5 py-1.5 text-xs text-slate-500 hover:text-red-600"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right: Live Card Preview */}
          <div className="xl:col-span-5 bg-white border border-slate-200 rounded-lg p-6">
            <h3 className="text-sm font-semibold text-slate-900">Live CR80 Preview</h3>
            <p className="text-xs text-slate-500 mb-5">
              Bound to rptSingleIDCard · {settings.cardOrientation === 'landscape' ? '85.6 × 53.98 mm' : '53.98 × 85.6 mm'}
            </p>
            <div className="flex flex-col items-center gap-5 bg-slate-100/80 border border-slate-200 rounded-md p-6 overflow-x-auto">
              <div className="shadow-sm">
                <StaffCardFront record={record} settings={settings} />
              </div>
              <div className="shadow-sm">
                <StaffCardBack record={record} settings={settings} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface VisitorFormViewProps {
  records: VisitorCardRecord[];
  activeId: string;
  settings: CardSettings;
  onSelectId: (id: string) => void;
  onUpdate: (updated: VisitorCardRecord) => void;
  onAddNew: () => void;
  onDelete: (id: string) => void;
  onPrintVisitor: (id: string) => void;
}

export const VisitorFormView: React.FC<VisitorFormViewProps> = ({
  records,
  activeId,
  settings,
  onSelectId,
  onUpdate,
  onAddNew,
  onDelete,
  onPrintVisitor,
}) => {
  const index = Math.max(
    0,
    records.findIndex((r) => r.id === activeId)
  );
  const record = records[index];

  if (!record) {
    return (
      <div className="p-12 text-center">
        <p className="text-sm font-medium text-slate-700">No visitor record selected.</p>
        <button
          type="button"
          onClick={onAddNew}
          className="mt-3 px-4 py-2 text-xs font-medium text-white bg-[#A4373A] rounded-md"
        >
          Register First Visitor
        </button>
      </div>
    );
  }

  const updateField = <K extends keyof VisitorCardRecord>(key: K, value: VisitorCardRecord[K]) => {
    onUpdate({ ...record, [key]: value });
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="px-6 py-3 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => onSelectId(records[0].id)}
            className="p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
          >
            <ChevronsLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={index === 0}
            onClick={() => onSelectId(records[index - 1].id)}
            className="p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="px-3 text-xs font-mono text-slate-700 tabular-nums">
            Visitor {index + 1} of {records.length}
          </span>
          <button
            type="button"
            disabled={index >= records.length - 1}
            onClick={() => onSelectId(records[index + 1].id)}
            className="p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={index >= records.length - 1}
            onClick={() => onSelectId(records[records.length - 1].id)}
            className="p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
          >
            <ChevronsRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onDelete(record.id)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 bg-white border border-slate-200 rounded-md hover:bg-red-50"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete</span>
          </button>
          <button
            type="button"
            onClick={onAddNew}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Visitor</span>
          </button>
          <button
            type="button"
            onClick={() => onPrintVisitor(record.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#A4373A] rounded-md hover:bg-[#8B2C2F]"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Open Visitor ID Report</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-7 bg-white border border-slate-200 rounded-lg p-6 space-y-5">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Visitor Registration & Name Title Entry
                </h2>
                <p className="text-xs text-slate-500">
                  Fields map to tblVisitorPasses and rptVisitorIDCard
                </p>
              </div>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={record.selectedForPrint}
                  onChange={(e) => updateField('selectedForPrint', e.target.checked)}
                  className="rounded border-slate-300 text-[#A4373A]"
                />
                <span>Include in Multi-Visitor Sheet</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Pass Number</label>
                <input
                  type="text"
                  value={record.passNumber}
                  onChange={(e) => updateField('passNumber', e.target.value)}
                  className="w-full px-3 py-1.5 text-sm font-mono bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Pass Status</label>
                <select
                  value={record.status}
                  onChange={(e) => updateField('status', e.target.value as VisitorCardRecord['status'])}
                  className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                >
                  <option value="Checked In">Checked In</option>
                  <option value="Checked Out">Checked Out</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Name Title (Prefix)
                </label>
                <select
                  value={record.nameTitle}
                  onChange={(e) => updateField('nameTitle', e.target.value as NameTitle)}
                  className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                >
                  {NAME_TITLES.map((t) => (
                    <option key={t || 'none'} value={t}>
                      {t || '(No Prefix)'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Visitor Full Name</label>
                <input
                  type="text"
                  value={record.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Visitor Title / Designation
                </label>
                <input
                  type="text"
                  value={record.visitorTitle}
                  onChange={(e) => updateField('visitorTitle', e.target.value)}
                  placeholder="e.g., Visiting Professor, External Auditor"
                  className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Home Organization</label>
                <input
                  type="text"
                  value={record.organization}
                  onChange={(e) => updateField('organization', e.target.value)}
                  className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Host Name</label>
                <input
                  type="text"
                  value={record.hostName}
                  onChange={(e) => updateField('hostName', e.target.value)}
                  className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Destination Department</label>
                <input
                  type="text"
                  value={record.department}
                  onChange={(e) => updateField('department', e.target.value)}
                  className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">Purpose of Visit</label>
                <input
                  type="text"
                  value={record.purpose}
                  onChange={(e) => updateField('purpose', e.target.value)}
                  className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Access Zone</label>
                <input
                  type="text"
                  value={record.accessZone}
                  onChange={(e) => updateField('accessZone', e.target.value)}
                  className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Valid Until</label>
                <input
                  type="text"
                  value={record.validUntil}
                  onChange={(e) => updateField('validUntil', e.target.value)}
                  className="w-full px-3 py-1.5 text-sm font-mono bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-slate-700">Visitor Badge Portrait</div>
                <div className="text-xs text-slate-500">Optional camera or file upload</div>
              </div>
              <div className="flex items-center gap-2">
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-300 rounded-md hover:bg-slate-100 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) readPhotoFile(file, (url) => updateField('photoUrl', url));
                    }}
                  />
                </label>
                {record.photoUrl && (
                  <button
                    type="button"
                    onClick={() => updateField('photoUrl', '')}
                    className="px-2.5 py-1.5 text-xs text-slate-500 hover:text-red-600"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="xl:col-span-5 bg-white border border-slate-200 rounded-lg p-6">
            <h3 className="text-sm font-semibold text-slate-900">Live Visitor Pass Preview</h3>
            <p className="text-xs text-slate-500 mb-5">
              Bound to rptVisitorIDCard with Name Title formatting
            </p>
            <div className="flex flex-col items-center justify-center bg-slate-100/80 border border-slate-200 rounded-md p-6 overflow-x-auto">
              <div className="shadow-sm">
                <VisitorCardWithTitle record={record} settings={settings} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
