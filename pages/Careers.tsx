import React, { useEffect, useState } from 'react';
import { Bell, Download, ExternalLink, FileText, X } from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';

const PROCUREMENT_PDF_PATH = '/notices/procurement-notice.pdf';

const Careers: React.FC = () => {
  useDocumentMetadata(
    'Careers & Notices | CNEST TBI',
    'Explore recruitment updates and official notices, including procurement notices, from CNEST TBI at KLE Technological University, Belagavi.'
  );

  const [isProcurementOpen, setIsProcurementOpen] = useState(false);

  useEffect(() => {
    if (!isProcurementOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsProcurementOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isProcurementOpen]);

  return (
    <section className="pt-28 pb-20 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <header className="border-b border-gray-200 dark:border-gray-800 pb-8 mb-12">
          <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-2">
            CNEST TBI
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 leading-tight">
            Careers &amp; Notices
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            Recruitment updates and official institutional notices from CNEST TBI, KLE Technological University, Belagavi.
          </p>
        </header>

        {/* Recruitments */}
        <div className="mb-12">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Recruitments
          </h2>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-8 sm:p-10 flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
            <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center shrink-0">
              <Bell className="w-7 h-7 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                No Current Openings
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                There are no active recruitment positions at this time. Please check back later for future opportunities at CNEST TBI.
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                New positions will be announced here as they become available.
              </p>
            </div>
          </div>
        </div>

        {/* Official Notices */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Official Notices
          </h2>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 divide-y divide-gray-200 dark:divide-gray-700">
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700/70 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                  <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white">
                    Procurement Notice
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-0.5">
                    Supply and installation of equipment and infrastructure for CNEST TBI 2.0
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Dated 2-7-2026
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsProcurementOpen(true)}
                className="self-start sm:self-center inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 hover:border-blue-600 hover:text-blue-600 dark:hover:border-blue-400 dark:hover:text-blue-400 transition-colors cursor-pointer shrink-0"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>View Procurement Notice</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lazy-mounted Local PDF Viewer Modal */}
      {isProcurementOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="procurement-notice-title"
          onClick={() => setIsProcurementOpen(false)}
        >
          <div
            className="w-full max-w-4xl h-[85vh] bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-2xl flex flex-col overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
              <div className="min-w-0">
                <h2
                  id="procurement-notice-title"
                  className="text-base sm:text-lg font-bold text-gray-900 dark:text-white truncate"
                >
                  Procurement Notice — CNEST TBI 2.0
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Dated 2-7-2026 · Official Document
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsProcurementOpen(false)}
                className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-colors cursor-pointer shrink-0"
                aria-label="Close procurement notice viewer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Embedded Local PDF */}
            <div className="flex-1 bg-gray-100 dark:bg-gray-950 overflow-hidden">
              <iframe
                src={`${PROCUREMENT_PDF_PATH}#view=FitH`}
                title="CNEST TBI 2.0 Procurement Notice"
                className="w-full h-full border-0 bg-white"
              />
            </div>

            {/* Mobile Fallback Bar (for mobile browsers that do not render inline PDFs) */}
            <div className="flex md:hidden items-center justify-between gap-3 px-4 py-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
              <span className="text-xs text-gray-600 dark:text-gray-300">
                PDF not showing inline?
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={PROCUREMENT_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open</span>
                </a>
                <a
                  href={PROCUREMENT_PDF_PATH}
                  download="CNEST-Procurement-Notice.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 hover:border-blue-600 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Careers;
