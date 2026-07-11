import { createContext, useContext, useState, useEffect } from 'react';
import en from '../locales/en';
import hi from '../locales/hi';
import od from '../locales/od';

const LanguageContext = createContext();

const translations = {
  en,
  hi,
  od
};

export function LanguageProvider({ children }) {
  const [locale, setLocale] = useState(() => {
    const saved = localStorage.getItem('nutrinova_language');
    return saved && translations[saved] ? saved : 'en';
  });

  useEffect(() => {
    localStorage.setItem('nutrinova_language', locale);
  }, [locale]);

  const t = (key, variables = {}) => {
    const translationSet = translations[locale] || translations.en;
    let value = translationSet[key] || translations.en[key] || key;
    
    Object.keys(variables).forEach((v) => {
      value = value.replace(new RegExp(`{${v}}`, 'g'), variables[v]);
    });
    
    return value;
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
