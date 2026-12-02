import { motion } from 'motion/react';
import { ChevronRight, Gift, Heart } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';
import { useMusic } from '../context/MusicContext';
import { FloatingDecorations } from './FloatingDecorations';
import { FloatingMusicPlayer } from './FloatingMusicPlayer';
import { SafeImage } from './SafeImage';

export function IntroScreen({ onOpenGift }: { onOpenGift: () => void }) {
  const { play } = useMusic();

  const handleOpen = () => {
    play();
    onOpenGift();
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.5 }}
      className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-between px-4 py-8 sm:py-12 text-center bg-gradient-to-b from-[#3B2246] via-[#7A4B7C] to-[#F4CFE0]"
    >
      {/* Twinkling stars & drifting petals */}
      <FloatingDecorations dark />

      {/* Crescent Moon Top Right */}
      <div
        className="pointer-events-none absolute top-7 right-7 sm:top-10 sm:right-14 opacity-90"
        aria-hidden="true"
      >
        <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
          <path
            d="M42 10C29.8 11.4 20.5 21.8 20.5 34.3C20.5 47.8 31.4 58.7 44.9 58.7C49 58.7 52.8 57.7 56.2 55.9C51.2 59.8 44.9 62 38 62C21.4 62 8 48.6 8 32C8 17.5 18.3 5.4 32 2.6C35.6 1.9 39.1 5.8 42 10Z"
            fill="#FDE7A9"
          />
        </svg>
      </div>

      {/* Top Heading */}
      <motion.div
        initial={{ y: -18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="relative z-10 max-w-xl mx-auto pt-4"
      >
        <h1 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#FFFAFC] drop-shadow-[0_4px_20px_rgba(40,15,48,0.45)] leading-tight">
          {birthdayConfig.intro.heading}
        </h1>

        <div className="my-3 flex items-center justify-center gap-3 text-[#F7DCE8]/90">
          <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#E8CA87]" />
          <Heart className="w-4 h-4 text-[#FFFAFC] fill-[#F7DCE8]/40" />
          <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#E8CA87]" />
        </div>

        <p className="font-serif-display italic text-lg sm:text-xl text-[#FFFAFC]/95 tracking-wide">
          {birthdayConfig.intro.kicker}
        </p>
      </motion.div>

      {/* Centerpiece Gift Box Artwork */}
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 my-5 sm:my-7 flex flex-col items-center"
      >
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-[2rem] p-1.5 bg-gradient-to-br from-[#E8CA87]/80 via-[#F7DCE8]/70 to-[#D6A0B5]/80 shadow-[0_20px_50px_rgba(58,28,68,0.45)] animate-float-slow">
          <div className="w-full h-full rounded-[1.7rem] overflow-hidden bg-[#49354F]">
            <SafeImage
              src={birthdayConfig.artwork.introGiftScene}
              alt="Pastel pink birthday gift box surrounded by roses"
              loading="eager"
              fallbackLabel="A Gift For Mawa"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Made With Love Badge */}
        <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FFFAFC]/90 px-5 py-2 text-sm font-medium text-[#49354F] shadow-lg border border-[#D6A0B5]/50">
          <span>{birthdayConfig.intro.badge}</span>
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
        </div>

        {/* Open Gift CTA */}
        <motion.button
          type="button"
          onClick={handleOpen}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="mt-4 min-h-[52px] px-7 sm:px-9 py-3.5 rounded-full bg-gradient-to-r from-[#49354F] via-[#663F70] to-[#49354F] text-[#FFFAFC] border-2 border-[#E8CA87] shadow-[0_10px_32px_rgba(73,53,79,0.55),0_0_24px_rgba(232,202,135,0.4)] flex items-center gap-3 text-base sm:text-lg font-medium tracking-wide cursor-pointer"
        >
          <Gift className="w-5 h-5 text-[#E8CA87]" />
          <span>{birthdayConfig.intro.buttonText}</span>
          <ChevronRight className="w-5 h-5 text-[#E8CA87]" />
        </motion.button>

        <div className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-[#49354F] bg-[#FFFAFC]/60 backdrop-blur-sm px-4 py-1 rounded-full">
          <span>{birthdayConfig.intro.footerNote}</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
        </div>
      </motion.div>

      {/* Bottom Nasheed Control */}
      <div className="relative z-20 w-full pb-2">
        <FloatingMusicPlayer variant="intro" />
      </div>
    </motion.div>
  );
}
