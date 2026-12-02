import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthProgressProvider } from './context/AuthProgressContext';
import { MusicProvider } from './context/MusicContext';
import { IntroScreen } from './components/IntroScreen';
import { Navbar } from './components/Navbar';
import { FloatingMusicPlayer } from './components/FloatingMusicPlayer';
import { BackToTopButton } from './components/BackToTopButton';

const loadHero = () =>
  import('./components/HeroSection').then((m) => ({ default: m.HeroSection }));
const loadMemories = () =>
  import('./components/MemoriesSection').then((m) => ({ default: m.MemoriesSection }));
const loadStory = () =>
  import('./components/StoryTimelineSection').then((m) => ({
    default: m.StoryTimelineSection,
  }));
const loadSpecial = () =>
  import('./components/WhySpecialSection').then((m) => ({
    default: m.WhySpecialSection,
  }));
const loadLetters = () =>
  import('./components/LettersSection').then((m) => ({ default: m.LettersSection }));
const loadDua = () =>
  import('./components/DuaSection').then((m) => ({ default: m.DuaSection }));
const loadCakeAndGift = () =>
  import('./components/CakeAndGiftSection').then((m) => ({
    default: m.CakeAndGiftSection,
  }));
const loadFinalSurprise = () =>
  import('./components/FinalSurpriseSection').then((m) => ({
    default: m.FinalSurpriseSection,
  }));

const HeroSection = lazy(loadHero);
const MemoriesSection = lazy(loadMemories);
const StoryTimelineSection = lazy(loadStory);
const WhySpecialSection = lazy(loadSpecial);
const LettersSection = lazy(loadLetters);
const DuaSection = lazy(loadDua);
const CakeAndGiftSection = lazy(loadCakeAndGift);
const FinalSurpriseSection = lazy(loadFinalSurprise);

function SectionLoader() {
  return (
    <div className="py-12 flex items-center justify-center bg-[#FFFAFC]/40">
      <div className="w-7 h-7 rounded-full border-2 border-[#D6A0B5] border-t-[#49354F] animate-spin" />
    </div>
  );
}

function BirthdayExperience() {
  const [opened, setOpened] = useState(false);

  // Quietly prefetch main sections after intro screen paints so opening the gift is instant
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadHero();
      void loadMemories();
      void loadStory();
      void loadSpecial();
      void loadLetters();
      void loadDua();
      void loadCakeAndGift();
      void loadFinalSurprise();
    }, 800);
    return () => window.clearTimeout(timer);
  }, []);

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
              transition={{ duration: 0.45 }}
              className="flex flex-col min-h-screen"
            >
              <Navbar />
              <main className="flex-1">
                <Suspense fallback={<SectionLoader />}>
                  <HeroSection />
                </Suspense>
                <Suspense fallback={<SectionLoader />}>
                  <MemoriesSection />
                  <StoryTimelineSection />
                  <WhySpecialSection />
                  <LettersSection />
                  <DuaSection />
                  <CakeAndGiftSection />
                  <FinalSurpriseSection />
                </Suspense>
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
