import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Copy, RefreshCw, Share2, Image, Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useCreateStore } from '../../store/useCreateStore'
import { usePersonaStore } from '../../store/usePersonaStore'
import { PandaLoader } from './PandaLoader'
import { LanguageSelector } from './LanguageSelector'
import { mockGeneratedContent } from '../../data/mockPersonas'
import type { OutputType } from '../../types'
import { cn } from '../../lib/utils'

const outputTypes: { id: OutputType; label: string; emoji: string }[] = [
  { id: 'tweet', label: 'create:step3.outputTypes.tweet', emoji: '🐦' },
  { id: 'thread', label: 'create:step3.outputTypes.thread', emoji: '🧵' },
  { id: 'opinion', label: 'create:step3.outputTypes.opinion', emoji: '💭' },
  { id: 'article', label: 'create:step3.outputTypes.article', emoji: '📝' },
]

export function Step3Generate() {
  const { t } = useTranslation('create')
  const { t: tCommon } = useTranslation('common')
  const {
    outputType,
    setOutputType,
    generatedContent,
    setGeneratedContent,
    isGenerating,
    setGenerating,
    setStep,
    generateLanguage,
    setGenerateLanguage,
  } = useCreateStore()
  const { personas, selectedIds } = usePersonaStore()
  const [copied, setCopied] = useState(false)
  const [editableContent, setEditableContent] = useState(generatedContent)

  const selectedPersonas = personas.filter((p) => selectedIds.includes(p.id))

  // 计算默认语言：根据选中的 Persona 或系统默认
  const defaultLanguage = useMemo(() => {
    // 如果有选中的 Persona，使用第一个的默认语言
    if (selectedPersonas.length > 0 && selectedPersonas[0].defaultLanguage) {
      return selectedPersonas[0].defaultLanguage
    }
    // 否则返回系统默认（根据 i18n 当前语言）
    return 'zh' as const
  }, [selectedPersonas])

  const generate = () => {
    setGenerating(true)
    setEditableContent('')
    
    // 确定实际使用的语言
    const actualLanguage = generateLanguage === 'auto' ? defaultLanguage : generateLanguage
    
    // TODO: 将 actualLanguage 传递给后端 API
    // 目前使用 mock 数据，后续接入 API 时需要传递语言参数
    console.log('[Generate] Language:', actualLanguage)
    
    setTimeout(() => {
      const contentType = mockGeneratedContent[outputType] || mockGeneratedContent.tweet
      const content = contentType[actualLanguage as 'zh' | 'en'] || contentType.en
      setGeneratedContent(content)
      setEditableContent(content)
      setGenerating(false)
    }, 2200)
  }

  const handleCopy = async () => {
    const text = editableContent || generatedContent
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const hasGenerated = !!generatedContent

  return (
    <div>
      <h2 className="text-base font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
        {t('step3.title')}
      </h2>
      <p className="text-xs mb-4" style={{ color: 'var(--text-secondary)' }}>
        {t('step3.description')}
      </p>

      {/* Selected personas (if any) */}
      {selectedPersonas.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {selectedPersonas.map((p) => (
            <span
              key={p.id}
              className="text-xs px-2 py-0.5 rounded-full font-medium"
              style={{ backgroundColor: `${p.accentColor}20`, color: p.accentColor }}
            >
              {p.avatarInitials} {p.name}
            </span>
          ))}
        </div>
      )}

      {/* Output type selector */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        {outputTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => setOutputType(type.id)}
            className={cn(
              'flex flex-col items-center gap-1 p-2 rounded-input border-2 transition-all text-xs font-semibold',
              outputType === type.id ? 'border-[var(--accent-primary)]' : 'border-[var(--border)]'
            )}
            style={{
              backgroundColor: outputType === type.id ? 'rgba(0,255,163,0.08)' : 'var(--bg-card)',
              color: outputType === type.id ? 'var(--accent-primary)' : 'var(--text-secondary)',
            }}
          >
            <span className="text-lg">{type.emoji}</span>
            {t(type.label)}
          </button>
        ))}
      </div>

      {/* Generate button with language selector */}
      <div className="flex gap-2 mb-4">
        <LanguageSelector
          value={generateLanguage}
          onChange={setGenerateLanguage}
          defaultLanguage={defaultLanguage}
          className="flex-shrink-0"
        />
        <button
          onClick={generate}
          disabled={isGenerating}
          className="flex-1 py-3 rounded-btn font-bold text-sm flex items-center justify-center gap-2 transition-opacity disabled:opacity-60 text-black"
          style={{ backgroundColor: 'var(--accent-primary)' }}
        >
          {isGenerating ? (
            <>
              <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                🐼
              </motion.span>
              {t('step3.generating')}
            </>
          ) : (
            <>🐼 {tCommon('generate')}</>
          )}
        </button>
      </div>

      {/* Loading */}
      <AnimatePresence>
        {isGenerating && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <PandaLoader />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Result */}
      <AnimatePresence>
        {hasGenerated && !isGenerating && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Editable output */}
            <div
              className="rounded-card border-2 p-4 mb-3"
              style={{ borderColor: 'var(--accent-primary)', backgroundColor: 'var(--bg-card)' }}
            >
              <div
                className="text-xs font-semibold mb-2 flex items-center gap-1.5"
                style={{ color: 'var(--accent-primary)' }}
              >
                ✨ {t('step3.generated')}
              </div>
              <textarea
                value={editableContent}
                onChange={(e) => setEditableContent(e.target.value)}
                placeholder={t('step3.editPlaceholder')}
                className="w-full text-sm leading-relaxed bg-transparent focus:outline-none resize-none"
                style={{ color: 'var(--text-primary)', minHeight: '120px' }}
              />
            </div>

            {/* Action bar */}
            <div className="flex gap-2">
              <button
                onClick={handleCopy}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-btn text-xs font-semibold border transition-colors hover:bg-[var(--border)]"
                style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}
              >
                {copied ? <Check size={14} color="var(--accent-primary)" /> : <Copy size={14} />}
                {copied ? t('step3.actions.copied') : t('step3.actions.copy')}
              </button>
              <button
                onClick={generate}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-btn text-xs font-semibold border transition-colors hover:bg-[var(--border)]"
                style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}
              >
                <RefreshCw size={14} />
                {t('step3.actions.regen')}
              </button>
              <button
                disabled
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-btn text-xs font-semibold border opacity-40 cursor-not-allowed"
                style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
                title={tCommon('comingSoon')}
              >
                <Image size={14} />
                {t('step3.actions.image')}
              </button>
              <button
                disabled
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-btn text-xs font-semibold border opacity-40 cursor-not-allowed"
                style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
                title={tCommon('comingSoon')}
              >
                <Share2 size={14} />
                {t('step3.actions.post')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back button */}
      <button
        onClick={() => setStep(2)}
        className="mt-4 flex items-center gap-1.5 text-xs transition-colors hover:text-[var(--text-primary)]"
        style={{ color: 'var(--text-secondary)' }}
      >
        <ArrowLeft size={14} />
        {t('step3.backToPersona')}
      </button>
    </div>
  )
}
