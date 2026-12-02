import { useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthProgressProvider } from './context/AuthProgressContext';
import { MusicProvider } from './context/MusicContext';
import { IntroScreen } from './components/IntroScreen';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MemoriesSection } from './components/MemoriesSection';
import { StoryTimelineSection } from './components/StoryTimelineSection';
import { WhySpecialSection } from './components/WhySpecialSection';
import { LettersSection } from './components/LettersSection';
import { DuaSection } from './components/DuaSection';
import { CakeAndGiftSection } from './components/CakeAndGiftSection';
import { FinalSurpriseSection } from './components/FinalSurpriseSection';
import { FloatingMusicPlayer } from './components/FloatingMusicPlayer';
import { BackToTopButton } from './components/BackToTopButton';

function BirthdayExperience() {
  const [opened, setOpened] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#FFFAFC] text-[#49354F] overflow-x-hidden">
        <AnimatePresence mode="wait">
          {!opened ? (
            <IntroScreen key="intro" onOpenGift={() => setOpened(true)} />
          ) : (
            <motion.div
              key="main"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65 }}
              className="flex flex-col min-h-screen"
            >
              <Navbar />
              <main className="flex-1">
                <HeroSection />
                <MemoriesSection />
                <StoryTimelineSection />
                <WhySpecialSection />
                <LettersSection />
                <DuaSection />
                <CakeAndGiftSection />
                <FinalSurpriseSection />
              </main>
              <FloatingMusicPlayer variant="floating" />
              <BackToTopButton />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProgressProvider>
        <MusicProvider>
          <BirthdayExperience />
        </MusicProvider>
      </AuthProgressProvider>
    </ErrorBoundary>
  );
}
