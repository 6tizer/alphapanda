export type Category = 'All' | 'DeFi' | 'AI' | 'NFT' | 'Macro' | 'Meme'
export type Theme = 'light' | 'dark' | 'system'
export type Tab = 'feed' | 'create' | 'persona' | 'profile'
export type OutputType = 'tweet' | 'thread' | 'article' | 'opinion'
export type GenerateLanguage = 'zh' | 'en' | 'auto'

export interface FeedItem {
  id: string
  title: string
  summary: string
  source: string
  heatScore: number // 1-5
  category: Category
  publishedAt: string
  url?: string
}

export interface Persona {
  id: string
  name: string
  title: string
  description: string
  sampleOutput: string
  tags: string[]
  isCustom?: boolean
  avatarInitials: string
  accentColor: string
  defaultLanguage?: 'zh' | 'en'
}
