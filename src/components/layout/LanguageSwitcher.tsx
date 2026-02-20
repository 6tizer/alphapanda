import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';
import { cn } from '../../lib/utils';

const languages = [
  { code: 'zh', label: '中', labelEn: 'ZH' },
  { code: 'en', label: 'En', labelEn: 'EN' },
] as const;

export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const currentLang = i18n.language === 'zh' ? 'zh' : 'en';

  const toggleLanguage = () => {
    const newLang = currentLang === 'zh' ? 'en' : 'zh';
    i18n.changeLanguage(newLang);
  };

  const currentLangData = languages.find(l => l.code === currentLang);

  return (
    <button
      onClick={toggleLanguage}
      className={cn(
        'flex items-center gap-1.5 px-2 py-1.5 rounded-btn text-xs font-medium transition-colors',
        'hover:bg-[var(--border)]'
      )}
      style={{ color: 'var(--text-secondary)' }}
      title={currentLang === 'zh' ? 'Switch to English' : '切换到中文'}
    >
      <Globe size={14} />
      <span>{currentLang === 'zh' ? currentLangData?.label : currentLangData?.labelEn}</span>
    </button>
  );
}
