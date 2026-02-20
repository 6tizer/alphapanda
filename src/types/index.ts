export type Category = 'All' | 'DeFi' | 'AI' | 'NFT' | 'Macro' | 'Meme'
export type Theme = 'light' | 'dark' | 'system'
export type Tab = 'feed' | 'create' | 'persona' | 'profile'
export type OutputType = 'tweet' | 'thread' | 'article' | 'opinion'
export type GenerateLanguage = 'zh' | 'en' | 'auto'
export type LanguageFilter = 'all' | 'zh' | 'en'

export interface KOL {
  id: string
  username: string
  name: string
  avatar: string
  language: 'zh' | 'en'
  content: string
  tags: string[]
  timestamp: string
  metrics: {
    replies: number
    retweets: number
    likes: number
    views: number
  }
}

export interface FeedItem {
  id: string
  title: string
  summary: string
  source: string
  heatScore: number // 1-5
  category: Category
  publishedAt: string
  url?: string
  language: 'zh' | 'en'
  kol?: KOL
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
