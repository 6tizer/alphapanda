import type { FeedItem, KOL, Category, LanguageFilter } from '../types'

// Mock KOL 数据 - 中英文混合
export const mockKOLs: KOL[] = [
  // 英文 KOL (60%)
  {
    id: 'kol_elon',
    username: '@ElonMusk',
    name: 'Elon Musk',
    avatar: 'https://pbs.twimg.com/profile_images/1683325380441128960/yRsRRjGO_400x400.jpg',
    language: 'en',
    content: 'Bitcoin is a far better way to transfer value than pieces of paper. The future of finance is decentralized and open source. 🚀',
    tags: ['Bitcoin', 'Crypto', 'Future'],
    timestamp: '2h ago',
    metrics: { replies: 12500, retweets: 45000, likes: 230000, views: 5200000 }
  },
  {
    id: 'kol_vitalik',
    username: '@VitalikButerin',
    name: 'Vitalik Buterin',
    avatar: 'https://pbs.twimg.com/profile_images/1531495657096372225/BM4q4S2D_400x400.jpg',
    language: 'en',
    content: 'Ethereum L2s have achieved remarkable scalability improvements. The rollup-centric roadmap is delivering real results with 100x cost reductions.',
    tags: ['Ethereum', 'L2', 'Rollup'],
    timestamp: '3h ago',
    metrics: { replies: 3200, retweets: 8900, likes: 67000, views: 1200000 }
  },
  {
    id: 'kol_phyrex',
    username: '@Phyrex_Ni',
    name: 'Phyrex Ni',
    avatar: 'https://pbs.twimg.com/profile_images/1639560902170963969/LgWGH2eM_400x400.jpg',
    language: 'en',
    content: 'Fed rate cuts likely coming in Q2 2025. This is bullish for risk assets including crypto. Institutional adoption continues to accelerate with spot ETF inflows hitting record highs. 📈',
    tags: ['Macro', 'Fed', 'ETF'],
    timestamp: '1h ago',
    metrics: { replies: 890, retweets: 2300, likes: 15000, views: 450000 }
  },
  {
    id: 'kol_btc_magazine',
    username: '@BitcoinMagazine',
    name: 'Bitcoin Magazine',
    avatar: 'https://pbs.twimg.com/profile_images/1444022922377576453/AzvXYXGr_400x400.jpg',
    language: 'en',
    content: 'BREAKING: Spot Bitcoin ETFs hit $3.2B in weekly inflows — a new all-time record. BlackRock\'s IBIT alone absorbed $1.8B. Institutional FOMO is real. 🎯',
    tags: ['Bitcoin', 'ETF', 'Institution'],
    timestamp: '4h ago',
    metrics: { replies: 2100, retweets: 6700, likes: 42000, views: 1800000 }
  },
  {
    id: 'kol_ai16z',
    username: '@ai16z',
    name: 'ai16z',
    avatar: 'https://pbs.twimg.com/profile_images/1848753085133811712/FLq2gqNa_400x400.jpg',
    language: 'en',
    content: 'ElizaOS has spawned 1,000+ autonomous AI agents on Solana. Trading bots, content creators, DAO coordinators — all running 24/7 onchain. The Cambrian explosion is here.',
    tags: ['AI', 'Solana', 'Agent'],
    timestamp: '5h ago',
    metrics: { replies: 1500, retweets: 3400, likes: 28000, views: 890000 }
  },
  {
    id: 'kol_uniswap',
    username: '@UniswapLabs',
    name: 'Uniswap Labs',
    avatar: 'https://pbs.twimg.com/profile_images/1621206688665206787/CQmKBzRe_400x400.jpg',
    language: 'en',
    content: 'Uniswap v4 Hooks are revolutionizing DeFi composability. 40+ custom deployments in week one — from dynamic fees to MEV protection. The protocol is becoming a platform. 🔧',
    tags: ['DeFi', 'Uniswap', 'Hooks'],
    timestamp: '6h ago',
    metrics: { replies: 780, retweets: 2100, likes: 12000, views: 560000 }
  },
  {
    id: 'kol_aave',
    username: '@AaveAave',
    name: 'Aave',
    avatar: 'https://pbs.twimg.com/profile_images/1809074800658210816/x5VdJOe5_400x400.jpg',
    language: 'en',
    content: 'Aave V4 is here with unified liquidity layer and risk-adjusted borrowing. $15B in liquidity ready to work smarter. The DeFi lending meta is shifting. 💰',
    tags: ['DeFi', 'Lending', 'Aave'],
    timestamp: '8h ago',
    metrics: { replies: 920, retweets: 2800, likes: 19000, views: 720000 }
  },
  {
    id: 'kol_sandeep',
    username: '@sandeepnailwal',
    name: 'Sandeep Nailwal',
    avatar: 'https://pbs.twimg.com/profile_images/1681950791976669184/VuRWOwxV_400x400.jpg',
    language: 'en',
    content: 'Polygon zkEVM mainnet beta is live with true EVM-equivalence. The future of Ethereum scaling is hybrid — optimistic + ZK working together. L2 wars are heating up! 🔥',
    tags: ['Polygon', 'zkEVM', 'L2'],
    timestamp: '10h ago',
    metrics: { replies: 650, retweets: 1800, likes: 9800, views: 420000 }
  },
  // 中文 KOL (40%)
  {
    id: 'kol_shenyu',
    username: '@神鱼',
    name: '神鱼',
    avatar: 'https://pbs.twimg.com/profile_images/1639989330931539970/uD5h64AD_400x400.jpg',
    language: 'zh',
    content: '以太坊L2 TVL突破500亿美元，这标志着Rollup时代真正到来。Base和Arbitrum领跑，链上活动进入新阶段。建议关注L2原生代币和应用层机会。#以太坊 #L2',
    tags: ['以太坊', 'L2', 'Rollup'],
    timestamp: '2h ago',
    metrics: { replies: 890, retweets: 1200, likes: 8900, views: 380000 }
  },
  {
    id: 'kol_bao2ye',
    username: '@宝二爷',
    name: '宝二爷',
    avatar: 'https://pbs.twimg.com/profile_images/1655842986399358977/xJhLIwxS_400x400.jpg',
    language: 'zh',
    content: '比特币ETF资金流入创历史新高，一周32亿美元！机构投资者正在FOMO进场。牛市的脚步越来越近，拿好你的筹码，不要过早下车。🚀 #比特币 #ETF',
    tags: ['比特币', 'ETF', '牛市'],
    timestamp: '3h ago',
    metrics: { replies: 2100, retweets: 5600, likes: 45000, views: 2100000 }
  },
  {
    id: 'kol_wushuo',
    username: '@吴说区块链',
    name: '吴说区块链',
    avatar: 'https://pbs.twimg.com/profile_images/1483856038317809668/nZrZqPW__400x400.jpg',
    language: 'zh',
    content: '【美联储会议纪要：2025年可能还有两次降息】风险资产全线上涨，加密货币表现优于传统市场3倍。宏观环境正在改善，关注Q2政策拐点。📊 #宏观 #美联储',
    tags: ['宏观', '美联储', '降息'],
    timestamp: '4h ago',
    metrics: { replies: 1200, retweets: 3400, likes: 23000, views: 890000 }
  },
  {
    id: 'kol_blockbeats',
    username: '@律动BlockBeats',
    name: '律动BlockBeats',
    avatar: 'https://pbs.twimg.com/profile_images/1632226438710153217/a5bNHF84_400x400.jpg',
    language: 'zh',
    content: 'Blur V3正式上线，推出跨集合借贷和动态AMM曲线。顶级NFT地板价在公告后一小时内跳涨15%。NFT流动性正在经历重大升级。📈 #NFT #Blur',
    tags: ['NFT', 'Blur', '流动性'],
    timestamp: '5h ago',
    metrics: { replies: 560, retweets: 1500, likes: 8900, views: 340000 }
  },
  {
    id: 'kol_odaily',
    username: '@Odaily星球日报',
    name: 'Odaily星球日报',
    language: 'zh',
    avatar: 'https://pbs.twimg.com/profile_images/1562674807031660544/M6s4h-WH_400x400.jpg',
    content: 'AI Agent正在接管DeFi，目前管理资产超过2亿美元。自主交易策略展现出持续的alpha生成能力，这可能是DeFi的下一个重大叙事。🤖 #AI #DeFi',
    tags: ['AI', 'DeFi', 'Agent'],
    timestamp: '6h ago',
    metrics: { replies: 430, retweets: 1200, likes: 6700, views: 280000 }
  },
  {
    id: 'kol_pepe_holders',
    username: '@加密阁',
    name: '加密阁',
    language: 'zh',
    avatar: 'https://pbs.twimg.com/profile_images/1644574891386761216/3KcQqLqX_400x400.jpg',
    content: 'PEPE持有者坚定持有，链上数据显示68%的供应量90天未动。Meme币情绪指数达到2024年峰值，Degens正在悄然加仓。Meme季信号闪现绿灯。🐸 #PEPE #Meme',
    tags: ['PEPE', 'Meme', '链上数据'],
    timestamp: '7h ago',
    metrics: { replies: 780, retweets: 2100, likes: 12000, views: 450000 }
  }
]

// 将 KOL 数据转换为 FeedItem 格式
function kolToFeedItem(kol: KOL, category: Category): FeedItem {
  return {
    id: `f_${kol.id}`,
    title: kol.content.slice(0, 60) + (kol.content.length > 60 ? '...' : ''),
    summary: kol.content,
    source: kol.username,
    heatScore: Math.min(5, Math.max(1, Math.floor(kol.metrics.likes / 5000) + 1)),
    category,
    publishedAt: kol.timestamp,
    language: kol.language,
    kol: kol
  }
}

export const mockFeedItems: FeedItem[] = [
  // DeFi 赛道
  kolToFeedItem(mockKOLs.find(k => k.id === 'kol_uniswap')!, 'DeFi'),
  kolToFeedItem(mockKOLs.find(k => k.id === 'kol_aave')!, 'DeFi'),
  
  // AI 赛道
  kolToFeedItem(mockKOLs.find(k => k.id === 'kol_ai16z')!, 'AI'),
  kolToFeedItem(mockKOLs.find(k => k.id === 'kol_odaily')!, 'AI'),
  
  // NFT 赛道
  kolToFeedItem(mockKOLs.find(k => k.id === 'kol_blockbeats')!, 'NFT'),
  
  // Macro 赛道
  kolToFeedItem(mockKOLs.find(k => k.id === 'kol_btc_magazine')!, 'Macro'),
  kolToFeedItem(mockKOLs.find(k => k.id === 'kol_wushuo')!, 'Macro'),
  kolToFeedItem(mockKOLs.find(k => k.id === 'kol_phyrex')!, 'Macro'),
  
  // Meme 赛道
  kolToFeedItem(mockKOLs.find(k => k.id === 'kol_pepe_holders')!, 'Meme'),
  
  // 额外的混合内容 - 使用原始格式但添加 language 字段
  {
    id: 'f_legacy_1',
    title: '以太坊L2 TVL突破500亿美元，Rollup时代全面开启',
    summary: '综合L2 TVL本周突破500亿美元，Base和Arbitrum领跑。分析师称这标志着以太坊价值累积方式发生结构性转变。中文社区密切关注L2原生代币机会。',
    source: '@神鱼',
    heatScore: 5,
    category: 'DeFi',
    publishedAt: '2h ago',
    language: 'zh'
  },
  {
    id: 'f_legacy_2',
    title: 'AI Agents Take Over DeFi: $200M Managed Autonomously',
    summary: 'AI-driven yield strategies now manage over $200M in DeFi protocols. The trend is accelerating as onchain AI agents demonstrate consistent alpha generation.',
    source: '@AIxCrypto',
    heatScore: 5,
    category: 'AI',
    publishedAt: '3h ago',
    language: 'en'
  },
  {
    id: 'f_legacy_3',
    title: '比特币ETF周流入创纪录：5天32亿美元',
    summary: '现货BTC ETF创下自推出以来最佳一周，仅贝莱德IBIT就吸收了18亿美元。宏观环境和降息预期推动机构FOMO情绪。中文KOL普遍认为牛市临近。',
    source: '@宝二爷',
    heatScore: 5,
    category: 'Macro',
    publishedAt: '4h ago',
    language: 'zh'
  },
  {
    id: 'f_legacy_4',
    title: 'Blur V3 Launches — NFT Liquidity Gets a Serious Upgrade',
    summary: 'Blur\'s latest protocol update introduces cross-collection lending and dynamic AMM curves. Floor prices on top collections jumped 15% within hours of the announcement.',
    source: '@BlurNFT',
    heatScore: 4,
    category: 'NFT',
    publishedAt: '5h ago',
    language: 'en'
  },
  {
    id: 'f_legacy_5',
    title: 'PEPE Holder硬HODL — Meme季指标闪现绿灯',
    summary: '链上数据显示68%的PEPE供应量90天以上未动。Meme币情绪指数达2024年峰值，Degens悄然加仓。中文社区热议下一个爆发式Meme。',
    source: '@加密阁',
    heatScore: 4,
    category: 'Meme',
    publishedAt: '6h ago',
    language: 'zh'
  },
  {
    id: 'f_legacy_6',
    title: 'Polygon zkEVM主网Beta上线，L2大战白热化',
    summary: 'Polygon zkEVM主网Beta正式上线，实现真正的EVM等效性。以太坊扩容的未来是混合式——Optimistic与ZK技术并肩作战。中文开发者社区高度关注。',
    source: '@神鱼',
    heatScore: 4,
    category: 'DeFi',
    publishedAt: '10h ago',
    language: 'zh'
  },
  {
    id: 'f_legacy_7',
    title: 'ElizaOS Framework Spawns 1,000+ AI Agents on Solana',
    summary: 'The open-source AI agent framework has enabled a Cambrian explosion of autonomous agents. Trading bots, content creators, and DAO coordinators — all running 24/7 onchain.',
    source: '@ai16z',
    heatScore: 4,
    category: 'AI',
    publishedAt: '10h ago',
    language: 'en'
  },
  {
    id: 'f_legacy_8',
    title: 'Vitalik：以太坊L2扩展路线图正在交付实际成果',
    summary: '以太坊L2在可扩展性方面取得显著改进。以Rollup为中心的路线图正在实现真正的效果，成本降低100倍。中文社区期待坎昆升级后的进一步改善。',
    source: '@VitalikButerin',
    heatScore: 3,
    category: 'DeFi',
    publishedAt: '3h ago',
    language: 'zh'
  },
]

// 辅助函数：根据语言筛选 FeedItems
export function filterFeedItemsByLanguage(items: FeedItem[], language: LanguageFilter): FeedItem[] {
  if (language === 'all') return items
  return items.filter(item => item.language === language)
}