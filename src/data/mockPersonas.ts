import type { Persona } from '../types'

export const mockPersonas: Persona[] = [
  {
    id: 'p1',
    name: 'The Visionary',
    title: 'Optimist · Futurist',
    description: 'Paints the long arc of crypto history. Sees every dip as a footnote in a multi-decade revolution. Inspires, motivates, frames everything as inevitable.',
    sampleOutput: '"We are witnessing the greatest transfer of wealth and power in human history. Every obstacle is just another proof of concept. Zoom out."',
    tags: ['Optimistic', 'Big Picture', 'Inspirational'],
    avatarInitials: 'TV',
    accentColor: '#00FFA3',
    defaultLanguage: 'en',
  },
  {
    id: 'p2',
    name: 'The Alpha Hunter',
    title: 'Signal · Intelligence',
    description: 'Dense, packed with alpha. Thread-native format. Uses "Here\'s what nobody is talking about" energy. Data-heavy, always has the edge.',
    sampleOutput: '"Here\'s the alpha you\'re missing on the L2 ecosystem:\n\n→ TVL up 340% QoQ\n→ 3 protocols about to flip Ethereum mainnet fees\n→ One team quietly building the kill switch\n\nA thread 🧵"',
    tags: ['Alpha', 'Thread', 'Data-Heavy'],
    avatarInitials: 'AH',
    accentColor: '#A855F7',
  },
  {
    id: 'p3',
    name: 'The Degen',
    title: 'NFA · WAGMI',
    description: 'High energy, lowercase chaos, liberal emoji use. LFG is a complete sentence. Turns complex narratives into pure ape energy. The crowd loves it.',
    sampleOutput: '"bro eth l2s just passed $50b tvl and you\'re still sleeping 💀\n\nthis is the bottom signal\n\nlgfr (let\'s get freaking rich) 🚀🐼"',
    tags: ['Casual', 'Meme', 'High Energy'],
    avatarInitials: 'DG',
    accentColor: '#F59E0B',
  },
  {
    id: 'p4',
    name: 'The Analyst',
    title: 'Data · Clarity',
    description: 'Cold, precise, evidence-based. Charts > opinions. Never hypes, always contextualizes. The voice people quote when they want to sound smart.',
    sampleOutput: '"ETF inflows hit $3.2B this week. Prior 4-week average: $890M. That\'s a 3.6x deviation. Historically, similar deviations preceded 30-day price increases of 18-45%. Worth monitoring."',
    tags: ['Data', 'Neutral', 'Professional'],
    avatarInitials: 'TA',
    accentColor: '#3B82F6',
  },
  {
    id: 'p5',
    name: 'The Philosopher',
    title: 'Naval-mode · Depth',
    description: 'Short, aphoristic, profound. Each tweet is a complete thought. Naval Ravikant meets crypto. Makes people think, save, and share.',
    sampleOutput: '"Blockchains don\'t create trust. They make trust unnecessary.\n\nThis is a bigger idea than most realize."',
    tags: ['Minimalist', 'Philosophical', 'Quotable'],
    avatarInitials: 'PH',
    accentColor: '#EC4899',
  },
]

export const mockGeneratedContent: Record<string, Record<'zh' | 'en', string>> = {
  tweet: {
    en: `The Ethereum L2 ecosystem just crossed $50B TVL.

This isn't a milestone. It's a message.

The rollup era isn't coming — it's here. And the protocols built on top of it will define the next decade of finance.

Zoom out. This is just the beginning. 🐼`,
    zh: `以太坊 L2 生态刚刚突破 500 亿美元 TVL。

这不是一个里程碑。这是一条信息。

Rollup 时代不是即将到来——它已经在这里。建立在其上的协议将定义未来十年的金融格局。

放大视野。这只是开始。🐼`,
  },

  thread: {
    en: `The Ethereum L2 ecosystem just crossed $50B TVL. Here's what this really means:

🧵 A Thread

1/ The numbers: Base, Arbitrum, and Optimism now collectively hold more value than most sovereign wealth funds. $50B isn't a number — it's a signal.

2/ The trend: L2 TVL has grown 340% in 12 months while Ethereum mainnet grew ~40%. The gravitational pull has shifted.

3/ The alpha: Three protocols are quietly capturing 70% of new deposits. The ones you haven't heard of yet.

4/ What this means for ETH: Every dollar on L2 eventually settles to mainnet. Fee pressure increases. ETH becomes scarcer.

5/ The bottom line: We're not in a bull market. We're in an infrastructure moment. Position accordingly.

🐼 @AlphaPanda`,
    zh: `以太坊 L2 生态刚刚突破 500 亿美元 TVL。这到底意味着什么：

🧵 一条线程

1/ 数据：Base、Arbitrum 和 Optimism 现在共同持有的价值超过大多数主权财富基金。500 亿不是数字——它是信号。

2/ 趋势：L2 TVL 在 12 个月内增长了 340%，而以太坊主网仅增长约 40%。引力已经转移。

3/ Alpha：三个协议正在悄悄捕获 70% 的新存款。那些你还没听说过的。

4/ 这对 ETH 意味着什么：L2 上的每一美元最终都会结算到主网。费用压力增加。ETH 变得更稀缺。

5/ 结论：我们不是在牛市中。我们处在一个基础设施时刻。相应地定位。

🐼 @AlphaPanda`,
  },

  opinion: {
    en: `$50B on Ethereum L2s is remarkable — but I'd argue the more important number is the rate of change.

Three months ago: $15B. Today: $50B. 

That's not organic growth. That's a regime change. The smart money already moved. The question is whether you're early or just in time.`,
    zh: `以太坊 L2 上的 500 亿美元很了不起——但我认为更重要的数字是变化速度。

三个月前：150 亿美元。今天：500 亿美元。

这不是有机增长。这是体制变革。聪明的钱已经动了。问题在于你是早到了还是刚好及时。`,
  },

  article: {
    en: `# The Rollup Era: Why $50B in L2 TVL Changes Everything

The Ethereum ecosystem reached a historic milestone this week as combined Layer 2 Total Value Locked surpassed $50 billion. But to understand why this number matters, we need to look beyond the headline.

## The Structural Shift

For the past two years, the crypto industry has debated whether rollups would achieve meaningful adoption or remain a developer curiosity. That debate is now over.

Base, Arbitrum, and Optimism collectively hold more value than many traditional financial institutions. More importantly, they're capturing the marginal dollar — new money entering the ecosystem is flowing to L2s at a 4:1 ratio versus mainnet.

## What's Driving the Influx

Three factors are converging: dramatically lower transaction costs (95%+ cheaper than mainnet), a maturing DeFi ecosystem with genuine yield opportunities, and institutional comfort with the security model.

## The ETH Thesis Gets Stronger

Every dollar locked on L2 creates settlement demand on Ethereum mainnet. As L2 activity grows, so does the economic pressure that makes ETH scarce. The fee burn mechanism becomes more powerful.

## Conclusion

The $50B milestone isn't a ceiling — it's a foundation. The rollup era is the infrastructure layer that everything else will be built on.`,
    zh: `# Rollup 时代：为什么 L2 TVL 500 亿美元改变一切

以太坊生态系统本周达到了一个历史性里程碑，Layer 2 总锁仓价值突破 500 亿美元。但要理解这个数字为何重要，我们需要超越标题看本质。

## 结构性转变

过去两年，加密行业一直在争论 Rollup 是否会实现有意义的采用，还是只是开发者的好奇心。这场辩论现在已经结束。

Base、Arbitrum 和 Optimism 共同持有的价值超过许多传统金融机构。更重要的是，它们正在捕获边际资金——进入生态系统的新资金以 4:1 的比例流向 L2 而非主网。

## 驱动力

三个因素正在汇聚：大幅降低的交易成本（比主网便宜 95%+），拥有真实收益机会的成熟 DeFi 生态系统，以及机构对安全模型的认可。

## ETH 叙事变得更强

锁定在 L2 上的每一美元都会在以太坊主网上产生结算需求。随着 L2 活动的增长，使 ETH 稀缺的经济压力也随之增加。费用销毁机制变得更加强大。

## 结论

500 亿美元的里程碑不是天花板——它是基础。Rollup 时代是一切其他事物将建立的基础设施层。`,
  },
}
