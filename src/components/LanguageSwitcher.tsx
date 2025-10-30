import { useLanguage } from '../context/LanguageContext';

const LanguageSwitcher = () => {
  const { language, toggleLanguage } = useLanguage();
  
  return (
    <button
      onClick={toggleLanguage}
      className="px-3 py-1.5 rounded-md text-sm font-medium text-foreground hover:bg-primary/10 transition-colors border border-border"
      aria-label={language === 'en' ? 'Switch to Arabic' : 'التبديل إلى الإنجليزية'}
    >
      {language === 'en' ? 'عربي' : 'EN'}
    </button>
  );
};

export default LanguageSwitcher;
