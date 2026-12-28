import { useRef } from 'react';
import { Download, Upload, Check, Pipette } from 'lucide-react';
import type {
  AppLang,
  DensityMode,
  DesignSettings,
  FontFamily,
  FontSizeScale,
  PhotoShape,
  TemplateId,
} from '../../types/cv';

interface DesignPanelProps {
  design: DesignSettings;
  setDesign: React.Dispatch<React.SetStateAction<DesignSettings>>;
  lang: AppLang;
  onExportJSON: () => void;
  onImportJSON: (file: File) => Promise<boolean>;
}

const TEMPLATES: { id: TemplateId; name: string; tag: string; descFr: string; descEn: string }[] = [
  {
    id: 'minimal',
    name: 'Minimal',
    tag: 'Modern',
    descFr: '2 colonnes aérées',
    descEn: 'Airy 2-column',
  },
  {
    id: 'executive',
    name: 'Executive',
    tag: 'ATS',
    descFr: '1 colonne classique',
    descEn: 'Single-column ATS',
  },
  {
    id: 'corporate',
    name: 'Corporate',
    tag: 'Pro',
    descFr: 'En-tête & sidebar douce',
    descEn: 'Header & soft sidebar',
  },
  {
    id: 'harvard',
    name: 'Harvard',
    tag: 'Serif',
    descFr: 'Académique & finance',
    descEn: 'Academic & finance',
  },
  {
    id: 'timeline',
    name: 'Timeline',
    tag: 'Tech',
    descFr: 'Parcours vertical',
    descEn: 'Vertical timeline',
  },
  {
    id: 'swiss',
    name: 'Swiss',
    tag: 'EU',
    descFr: 'Grille européenne',
    descEn: 'Swiss grid layout',
  },
];

const COLORS = [
  { hex: '#0a2a66', name: 'Ss Mada Navy' },
  { hex: '#1b365d', name: 'Executive Navy' },
  { hex: '#111111', name: 'Monochrome' },
  { hex: '#334155', name: 'Modern Slate' },
  { hex: '#0f5c6e', name: 'Deep Teal' },
  { hex: '#1e4d3b', name: 'Forest Green' },
  { hex: '#6d1a36', name: 'Burgundy' },
  { hex: '#3730a3', name: 'Royal Indigo' },
  { hex: '#9a3412', name: 'Burnt Sienna' },
  { hex: '#78350f', name: 'Warm Bronze' },
];

const FONTS: { id: FontFamily; label: string; sample: string }[] = [
  { id: 'inter', label: 'Inter', sample: 'Sans • Clean' },
  { id: 'jakarta', label: 'Plus Jakarta Sans', sample: 'Sans • Modern' },
  { id: 'lora', label: 'Lora', sample: 'Serif • Classic' },
];

const SIZES: { id: FontSizeScale; label: string }[] = [
  { id: 'sm', label: 'S' },
  { id: 'md', label: 'M' },
  { id: 'lg', label: 'L' },
];

const DENSITIES: { id: DensityMode; labelFr: string; labelEn: string }[] = [
  { id: 'compact', labelFr: 'Compact', labelEn: 'Compact' },
  { id: 'normal', labelFr: 'Standard', labelEn: 'Standard' },
  { id: 'relaxed', labelFr: 'Aéré', labelEn: 'Airy' },
];

const PHOTO_SHAPES: { id: PhotoShape; labelFr: string; labelEn: string }[] = [
  { id: 'circle', labelFr: 'Rond', labelEn: 'Circle' },
  { id: 'rounded', labelFr: 'Arrondi', labelEn: 'Rounded' },
  { id: 'square', labelFr: 'Carré', labelEn: 'Square' },
];

export function DesignPanel({
  design,
  setDesign,
  lang,
  onExportJSON,
  onImportJSON,
}: DesignPanelProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ok = await onImportJSON(file);
    if (!ok) {
      alert(lang === 'fr' ? 'Fichier JSON invalide.' : 'Invalid JSON file.');
    }
    e.target.value = '';
  };

  return (
    <div className="space-y-4 pb-10">
      {/* Templates — M3 Cards */}
      <div className="rounded-3xl bg-white border border-slate-200/70 shadow-sm p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            {lang === 'fr' ? 'Modèles A4 (6)' : 'A4 Templates (6)'}
          </h3>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {TEMPLATES.map((tpl) => {
            const active = design.template === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setDesign((d) => ({ ...d, template: tpl.id }))}
                className={`relative flex flex-col p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'border-[#0a2a66] bg-[#eef3fb] ring-1 ring-[#0a2a66]'
                    : 'border-slate-200 bg-slate-50/60 hover:bg-slate-50 hover:border-slate-300'
                }`}
              >
                {active && (
                  <span className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-[#0a2a66] text-white flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </span>
                )}
                <span className="inline-block self-start text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white text-slate-600 border border-slate-200 mb-2">
                  {tpl.tag}
                </span>
                <div className="text-sm font-bold text-slate-900 leading-tight">{tpl.name}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  {lang === 'fr' ? tpl.descFr : tpl.descEn}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Palettes + Custom Color Picker */}
      <div className="rounded-3xl bg-white border border-slate-200/70 shadow-sm p-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
          {lang === 'fr' ? 'Palette de couleurs' : 'Color Palette'}
        </h3>
        <div className="flex flex-wrap gap-2.5 items-center">
          {COLORS.map((c) => {
            const active = design.accentColor.toLowerCase() === c.hex.toLowerCase();
            return (
              <button
                key={c.hex}
                type="button"
                title={c.name}
                onClick={() => setDesign((d) => ({ ...d, accentColor: c.hex }))}
                className={`w-8 h-8 rounded-full cursor-pointer transition-transform ${
                  active ? 'scale-110 ring-2 ring-offset-2 ring-[#f47b20]' : 'hover:scale-105'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            );
          })}
          <label
            title={lang === 'fr' ? 'Couleur personnalisée' : 'Custom color'}
            className="w-8 h-8 rounded-full border border-dashed border-slate-400 flex items-center justify-center cursor-pointer hover:bg-slate-100 text-slate-600"
          >
            <Pipette className="w-3.5 h-3.5" />
            <input
              type="color"
              value={design.accentColor}
              onChange={(e) => setDesign((d) => ({ ...d, accentColor: e.target.value }))}
              className="sr-only"
            />
          </label>
        </div>
      </div>

      {/* Typography, Density & Photo Shape */}
      <div className="rounded-3xl bg-white border border-slate-200/70 shadow-sm p-4 space-y-4">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            {lang === 'fr' ? 'Police' : 'Font Family'}
          </h3>
          <div className="grid grid-cols-1 gap-1.5">
            {FONTS.map((f) => {
              const active = design.font === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setDesign((d) => ({ ...d, font: f.id }))}
                  className={`flex items-center justify-between px-3.5 py-2 rounded-full border text-sm cursor-pointer transition-colors ${
                    active
                      ? 'border-[#0a2a66] bg-[#eef3fb] text-[#0a2a66] font-semibold'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{f.label}</span>
                  <span className="text-[11px] text-slate-400 font-normal">{f.sample}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            {lang === 'fr' ? 'Taille du texte' : 'Text Size'}
          </h3>
          <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-full">
            {SIZES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setDesign((d) => ({ ...d, fontSize: s.id }))}
                className={`py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                  design.fontSize === s.id
                    ? 'bg-[#0a2a66] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            {lang === 'fr' ? 'Espacement' : 'Spacing'}
          </h3>
          <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-full">
            {DENSITIES.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDesign((prev) => ({ ...prev, density: d.id }))}
                className={`py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                  design.density === d.id
                    ? 'bg-[#0a2a66] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lang === 'fr' ? d.labelFr : d.labelEn}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            {lang === 'fr' ? 'Forme de la photo' : 'Photo Shape'}
          </h3>
          <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-full">
            {PHOTO_SHAPES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setDesign((prev) => ({ ...prev, photoShape: p.id }))}
                className={`py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                  design.photoShape === p.id
                    ? 'bg-[#0a2a66] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lang === 'fr' ? p.labelFr : p.labelEn}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* JSON Backup / Restore */}
      <div className="rounded-3xl bg-white border border-slate-200/70 shadow-sm p-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
          {lang === 'fr' ? 'Sauvegarde locale' : 'Local Backup'}
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onExportJSON}
            className="flex items-center justify-center gap-1.5 py-2 rounded-full border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex items-center justify-center gap-1.5 py-2 rounded-full border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Import JSON</span>
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>
      </div>
    </div>
  );
}
