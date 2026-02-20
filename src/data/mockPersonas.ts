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

export const mockGeneratedContent: Record<string, string> = {
  tweet: `The Ethereum L2 ecosystem just crossed $50B TVL.

This isn't a milestone. It's a message.

The rollup era isn't coming — it's here. And the protocols built on top of it will define the next decade of finance.

Zoom out. This is just the beginning. 🐼`,

  thread: `The Ethereum L2 ecosystem just crossed $50B TVL. Here's what this really means:

🧵 A Thread

1/ The numbers: Base, Arbitrum, and Optimism now collectively hold more value than most sovereign wealth funds. $50B isn't a number — it's a signal.

2/ The trend: L2 TVL has grown 340% in 12 months while Ethereum mainnet grew ~40%. The gravitational pull has shifted.

3/ The alpha: Three protocols are quietly capturing 70% of new deposits. The ones you haven't heard of yet.

4/ What this means for ETH: Every dollar on L2 eventually settles to mainnet. Fee pressure increases. ETH becomes scarcer.

5/ The bottom line: We're not in a bull market. We're in an infrastructure moment. Position accordingly.

🐼 @AlphaPanda`,

  opinion: `$50B on Ethereum L2s is remarkable — but I'd argue the more important number is the rate of change.

Three months ago: $15B. Today: $50B. 

That's not organic growth. That's a regime change. The smart money already moved. The question is whether you're early or just in time.`,

  article: `# The Rollup Era: Why $50B in L2 TVL Changes Everything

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
}
