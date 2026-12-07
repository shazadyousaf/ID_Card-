import React, { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { ACCESS_DDL_SQL, ACCESS_QUERIES_SQL, ACCESS_VBA_MODULE } from '../data/accessBlueprint';

export const AccessBlueprintView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ddl' | 'queries' | 'vba'>('ddl');
  const [copied, setCopied] = useState(false);

  const activeCode =
    activeTab === 'ddl'
      ? ACCESS_DDL_SQL
      : activeTab === 'queries'
      ? ACCESS_QUERIES_SQL
      : ACCESS_VBA_MODULE;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in some embedded contexts; download button remains available
    }
  };

  const handleDownloadAll = () => {
    const bundle = [
      ACCESS_DDL_SQL,
      '',
      ACCESS_QUERIES_SQL,
      '',
      ACCESS_VBA_MODULE,
    ].join('\n');
    const blob = new Blob([bundle], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'AccessID_Schema_Queries_VBA.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-full overflow-auto p-6 bg-slate-50">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="bg-white border border-slate-200 rounded-lg p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Microsoft Access Desktop (.accdb) SQL & VBA Blueprint
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Mirror schema, Access queries, CR80 report page setup, and VBA print routines for desktop Microsoft Access
              </p>
            </div>
            <button
              type="button"
              onClick={handleDownloadAll}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#A4373A] rounded-md hover:bg-[#8B2C2F] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Full Bundle (.txt)</span>
            </button>
          </div>

          {/* Report Geometry Reference */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-4 border-b border-slate-100">
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-md">
              <div className="font-mono text-xs font-semibold text-[#A4373A]">rptSingleIDCard</div>
              <div className="text-xs font-medium text-slate-900 mt-1">Single ID Card Report</div>
              <p className="text-xs text-slate-500 mt-1">
                1 column · Detail 3.37&quot; × 2.125&quot; (CR80). Filtered by active Form ID via qrySingleIDCard.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-md">
              <div className="font-mono text-xs font-semibold text-[#A4373A]">rptMultiIDCardPage</div>
              <div className="text-xs font-medium text-slate-900 mt-1">Multiple IDs / Single Page</div>
              <p className="text-xs text-slate-500 mt-1">
                Page Setup → Columns: 2 (Landscape) or 3 (Portrait) · Across then Down · SelectedForPrint = True.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-md">
              <div className="font-mono text-xs font-semibold text-[#A4373A]">rptVisitorIDCard</div>
              <div className="text-xs font-medium text-slate-900 mt-1">Visitor ID w/ Name Title</div>
              <p className="text-xs text-slate-500 mt-1">
                ControlSource: =Trim([NameTitle] &amp; &quot; &quot; &amp; [FullName]) paired with [VisitorTitle] &amp; [HostName].
              </p>
            </div>
          </div>

          {/* Code Tabs */}
          <div className="pt-4">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md">
                <button
                  type="button"
                  onClick={() => setActiveTab('ddl')}
                  className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                    activeTab === 'ddl'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Tables DDL (SQL)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('queries')}
                  className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                    activeTab === 'queries'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Report Queries
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('vba')}
                  className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                    activeTab === 'vba'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  VBA Print Module
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>

            <pre className="p-4 bg-slate-900 text-slate-100 rounded-md text-xs font-mono overflow-x-auto leading-relaxed">
              <code>{activeCode}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
