import { useState } from 'react';
import {
  FileDown,
  RotateCcw,
  Sparkles,
  PenLine,
  Eye,
  FileText,
  Palette,
  ZoomIn,
  ZoomOut,
  CheckCircle2,
} from 'lucide-react';
import { useCVStorage } from './hooks/useCVStorage';
import { UI_LABELS } from './data/labels';
import { EditorPanel } from './components/editor/EditorPanel';
import { DesignPanel } from './components/editor/DesignPanel';
import { ExecutiveTemplate } from './components/templates/ExecutiveTemplate';
import { MinimalTemplate } from './components/templates/MinimalTemplate';
import { CorporateTemplate } from './components/templates/CorporateTemplate';
import { HarvardTemplate } from './components/templates/HarvardTemplate';
import { TimelineTemplate } from './components/templates/TimelineTemplate';
import { SwissTemplate } from './components/templates/SwissTemplate';

export default function App() {
  const {
    cv,
    setCv,
    lang,
    setLang,
    design,
    setDesign,
    lastSaved,
    loadSample,
    resetCV,
    exportJSON,
    importJSON,
  } = useCVStorage();

  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit');
  const [leftTab, setLeftTab] = useState<'content' | 'design'>('content');
  const [zoom, setZoom] = useState<number>(() =>
    typeof window !== 'undefined' && window.innerWidth < 640 ? 0.45 : 0.82
  );
  const [editorKey, setEditorKey] = useState(0);

  const t = UI_LABELS[lang];

  const handleLoadSample = () => {
    loadSample(lang);
    setEditorKey((k) => k + 1);
  };

  const handleReset = () => {
    const ok = window.confirm(
      lang === 'fr'
        ? 'Voulez-vous vraiment vider tout le CV ?'
        : 'Do you really want to clear the entire CV?'
    );
    if (!ok) return;
    resetCV();
    setEditorKey((k) => k + 1);
  };

  const handleImportJSON = async (file: File) => {
    const ok = await importJSON(file);
    if (ok) setEditorKey((k) => k + 1);
    return ok;
  };

  const handleDownloadPDF = () => {
    const originalTitle = document.title;
    const cleanName = cv.personal.fullName.trim() || 'CV';
    document.title = `CV - ${cleanName}`;
    window.print();
    setTimeout(() => {
      document.title = originalTitle;
    }, 300);
  };

  const renderTemplate = () => {
    switch (design.template) {
      case 'executive':
        return <ExecutiveTemplate cv={cv} lang={lang} design={design} />;
      case 'corporate':
        return <CorporateTemplate cv={cv} lang={lang} design={design} />;
      case 'harvard':
        return <HarvardTemplate cv={cv} lang={lang} design={design} />;
      case 'timeline':
        return <TimelineTemplate cv={cv} lang={lang} design={design} />;
      case 'swiss':
        return <SwissTemplate cv={cv} lang={lang} design={design} />;
      case 'minimal':
      default:
        return <MinimalTemplate cv={cv} lang={lang} design={design} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#e8ecf2] text-slate-900 flex flex-col">
      {/* Top Bar */}
      <header className="no-print sticky top-0 z-30 bg-[#061430] text-white border-b border-white/10">
        <div className="max-w-[1600px] mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-[#f47b20]" />
            <div>
              <h1 className="text-sm sm:text-base font-bold leading-tight">{t.appTitle}</h1>
              <div className="flex items-center gap-1.5 text-[11px] text-white/60">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                <span>
                  {lang === 'fr' ? `Enregistré à ${lastSaved}` : `Saved at ${lastSaved}`}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* FR / EN */}
            <div className="flex rounded-full bg-white/10 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setLang('fr')}
                className={`px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
                  lang === 'fr' ? 'bg-[#f47b20] text-white' : 'text-white/75 hover:text-white'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
                  lang === 'en' ? 'bg-[#f47b20] text-white' : 'text-white/75 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={handleLoadSample}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#f47b20]" />
              <span className="hidden sm:inline">{t.loadSample}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.reset}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPDF}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#f47b20] hover:bg-[#dc6814] text-white text-xs sm:text-sm font-semibold shadow-sm cursor-pointer transition-colors"
            >
              <FileDown className="w-4 h-4" />
              <span>{t.downloadPdf}</span>
            </button>
          </div>
        </div>

        {/* Mobile Edit / Preview Tabs */}
        <div className="lg:hidden grid grid-cols-2 border-t border-white/10 text-sm font-semibold">
          <button
            type="button"
            onClick={() => setMobileTab('edit')}
            className={`flex items-center justify-center gap-2 py-2.5 cursor-pointer ${
              mobileTab === 'edit'
                ? 'text-[#f47b20] border-b-2 border-[#f47b20] bg-white/5'
                : 'text-white/75'
            }`}
          >
            <PenLine className="w-4 h-4" />
            <span>{t.editTab}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('preview')}
            className={`flex items-center justify-center gap-2 py-2.5 cursor-pointer ${
              mobileTab === 'preview'
                ? 'text-[#f47b20] border-b-2 border-[#f47b20] bg-white/5'
                : 'text-white/75'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>{t.previewTab}</span>
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto grid grid-cols-1 lg:grid-cols-[430px_1fr] items-start">
        {/* Left Sidebar: Content / Design */}
        <aside
          className={`no-print bg-[#f4f7fc] border-r border-slate-200/90 lg:sticky lg:top-[57px] lg:h-[calc(100vh-57px)] lg:overflow-y-auto px-4 pt-4 ${
            mobileTab === 'edit' ? 'block' : 'hidden'
          } lg:block`}
        >
          <div className="grid grid-cols-2 gap-1 rounded-full bg-slate-200/70 p-1 mb-4 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setLeftTab('content')}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-full cursor-pointer transition-colors ${
                leftTab === 'content'
                  ? 'bg-white text-[#0a2a66] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <PenLine className="w-3.5 h-3.5" />
              <span>{lang === 'fr' ? 'Contenu' : 'Content'}</span>
            </button>
            <button
              type="button"
              onClick={() => setLeftTab('design')}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-full cursor-pointer transition-colors ${
                leftTab === 'design'
                  ? 'bg-white text-[#0a2a66] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Palette className="w-3.5 h-3.5" />
              <span>Design</span>
            </button>
          </div>

          {leftTab === 'content' ? (
            <EditorPanel key={editorKey} cv={cv} setCv={setCv} lang={lang} />
          ) : (
            <DesignPanel
              design={design}
              setDesign={setDesign}
              lang={lang}
              onExportJSON={exportJSON}
              onImportJSON={handleImportJSON}
            />
          )}
        </aside>

        {/* Right Canvas Desk */}
        <section
          className={`${
            mobileTab === 'preview' ? 'flex' : 'hidden'
          } lg:flex flex-col items-center px-4 py-6 overflow-x-auto min-h-[calc(100vh-57px)]`}
        >
          {/* Floating M3 Zoom Pill */}
          <div className="no-print mb-4 inline-flex items-center gap-1 rounded-full bg-white border border-slate-200 shadow-sm px-2 py-1 text-xs font-medium text-slate-700">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.4, Number((z - 0.1).toFixed(2))))}
              className="p-1.5 rounded-full hover:bg-slate-100 cursor-pointer"
              aria-label="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="w-12 text-center tabular-nums">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.2, Number((z + 0.1).toFixed(2))))}
              className="p-1.5 rounded-full hover:bg-slate-100 cursor-pointer"
              aria-label="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() =>
                setZoom(typeof window !== 'undefined' && window.innerWidth < 640 ? 0.45 : 0.82)
              }
              className="px-2.5 py-1 rounded-full hover:bg-slate-100 text-[11px] font-semibold text-[#0a2a66] cursor-pointer"
            >
              Fit
            </button>
          </div>

          <div
            className="origin-top transition-transform duration-150 print:!transform-none"
            style={{ transform: `scale(${zoom})` }}
          >
            {renderTemplate()}
          </div>
        </section>
      </main>
    </div>
  );
}
