import { useEffect, useState } from 'react';
import type { AppLang, CVData, DesignSettings } from '../types/cv';
import { EMPTY_CV, SAMPLE_CV } from '../data/sampleCV';

const STORAGE_KEY = 'ss_cv_builder_data_v3';
const DESIGN_KEY = 'ss_cv_builder_design_v3';
const LANG_KEY = 'ss_cv_builder_lang_v3';

const DEFAULT_DESIGN: DesignSettings = {
  template: 'minimal',
  accentColor: '#0a2a66',
  font: 'inter',
  fontSize: 'md',
  density: 'normal',
  photoShape: 'circle',
};

export function useCVStorage() {
  const [lang, setLang] = useState<AppLang>(() => {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'en' ? 'en' : 'fr';
  });

  const [design, setDesign] = useState<DesignSettings>(() => {
    try {
      const saved = localStorage.getItem(DESIGN_KEY);
      if (saved) {
        return { ...DEFAULT_DESIGN, ...(JSON.parse(saved) as Partial<DesignSettings>) };
      }
    } catch {
      // ignore invalid storage
    }
    return DEFAULT_DESIGN;
  });

  const [cv, setCv] = useState<CVData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved) as CVData;
    } catch {
      // ignore invalid storage
    }
    return SAMPLE_CV.fr;
  });

  const [lastSaved, setLastSaved] = useState<string>(() =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cv));
      setLastSaved(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    } catch {
      // ignore quota error
    }
  }, [cv]);

  useEffect(() => {
    localStorage.setItem(DESIGN_KEY, JSON.stringify(design));
  }, [design]);

  useEffect(() => {
    localStorage.setItem(LANG_KEY, lang);
  }, [lang]);

  const loadSample = (targetLang: AppLang = lang) => setCv(SAMPLE_CV[targetLang]);
  const resetCV = () => setCv(EMPTY_CV);

  const exportJSON = () => {
    const payload = JSON.stringify({ cv, design, lang }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeName = (cv.personal.fullName || 'cv').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    a.href = url;
    a.download = `${safeName}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJSON = (file: File): Promise<boolean> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (parsed && parsed.cv && parsed.cv.personal) {
            setCv(parsed.cv as CVData);
            if (parsed.design) {
              setDesign((prev) => ({ ...prev, ...parsed.design }));
            }
            if (parsed.lang === 'fr' || parsed.lang === 'en') {
              setLang(parsed.lang);
            }
            resolve(true);
            return;
          }
          resolve(false);
        } catch {
          resolve(false);
        }
      };
      reader.readAsText(file);
    });
  };

  return {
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
  };
}
