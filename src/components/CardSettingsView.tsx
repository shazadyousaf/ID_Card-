import React from 'react';
import { RotateCcw } from 'lucide-react';
import { CardSettings, StaffCardRecord } from '../types';
import { StaffCardFront } from './IDCardVisual';

interface CardSettingsViewProps {
  settings: CardSettings;
  sampleStaff: StaffCardRecord;
  onChange: (settings: CardSettings) => void;
  onResetAllData: () => void;
}

const STAFF_SWATCHES = [
  { label: 'Access Crimson', value: '#A4373A' },
  { label: 'Executive Navy', value: '#1E3A5F' },
  { label: 'Forest Slate', value: '#1E4D3B' },
  { label: 'Graphite', value: '#1E293B' },
];

const VISITOR_SWATCHES = [
  { label: 'Amber Security', value: '#B45309' },
  { label: 'Deep Teal', value: '#0F766E' },
  { label: 'Burgundy', value: '#881337' },
  { label: 'Slate Blue', value: '#334155' },
];

export const CardSettingsView: React.FC<CardSettingsViewProps> = ({
  settings,
  sampleStaff,
  onChange,
  onResetAllData,
}) => {
  const update = <K extends keyof CardSettings>(key: K, value: CardSettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <div className="h-full overflow-auto p-6 bg-slate-50">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 space-y-5">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Organization & Print Page Setup
              </h2>
              <p className="text-xs text-slate-500">
                Global header, signatory, and CR80 layout defaults across all three reports
              </p>
            </div>
            <button
              type="button"
              onClick={onResetAllData}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restore Sample DB</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Organization / Institution Name
              </label>
              <input
                type="text"
                value={settings.organizationName}
                onChange={(e) => update('organizationName', e.target.value)}
                className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Card Header Subtitle
              </label>
              <input
                type="text"
                value={settings.organizationSubtitle}
                onChange={(e) => update('organizationSubtitle', e.target.value)}
                className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Authorized Signatory Name
              </label>
              <input
                type="text"
                value={settings.signatoryName}
                onChange={(e) => update('signatoryName', e.target.value)}
                className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Signatory Title
              </label>
              <input
                type="text"
                value={settings.signatoryTitle}
                onChange={(e) => update('signatoryTitle', e.target.value)}
                className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Return / Security Desk Contact (Printed on Card Back)
              </label>
              <input
                type="text"
                value={settings.emergencyContact}
                onChange={(e) => update('emergencyContact', e.target.value)}
                className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#A4373A]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Default Card Orientation
              </label>
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md">
                {(['landscape', 'portrait'] as const).map((orient) => (
                  <button
                    key={orient}
                    type="button"
                    onClick={() => update('cardOrientation', orient)}
                    className={`flex-1 px-3 py-1 text-xs font-medium rounded capitalize transition-colors ${
                      settings.cardOrientation === orient
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {orient}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Print Sheet Paper Size
              </label>
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md">
                {(['A4', 'Letter'] as const).map((paper) => (
                  <button
                    key={paper}
                    type="button"
                    onClick={() => update('paperSize', paper)}
                    className={`flex-1 px-3 py-1 text-xs font-medium rounded transition-colors ${
                      settings.paperSize === paper
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {paper}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            <div>
              <span className="block text-xs font-medium text-slate-700 mb-2">
                Staff ID Banner Color
              </span>
              <div className="flex items-center gap-2">
                {STAFF_SWATCHES.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => update('cardAccentColor', s.value)}
                    title={s.label}
                    className={`w-7 h-7 rounded-md border-2 transition-transform ${
                      settings.cardAccentColor === s.value
                        ? 'border-slate-900 scale-105'
                        : 'border-transparent'
                    }`}
                    style={{ backgroundColor: s.value }}
                  />
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-slate-700 mb-2">
                Visitor Pass Banner Color
              </span>
              <div className="flex items-center gap-2">
                {VISITOR_SWATCHES.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => update('visitorAccentColor', s.value)}
                    title={s.label}
                    className={`w-7 h-7 rounded-md border-2 transition-transform ${
                      settings.visitorAccentColor === s.value
                        ? 'border-slate-900 scale-105'
                        : 'border-transparent'
                    }`}
                    style={{ backgroundColor: s.value }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-6">
          <h3 className="text-sm font-semibold text-slate-900">Template Sample Preview</h3>
          <p className="text-xs text-slate-500 mb-4">Reflects current organization & theme settings</p>
          <div className="flex justify-center p-6 bg-slate-100 border border-slate-200 rounded-md overflow-x-auto">
            <div className="shadow-sm">
              <StaffCardFront record={sampleStaff} settings={settings} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
