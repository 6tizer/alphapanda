import { useState } from 'react'
import { Sun, Moon, Monitor, Eye, EyeOff } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../hooks/useTheme'
import type { Theme } from '../types'

function ApiKeyInput({ label, placeholder }: { label: string; placeholder: string }) {
  const [value, setValue] = useState('')
  const [visible, setVisible] = useState(false)

  return (
    <div>
      <label className="text-xs font-semibold mb-1.5 block" style={{ color: 'var(--text-secondary)' }}>
        {label}
      </label>
      <div className="flex gap-2">
        <input
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className="flex-1 text-sm px-3 py-2 rounded-input border focus:outline-none focus:border-[var(--accent-primary)] transition-colors bg-transparent"
          style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}
        />
        <button
          onClick={() => setVisible(!visible)}
          className="px-3 py-2 rounded-input border transition-colors hover:bg-[var(--border)]"
          style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
        >
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
    </div>
  )
}

const mockHistory = [
  { id: 1, type: 'Tweet', topic: 'Ethereum L2 TVL hits $50B', time: '2h ago' },
  { id: 2, type: 'Thread', topic: 'AI Agents in DeFi analysis', time: '5h ago' },
  { id: 3, type: 'Opinion', topic: 'Bitcoin ETF macro analysis', time: '1d ago' },
]

export function ProfilePage() {
  const { t } = useTranslation('profile')
  const { t: tNav } = useTranslation('navigation')
  const { theme, setTheme } = useTheme()

  const themeOptions = [
    { value: 'system' as Theme, icon: Monitor, label: tNav('theme.system') },
    { value: 'dark' as Theme, icon: Moon, label: tNav('theme.dark') },
    { value: 'light' as Theme, icon: Sun, label: tNav('theme.light') },
  ]

  return (
    <div className="max-w-2xl mx-auto px-4 py-4 space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold mb-0.5" style={{ color: 'var(--text-primary)' }}>
          {t('title')}
        </h1>
        <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
          {t('subtitle')}
        </p>
      </div>

      {/* Plan badge */}
      <div
        className="flex items-center justify-between p-4 rounded-card border"
        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
      >
        <div>
          <div className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{t('plan.title')}</div>
          <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>{t('plan.freeDescription')}</div>
        </div>
        <span
          className="px-3 py-1 text-xs font-bold rounded-full"
          style={{ backgroundColor: 'var(--accent-secondary)', color: '#fff' }}
        >
          {t('plan.badge')}
        </span>
      </div>

      {/* Theme */}
      <div
        className="p-4 rounded-card border"
        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
      >
        <div className="font-semibold text-sm mb-3" style={{ color: 'var(--text-primary)' }}>
          {t('theme.title')}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {themeOptions.map((opt) => {
            const Icon = opt.icon
            return (
              <button
                key={opt.value}
                onClick={() => setTheme(opt.value)}
                className="flex flex-col items-center gap-1.5 p-3 rounded-input border-2 transition-all text-xs font-semibold"
                style={{
                  borderColor: theme === opt.value ? 'var(--accent-primary)' : 'var(--border)',
                  backgroundColor: theme === opt.value ? 'rgba(0,255,163,0.08)' : 'transparent',
                  color: theme === opt.value ? 'var(--accent-primary)' : 'var(--text-secondary)',
                }}
              >
                <Icon size={18} />
                {opt.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* API Keys */}
      <div
        className="p-4 rounded-card border space-y-3"
        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
      >
        <div className="font-semibold text-sm mb-1" style={{ color: 'var(--text-primary)' }}>
          {t('apiKeys.title')}
        </div>
        <ApiKeyInput label={t('apiKeys.openai')} placeholder={t('apiKeys.openaiPlaceholder')} />
        <ApiKeyInput label={t('apiKeys.twitter')} placeholder={t('apiKeys.twitterPlaceholder')} />
        <button
          className="w-full py-2.5 rounded-btn text-sm font-bold mt-1 text-black"
          style={{ backgroundColor: 'var(--accent-primary)' }}
        >
          {t('apiKeys.save')}
        </button>
      </div>

      {/* Generation history */}
      <div
        className="p-4 rounded-card border"
        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
      >
        <div className="font-semibold text-sm mb-3" style={{ color: 'var(--text-primary)' }}>
          {t('history.title')}
        </div>
        <div className="space-y-2">
          {mockHistory.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 p-2.5 rounded-input"
              style={{ backgroundColor: 'var(--bg-primary)' }}
            >
              <span
                className="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0"
                style={{ backgroundColor: 'var(--accent-secondary)', color: '#fff' }}
              >
                {t(`history.types.${item.type}`, { defaultValue: item.type })}
              </span>
              <span className="text-xs flex-1 truncate" style={{ color: 'var(--text-primary)' }}>
                {item.topic}
              </span>
              <span className="text-xs shrink-0" style={{ color: 'var(--text-secondary)' }}>
                {item.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
