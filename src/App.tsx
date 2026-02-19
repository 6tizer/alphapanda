import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from './store/useAppStore'
import { useTheme } from './hooks/useTheme'
import { TopNav } from './components/layout/TopNav'
import { BottomNav } from './components/layout/BottomNav'
import { FeedPage } from './pages/FeedPage'
import { CreatePage } from './pages/CreatePage'
import { PersonaPage } from './pages/PersonaPage'
import { ProfilePage } from './pages/ProfilePage'

const pages = {
  feed: FeedPage,
  create: CreatePage,
  persona: PersonaPage,
  profile: ProfilePage,
}

function App() {
  // Initialize theme from store
  useTheme()

  const { activeTab } = useAppStore()
  const PageComponent = pages[activeTab]

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <TopNav />

      <main className="pb-24 md:pb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <PageComponent />
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav />
    </div>
  )
}

export default App
