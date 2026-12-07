import React, { useEffect, useState } from 'react';
import {
  BadgeCheck,
  Code2,
  Database,
  FileSpreadsheet,
  FileText,
  Grid2x2,
  Menu,
  Printer,
  Settings,
  Table2,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react';
import {
  ActiveView,
  CardSettings,
  StaffCardRecord,
  VisitorCardRecord,
} from './types';
import {
  INITIAL_SETTINGS,
  INITIAL_STAFF_RECORDS,
  INITIAL_VISITOR_RECORDS,
} from './data/seedData';
import { StaffDatasheetView, VisitorDatasheetView } from './components/DatasheetView';
import { StaffFormView, VisitorFormView } from './components/RecordFormView';
import { CardSettingsView } from './components/CardSettingsView';
import {
  MultiIDReportView,
  SingleIDReportView,
  VisitorIDReportView,
} from './components/ReportViews';
import { AccessBlueprintView } from './components/AccessBlueprintView';

const STORAGE_KEYS = {
  staff: 'accessid_staff_v1',
  visitor: 'accessid_visitor_v1',
  settings: 'accessid_settings_v1',
};

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const VIEW_BREADCRUMBS: Record<ActiveView, { group: string; objectName: string; title: string }> = {
  tblStaffCards: { group: 'Tables', objectName: 'tblStaffCards', title: 'Staff ID Datasheet' },
  tblVisitorPasses: { group: 'Tables', objectName: 'tblVisitorPasses', title: 'Visitor Log Datasheet' },
  frmStaffEntry: { group: 'Forms', objectName: 'frmStaffEntry', title: 'Staff ID Entry Form' },
  frmVisitorEntry: { group: 'Forms', objectName: 'frmVisitorEntry', title: 'Visitor Pass & Name Title Form' },
  frmCardDesign: { group: 'Forms', objectName: 'frmCardDesign', title: 'Organization & Page Setup' },
  rptSingleIDCard: { group: 'Reports', objectName: 'rptSingleIDCard', title: 'Single ID Card Report' },
  rptMultiIDCardPage: { group: 'Reports', objectName: 'rptMultiIDCardPage', title: 'Multiple ID Cards on Single Page' },
  rptVisitorIDCard: { group: 'Reports', objectName: 'rptVisitorIDCard', title: 'Visitor ID Card with Name Title' },
  sqlBlueprint: { group: 'Blueprint', objectName: 'modIDCardPrint', title: 'MS Access SQL & VBA Export' },
};

export default function App() {
  const [staffRecords, setStaffRecords] = useState<StaffCardRecord[]>(() =>
    loadStored(STORAGE_KEYS.staff, INITIAL_STAFF_RECORDS)
  );
  const [visitorRecords, setVisitorRecords] = useState<VisitorCardRecord[]>(() =>
    loadStored(STORAGE_KEYS.visitor, INITIAL_VISITOR_RECORDS)
  );
  const [settings, setSettings] = useState<CardSettings>(() =>
    loadStored(STORAGE_KEYS.settings, INITIAL_SETTINGS)
  );

  const [activeView, setActiveView] = useState<ActiveView>('rptSingleIDCard');
  const [activeStaffId, setActiveStaffId] = useState<string>(
    () => staffRecords[0]?.id ?? ''
  );
  const [activeVisitorId, setActiveVisitorId] = useState<string>(
    () => visitorRecords[0]?.id ?? ''
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.staff, JSON.stringify(staffRecords));
    } catch {
      // Ignore quota exceeded
    }
  }, [staffRecords]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.visitor, JSON.stringify(visitorRecords));
    } catch {
      // Ignore quota exceeded
    }
  }, [visitorRecords]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    } catch {
      // Ignore quota exceeded
    }
  }, [settings]);

  // Staff CRUD Handlers
  const handleToggleStaffPrint = (id: string) => {
    setStaffRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, selectedForPrint: !r.selectedForPrint } : r))
    );
  };

  const handleSelectAllStaffPrint = (selected: boolean) => {
    setStaffRecords((prev) => prev.map((r) => ({ ...r, selectedForPrint: selected })));
  };

  const handleUpdateStaff = (updated: StaffCardRecord) => {
    setStaffRecords((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
  };

  const handleAddStaff = () => {
    const nextNum = staffRecords.length + 101;
    const newRec: StaffCardRecord = {
      id: `stf-${Date.now()}`,
      cardNumber: `AIT-2026-0${nextNum}`,
      title: 'Mr.',
      fullName: 'New Staff Member',
      jobTitle: 'Staff Officer',
      department: 'Administration',
      bloodGroup: 'O+',
      phone: '+1 (555) 310-0000',
      email: 'staff@alverna.edu',
      issueDate: new Date().toISOString().slice(0, 10),
      expiryDate: '2028-12-31',
      status: 'Active',
      photoUrl: '',
      selectedForPrint: true,
    };
    setStaffRecords((prev) => [newRec, ...prev]);
    setActiveStaffId(newRec.id);
    setActiveView('frmStaffEntry');
  };

  const handleDeleteStaff = (id: string) => {
    setStaffRecords((prev) => {
      const next = prev.filter((r) => r.id !== id);
      if (activeStaffId === id) {
        setActiveStaffId(next[0]?.id ?? '');
      }
      return next;
    });
  };

  // Visitor CRUD Handlers
  const handleToggleVisitorPrint = (id: string) => {
    setVisitorRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, selectedForPrint: !r.selectedForPrint } : r))
    );
  };

  const handleUpdateVisitor = (updated: VisitorCardRecord) => {
    setVisitorRecords((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
  };

  const handleAddVisitor = () => {
    const nextNum = visitorRecords.length + 41;
    const today = new Date().toISOString().slice(0, 10);
    const newRec: VisitorCardRecord = {
      id: `vis-${Date.now()}`,
      passNumber: `VIS-2026-0${nextNum}`,
      nameTitle: 'Dr.',
      fullName: 'New Guest Visitor',
      visitorTitle: 'Visiting Guest',
      organization: 'External Organization',
      hostName: 'Dr. Sana Qureshi',
      department: 'Administration',
      purpose: 'Official Campus Meeting',
      visitDate: today,
      validUntil: `${today} 17:00`,
      accessZone: 'Zone A · Main Reception & Admin',
      photoUrl: '',
      status: 'Checked In',
      selectedForPrint: true,
    };
    setVisitorRecords((prev) => [newRec, ...prev]);
    setActiveVisitorId(newRec.id);
    setActiveView('frmVisitorEntry');
  };

  const handleDeleteVisitor = (id: string) => {
    setVisitorRecords((prev) => {
      const next = prev.filter((r) => r.id !== id);
      if (activeVisitorId === id) {
        setActiveVisitorId(next[0]?.id ?? '');
      }
      return next;
    });
  };

  const handleResetAllData = () => {
    setStaffRecords(INITIAL_STAFF_RECORDS);
    setVisitorRecords(INITIAL_VISITOR_RECORDS);
    setSettings(INITIAL_SETTINGS);
    setActiveStaffId(INITIAL_STAFF_RECORDS[0].id);
    setActiveVisitorId(INITIAL_VISITOR_RECORDS[0].id);
  };

  const handleTopPrintAction = () => {
    if (
      activeView === 'rptSingleIDCard' ||
      activeView === 'rptMultiIDCardPage' ||
      activeView === 'rptVisitorIDCard'
    ) {
      window.print();
    } else if (activeView === 'tblVisitorPasses' || activeView === 'frmVisitorEntry') {
      setActiveView('rptVisitorIDCard');
    } else {
      setActiveView('rptSingleIDCard');
    }
  };

  const breadcrumb = VIEW_BREADCRUMBS[activeView];
  const isOnReport =
    activeView === 'rptSingleIDCard' ||
    activeView === 'rptMultiIDCardPage' ||
    activeView === 'rptVisitorIDCard';

  const navSelect = (view: ActiveView) => {
    setActiveView(view);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen h-screen flex flex-col bg-slate-50 text-slate-900 overflow-hidden">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="no-print h-14 px-6 bg-white border-b border-slate-200 flex items-center justify-between gap-8 shrink-0">
        {/* Zone 1: Brand Wordmark (Single text element) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            className="lg:hidden p-1.5 -ml-1.5 rounded-md text-slate-600 hover:bg-slate-100"
            aria-label="Toggle Access Objects sidebar"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <button
            type="button"
            onClick={() => setActiveView('tblStaffCards')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-[#A4373A] transition-colors"
          >
            AccessID Studio
          </button>
        </div>

        {/* Zone 2: 5 Concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <button
            type="button"
            onClick={() => navSelect('tblStaffCards')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              activeView === 'tblStaffCards' || activeView === 'tblVisitorPasses'
                ? 'border-[#A4373A] text-slate-900'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Datasheet
          </button>
          <button
            type="button"
            onClick={() => navSelect('rptSingleIDCard')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              activeView === 'rptSingleIDCard'
                ? 'border-[#A4373A] text-slate-900'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Single Card
          </button>
          <button
            type="button"
            onClick={() => navSelect('rptMultiIDCardPage')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              activeView === 'rptMultiIDCardPage'
                ? 'border-[#A4373A] text-slate-900'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Multi-Card Sheet
          </button>
          <button
            type="button"
            onClick={() => navSelect('rptVisitorIDCard')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              activeView === 'rptVisitorIDCard'
                ? 'border-[#A4373A] text-slate-900'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Visitor Pass
          </button>
          <button
            type="button"
            onClick={() => navSelect('sqlBlueprint')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              activeView === 'sqlBlueprint'
                ? 'border-[#A4373A] text-slate-900'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Access Blueprint
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={handleTopPrintAction}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#A4373A] rounded-md hover:bg-[#8B2C2F] transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{isOnReport ? 'Print Report' : 'Open Print Preview'}</span>
          </button>
        </div>
      </header>

      {/* Main Workspace: Sidebar Navigation + Viewport */}
      <div className="flex-1 flex min-h-0 relative">
        {/* Microsoft Access Object Explorer Sidebar */}
        <aside
          className={`no-print ${
            sidebarOpen ? 'fixed inset-y-14 left-0 z-30 block' : 'hidden'
          } lg:static lg:block w-[256px] shrink-0 bg-white border-r border-slate-200 overflow-y-auto`}
        >
          <div className="p-4 space-y-6">
            <div className="flex items-center gap-2 px-2 pb-2 border-b border-slate-100">
              <Database className="w-4 h-4 text-[#A4373A]" />
              <span className="text-xs font-semibold text-slate-800 tracking-tight">
                Access Objects
              </span>
            </div>

            {/* Reports Group (Prominent since reports are primary user request) */}
            <div>
              <div className="px-2 mb-1.5 text-[11px] font-semibold text-slate-400 tracking-wide">
                Reports
              </div>
              <div className="space-y-0.5">
                <button
                  type="button"
                  onClick={() => navSelect('rptSingleIDCard')}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-md text-xs font-medium transition-colors ${
                    activeView === 'rptSingleIDCard'
                      ? 'bg-[#A4373A]/10 text-[#A4373A]'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <FileText className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">rptSingleIDCard</span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums">1/pg</span>
                </button>

                <button
                  type="button"
                  onClick={() => navSelect('rptMultiIDCardPage')}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-md text-xs font-medium transition-colors ${
                    activeView === 'rptMultiIDCardPage'
                      ? 'bg-[#A4373A]/10 text-[#A4373A]'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <Grid2x2 className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">rptMultiIDCardPage</span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                    {staffRecords.filter((r) => r.selectedForPrint).length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => navSelect('rptVisitorIDCard')}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-md text-xs font-medium transition-colors ${
                    activeView === 'rptVisitorIDCard'
                      ? 'bg-[#A4373A]/10 text-[#A4373A]'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <BadgeCheck className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">rptVisitorIDCard</span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                    {visitorRecords.length}
                  </span>
                </button>
              </div>
            </div>

            {/* Tables Group */}
            <div>
              <div className="px-2 mb-1.5 text-[11px] font-semibold text-slate-400 tracking-wide">
                Tables
              </div>
              <div className="space-y-0.5">
                <button
                  type="button"
                  onClick={() => navSelect('tblStaffCards')}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-md text-xs font-medium transition-colors ${
                    activeView === 'tblStaffCards'
                      ? 'bg-[#A4373A]/10 text-[#A4373A]'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <Table2 className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">tblStaffCards</span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                    {staffRecords.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => navSelect('tblVisitorPasses')}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-md text-xs font-medium transition-colors ${
                    activeView === 'tblVisitorPasses'
                      ? 'bg-[#A4373A]/10 text-[#A4373A]'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <FileSpreadsheet className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">tblVisitorPasses</span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                    {visitorRecords.length}
                  </span>
                </button>
              </div>
            </div>

            {/* Forms Group */}
            <div>
              <div className="px-2 mb-1.5 text-[11px] font-semibold text-slate-400 tracking-wide">
                Forms
              </div>
              <div className="space-y-0.5">
                <button
                  type="button"
                  onClick={() => navSelect('frmStaffEntry')}
                  className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-md text-xs font-medium transition-colors ${
                    activeView === 'frmStaffEntry'
                      ? 'bg-[#A4373A]/10 text-[#A4373A]'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <UserPlus className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">frmStaffEntry</span>
                </button>

                <button
                  type="button"
                  onClick={() => navSelect('frmVisitorEntry')}
                  className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-md text-xs font-medium transition-colors ${
                    activeView === 'frmVisitorEntry'
                      ? 'bg-[#A4373A]/10 text-[#A4373A]'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">frmVisitorEntry</span>
                </button>

                <button
                  type="button"
                  onClick={() => navSelect('frmCardDesign')}
                  className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-md text-xs font-medium transition-colors ${
                    activeView === 'frmCardDesign'
                      ? 'bg-[#A4373A]/10 text-[#A4373A]'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Settings className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">frmCardDesign</span>
                </button>
              </div>
            </div>

            {/* Modules & SQL */}
            <div>
              <div className="px-2 mb-1.5 text-[11px] font-semibold text-slate-400 tracking-wide">
                Modules & SQL
              </div>
              <button
                type="button"
                onClick={() => navSelect('sqlBlueprint')}
                className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-md text-xs font-medium transition-colors ${
                  activeView === 'sqlBlueprint'
                    ? 'bg-[#A4373A]/10 text-[#A4373A]'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Code2 className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">modIDCardPrint</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Active Object Viewport */}
        <main className="flex-1 flex flex-col min-w-0 min-h-0">
          {/* Object Breadcrumb Sub-Header */}
          <div className="no-print px-6 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-2 text-xs text-slate-500 min-w-0">
              <span>{breadcrumb.group}</span>
              <span aria-hidden="true">/</span>
              <span className="font-mono text-slate-700">{breadcrumb.objectName}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-slate-900 truncate">{breadcrumb.title}</span>
            </div>

            <div className="hidden sm:flex items-center gap-3 text-xs text-slate-500 shrink-0">
              <span>{settings.organizationName}</span>
            </div>
          </div>

          {/* Dynamic Object Body */}
          <div className="flex-1 min-h-0 overflow-hidden">
            {activeView === 'tblStaffCards' && (
              <StaffDatasheetView
                records={staffRecords}
                onTogglePrint={handleToggleStaffPrint}
                onSelectAllPrint={handleSelectAllStaffPrint}
                onEditRecord={(id) => {
                  setActiveStaffId(id);
                  setActiveView('frmStaffEntry');
                }}
                onPreviewSingle={(id) => {
                  setActiveStaffId(id);
                  setActiveView('rptSingleIDCard');
                }}
                onDeleteRecord={handleDeleteStaff}
                onAddNew={handleAddStaff}
                onOpenMultiReport={() => setActiveView('rptMultiIDCardPage')}
              />
            )}

            {activeView === 'tblVisitorPasses' && (
              <VisitorDatasheetView
                records={visitorRecords}
                onEditRecord={(id) => {
                  setActiveVisitorId(id);
                  setActiveView('frmVisitorEntry');
                }}
                onPreviewVisitor={(id) => {
                  setActiveVisitorId(id);
                  setActiveView('rptVisitorIDCard');
                }}
                onTogglePrint={handleToggleVisitorPrint}
                onDeleteRecord={handleDeleteVisitor}
                onAddNew={handleAddVisitor}
              />
            )}

            {activeView === 'frmStaffEntry' && (
              <StaffFormView
                records={staffRecords}
                activeId={activeStaffId}
                settings={settings}
                onSelectId={setActiveStaffId}
                onUpdate={handleUpdateStaff}
                onAddNew={handleAddStaff}
                onDelete={handleDeleteStaff}
                onPrintSingle={(id) => {
                  setActiveStaffId(id);
                  setActiveView('rptSingleIDCard');
                }}
              />
            )}

            {activeView === 'frmVisitorEntry' && (
              <VisitorFormView
                records={visitorRecords}
                activeId={activeVisitorId}
                settings={settings}
                onSelectId={setActiveVisitorId}
                onUpdate={handleUpdateVisitor}
                onAddNew={handleAddVisitor}
                onDelete={handleDeleteVisitor}
                onPrintVisitor={(id) => {
                  setActiveVisitorId(id);
                  setActiveView('rptVisitorIDCard');
                }}
              />
            )}

            {activeView === 'frmCardDesign' && (
              <CardSettingsView
                settings={settings}
                sampleStaff={staffRecords[0] ?? INITIAL_STAFF_RECORDS[0]}
                onChange={setSettings}
                onResetAllData={handleResetAllData}
              />
            )}

            {activeView === 'rptSingleIDCard' && (
              <SingleIDReportView
                records={staffRecords}
                activeId={activeStaffId}
                settings={settings}
                onSelectId={setActiveStaffId}
                onUpdateSettings={(patch) => setSettings((prev) => ({ ...prev, ...patch }))}
              />
            )}

            {activeView === 'rptMultiIDCardPage' && (
              <MultiIDReportView
                records={staffRecords}
                settings={settings}
                onTogglePrint={handleToggleStaffPrint}
                onUpdateSettings={(patch) => setSettings((prev) => ({ ...prev, ...patch }))}
              />
            )}

            {activeView === 'rptVisitorIDCard' && (
              <VisitorIDReportView
                records={visitorRecords}
                activeId={activeVisitorId}
                settings={settings}
                onSelectId={setActiveVisitorId}
                onUpdateSettings={(patch) => setSettings((prev) => ({ ...prev, ...patch }))}
              />
            )}

            {activeView === 'sqlBlueprint' && <AccessBlueprintView />}
          </div>
        </main>
      </div>
    </div>
  );
}
