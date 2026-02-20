import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Languages } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { GenerateLanguage } from '../../types';

interface LanguageOption {
  value: GenerateLanguage;
  label: string;
  labelNative: string;
}

const languageOptions: LanguageOption[] = [
  { value: 'auto', label: 'Auto', labelNative: '自动' },
  { value: 'zh', label: 'Chinese', labelNative: '中文' },
  { value: 'en', label: 'English', labelNative: 'English' },
];

interface LanguageSelectorProps {
  value: GenerateLanguage;
  onChange: (value: GenerateLanguage) => void;
  defaultLanguage?: 'zh' | 'en';
  className?: string;
}

export function LanguageSelector({ value, onChange, defaultLanguage, className }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // 点击外部关闭下拉框
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedOption = languageOptions.find(opt => opt.value === value);

  // 显示文本：如果是 auto，显示 "语言" + 当前默认语言提示
  const getDisplayText = () => {
    if (value === 'auto') {
      return defaultLanguage === 'en' ? 'English (Auto)' : '中文 (自动)';
    }
    return selectedOption?.labelNative || selectedOption?.label;
  };

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'flex items-center gap-1.5 px-3 py-2 rounded-btn text-xs font-medium transition-all',
          'border hover:border-[var(--accent-primary)]',
          isOpen && 'border-[var(--accent-primary)]'
        )}
        style={{ 
          backgroundColor: 'var(--bg-card)', 
          borderColor: isOpen ? 'var(--accent-primary)' : 'var(--border)',
          color: 'var(--text-secondary)' 
        }}
        title="选择生成内容的语言"
      >
        <Languages size={14} />
        <span className="truncate max-w-[80px]">{getDisplayText()}</span>
        <ChevronDown 
          size={14} 
          className={cn('transition-transform duration-200', isOpen && 'rotate-180')} 
        />
      </button>

      {isOpen && (
        <div 
          className="absolute top-full left-0 mt-1 rounded-card border py-1 min-w-[120px] z-50 shadow-lg"
          style={{ 
            backgroundColor: 'var(--bg-card)', 
            borderColor: 'var(--border)',
          }}
        >
          {languageOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
              className={cn(
                'w-full px-3 py-2 text-left text-xs transition-colors flex items-center justify-between',
                'hover:bg-[var(--border)]',
                value === option.value && 'text-[var(--accent-primary)] font-medium'
              )}
              style={{ color: value === option.value ? 'var(--accent-primary)' : 'var(--text-primary)' }}
            >
              <span>{option.labelNative}</span>
              {option.value === 'auto' && (
                <span className="text-[10px] opacity-50">
                  {defaultLanguage === 'en' ? 'EN' : '中'}
                </span>
              )}
            </button>
          ))}
          
          {/* Pro 功能预留区域 */}
          <div 
            className="border-t mt-1 pt-1 px-3 py-2 text-[10px] opacity-40 cursor-not-allowed"
            style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
          >
            + 输入其他语言 (Pro)
          </div>
        </div>
      )}
    </div>
  );
}
