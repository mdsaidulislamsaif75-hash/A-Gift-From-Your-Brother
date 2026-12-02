import { motion } from 'motion/react';
import { Heart, Home } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';
import { FloatingDecorations } from './FloatingDecorations';
import { SafeImage } from './SafeImage';

export function FinalSurpriseSection() {
  const scrollHome = () => {
    document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="love"
      className="relative overflow-hidden bg-gradient-to-b from-[#2E1A3B] via-[#532E62] to-[#3B2148] pt-16 pb-28 sm:pt-20 sm:pb-32 px-4 sm:px-6 text-center text-[#FFFAFC]"
    >
      <FloatingDecorations dark />

      {/* Crescent Moon Top Right */}
      <div
        className="pointer-events-none absolute top-8 right-6 sm:right-14 opacity-85"
        aria-hidden="true"
      >
        <svg width="46" height="46" viewBox="0 0 64 64" fill="none">
          <path
            d="M42 10C29.8 11.4 20.5 21.8 20.5 34.3C20.5 47.8 31.4 58.7 44.9 58.7C49 58.7 52.8 57.7 56.2 55.9C51.2 59.8 44.9 62 38 62C21.4 62 8 48.6 8 32C8 17.5 18.3 5.4 32 2.6C35.6 1.9 39.1 5.8 42 10Z"
            fill="#FDE7A9"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="space-y-4"
        >
          <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#FFFAFC]">
            {birthdayConfig.finalSurprise.heading}
          </h2>

          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#E8CA87]/70" />
            <Heart className="w-4 h-4 text-[#F7DCE8]" />
            <span className="h-px w-10 bg-[#E8CA87]/70" />
          </div>

          <p className="max-w-2xl mx-auto font-bengali text-base sm:text-lg text-[#F7DCE8]/95 leading-relaxed">
            {birthdayConfig.finalSurprise.bondMessage}
          </p>

          <h3 className="pt-2 font-serif-display italic text-4xl sm:text-6xl font-bold text-[#FDE7A9] drop-shadow-[0_4px_20px_rgba(232,202,135,0.45)]">
            {birthdayConfig.finalSurprise.celebrationTitle} ♡
          </h3>

          <div className="inline-block rounded-full bg-gradient-to-r from-[#E8CA87] via-[#F7DFAA] to-[#E8CA87] px-7 py-2 shadow-lg">
            <p className="font-serif-display italic text-lg sm:text-xl font-bold text-[#49354F]">
              {birthdayConfig.finalSurprise.signature} ♡
            </p>
          </div>
        </motion.div>

        {/* Brother & Sister Sunset Scene + Wooden Signpost */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="mt-8 w-full max-w-3xl relative"
        >
          <div className="rounded-[2rem] p-1.5 bg-gradient-to-br from-[#E8CA87]/80 via-[#D6A0B5]/60 to-[#E8CA87]/80 shadow-[0_24px_60px_rgba(20,8,28,0.6)]">
            <div className="aspect-video rounded-[1.7rem] overflow-hidden bg-[#2E1A3B]">
              <SafeImage
                src={birthdayConfig.artwork.brotherSisterSunset}
                alt="Brother and sister sitting side by side overlooking the twilight mosque across the river"
                fallbackLabel="Brother & Sister Forever"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Wooden Signpost Card */}
          <div className="mt-4 sm:mt-0 sm:absolute sm:-left-3 sm:bottom-6 inline-block rounded-2xl bg-[#8D5B4C] border-2 border-[#E8CA87]/65 px-5 py-3 shadow-xl -rotate-2">
            <p className="font-serif-display italic text-base sm:text-lg font-semibold text-[#FFF4E8] leading-tight">
              {birthdayConfig.finalSurprise.signpostLine1}
              <br />
              {birthdayConfig.finalSurprise.signpostLine2}
            </p>
          </div>
        </motion.div>

        {/* Closing Dua Plaque */}
        <div className="mt-8 w-full max-w-2xl rounded-full bg-[#3A2246]/90 border-2 border-[#E8CA87]/65 px-6 py-4 shadow-xl">
          <p className="font-bengali text-sm sm:text-base font-medium text-[#FFFAFC] leading-relaxed">
            {birthdayConfig.finalSurprise.closingDua}
          </p>
        </div>

        {/* Back to Home Button */}
        <button
          type="button"
          onClick={scrollHome}
          className="mt-7 min-h-[46px] px-7 py-2.5 rounded-full bg-[#49354F] hover:bg-[#5D4266] text-[#FFFAFC] border border-[#E8CA87]/75 shadow-[0_8px_24px_rgba(20,8,28,0.45)] inline-flex items-center gap-2 text-sm font-medium transition-colors cursor-pointer"
        >
          <Home className="w-4 h-4 text-[#E8CA87]" />
          <span>{birthdayConfig.finalSurprise.backToHome}</span>
        </button>
      </div>
    </section>
  );
}
