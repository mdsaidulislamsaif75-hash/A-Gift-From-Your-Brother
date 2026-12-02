import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronRight,
  CloudRain,
  Feather,
  Heart,
  Smile,
  X,
  Zap,
} from 'lucide-react';
import { birthdayConfig, OpenWhenEnvelope } from '../config/birthdayConfig';
import { useAuthProgress } from '../context/AuthProgressContext';
import { SafeImage } from './SafeImage';

function EnvelopeIcon({ icon }: { icon: OpenWhenEnvelope['icon'] }) {
  if (icon === 'cloud') return <CloudRain className="w-5 h-5 text-[#49354F]" />;
  if (icon === 'heart') return <Heart className="w-5 h-5 text-[#49354F]" />;
  if (icon === 'spark') return <Zap className="w-5 h-5 text-[#49354F]" />;
  return <Smile className="w-5 h-5 text-[#49354F]" />;
}

const TONE_CLASSES: Record<OpenWhenEnvelope['tone'], string> = {
  pink: 'from-[#F9E3ED] to-[#F4CFE0]',
  lavender: 'from-[#ECE2FA] to-[#DFCCF5]',
  rose: 'from-[#F9D5E5] to-[#F1BCD4]',
  cream: 'from-[#FDF2EC] to-[#F7DFD6]',
};

export function LettersSection() {
  const [activeEnvelope, setActiveEnvelope] = useState<OpenWhenEnvelope | null>(
    null
  );
  const { progress, markEnvelopeOpened } = useAuthProgress();

  const handleOpenEnvelope = (env: OpenWhenEnvelope) => {
    setActiveEnvelope(env);
    void markEnvelopeOpened(env.id);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#E8DDF8] via-[#F7DCE8]/90 to-[#E8DDF8] py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Part 1: Open When Envelopes */}
        <div className="text-center mb-10">
          <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#49354F]">
            {birthdayConfig.openWhen.heading} ♡
          </h2>
          <div className="mt-2 flex items-center justify-center gap-3 text-[#49354F]/90">
            <span className="h-px w-8 bg-[#D6A0B5]" />
            <p className="font-bengali text-base sm:text-lg font-medium">
              {birthdayConfig.openWhen.subtitle} ♡
            </p>
            <span className="h-px w-8 bg-[#D6A0B5]" />
          </div>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {birthdayConfig.openWhen.envelopes.map((env) => {
            const isOpened = progress.openedEnvelopes.includes(env.id);
            return (
              <motion.button
                key={env.id}
                type="button"
                onClick={() => handleOpenEnvelope(env)}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative rounded-2xl bg-[#FFFAFC] border border-[#D6A0B5]/55 shadow-[0_12px_28px_rgba(73,53,79,0.12)] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#49354F]"
              >
                {/* Envelope Flap Design */}
                <div
                  className={`relative h-32 bg-gradient-to-b ${TONE_CLASSES[env.tone]} flex flex-col items-center justify-center p-4 border-b border-[#D6A0B5]/35`}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-16 border-b border-[#49354F]/15 rounded-b-[50%] bg-white/20"
                  />
                  <div className="relative z-10 mb-2">
                    <EnvelopeIcon icon={env.icon} />
                  </div>
                  {/* Wax Heart Seal */}
                  <div
                    className={`relative z-10 w-8 h-8 rounded-full shadow-md flex items-center justify-center border-2 border-[#FFFAFC]/80 transition-transform group-hover:scale-110 ${
                      isOpened ? 'bg-[#8A4D76]' : 'bg-[#B93E5E]'
                    }`}
                  >
                    <Heart className="w-3.5 h-3.5 text-[#FFFAFC] fill-current" />
                  </div>
                </div>

                {/* Envelope Label */}
                <div className="p-3.5 flex items-center justify-between gap-2 bg-[#FFFAFC]">
                  <div>
                    <p className="font-serif-display text-base font-bold text-[#49354F] leading-snug">
                      {env.label}
                    </p>
                    {isOpened && (
                      <span className="text-[11px] font-medium text-[#8A5A7E]">
                        Opened ♡
                      </span>
                    )}
                  </div>
                  <span className="w-7 h-7 rounded-full bg-[#49354F] text-[#FFFAFC] flex items-center justify-center shrink-0">
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Part 2: Special Birthday Letter */}
        <div className="relative pt-4">
          <div className="text-center mb-6">
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#49354F]">
              {birthdayConfig.birthdayLetter.heading}
            </h2>
          </div>

          <div className="relative rounded-[2.25rem] bg-gradient-to-br from-[#F7DCE8] via-[#F2C9DB] to-[#E8DDF8] p-4 sm:p-8 shadow-[0_20px_50px_rgba(73,53,79,0.18)] border border-[#D6A0B5]/60">
            {/* Satin Pink Bow Badge Top Left */}
            <div
              aria-hidden="true"
              className="hidden sm:flex absolute -top-4 left-8 px-4 py-1.5 rounded-full bg-[#D65A8A] text-[#FFFAFC] shadow-lg border border-[#FFFAFC]/60 items-center gap-1.5 text-xs font-medium"
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>For Mawa</span>
            </div>

            {/* Cream Parchment Letter Sheet */}
            <div className="relative rounded-3xl bg-[#FFFDF9] border border-[#E8CA87]/65 p-6 sm:p-10 shadow-inner">
              <div className="text-center mb-6">
                <h3 className="font-serif-display italic text-3xl sm:text-4xl font-semibold text-[#49354F]">
                  {birthdayConfig.birthdayLetter.cardTitle} ♡
                </h3>
                <div className="mt-2 h-px w-36 mx-auto bg-gradient-to-r from-transparent via-[#D6A0B5] to-transparent" />
              </div>

              <div className="max-w-3xl mx-auto font-bengali text-[#49354F] space-y-4 text-base sm:text-lg leading-[1.85]">
                <p className="font-bold text-xl text-[#49354F]">
                  {birthdayConfig.birthdayLetter.greeting}
                </p>

                {birthdayConfig.birthdayLetter.paragraphs.map((para, i) => (
                  <p key={i} className="text-[#49354F]/95">
                    {para}
                  </p>
                ))}

                <div className="pt-4 flex items-center justify-between flex-wrap gap-4">
                  <p className="font-bold text-lg text-[#49354F]">
                    {birthdayConfig.birthdayLetter.closing} ♡
                  </p>
                  <div className="flex items-center gap-2 text-[#8A5A7E] text-sm">
                    <Feather className="w-4 h-4" />
                    <span className="font-serif-display italic">
                      Written with sincere love
                    </span>
                  </div>
                </div>
              </div>

              {/* Cute Teddy Corner Accent on Larger Screens */}
              <div className="mt-6 sm:mt-8 flex items-center justify-between gap-4 border-t border-[#D6A0B5]/30 pt-5">
                <div className="flex items-center gap-3">
                  <SafeImage
                    src={birthdayConfig.artwork.teddyHeart}
                    alt="Teddy bear holding a pink heart"
                    fallbackLabel="For Mawa"
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-[#D6A0B5]/50 shadow-sm shrink-0"
                  />
                  <div>
                    <p className="font-serif-display italic text-base font-semibold text-[#49354F]">
                      For Mawa ♡
                    </p>
                    <p className="font-bengali text-xs text-[#49354F]/75">
                      শুভ জন্মদিন, আমার আদরের বোন
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Dark Plum Quote Banner */}
          <div className="mt-8 max-w-2xl mx-auto rounded-full bg-gradient-to-r from-[#49354F] via-[#5E3E69] to-[#49354F] border border-[#E8CA87]/60 px-6 py-4 text-center shadow-lg">
            <p className="font-bengali text-sm sm:text-base text-[#FFFAFC] font-medium">
              {birthdayConfig.birthdayLetter.footerQuote}
            </p>
            <p className="font-bengali text-xs sm:text-sm text-[#E8CA87] mt-0.5">
              {birthdayConfig.birthdayLetter.footerAuthor}
            </p>
          </div>
        </div>
      </div>

      {/* Opened Envelope Modal */}
      <AnimatePresence>
        {activeEnvelope && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activeEnvelope.label}
          >
            <motion.div
              initial={{ y: 30, scale: 0.92, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 20, scale: 0.94, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className="relative w-full max-w-md rounded-3xl bg-[#FFFDF9] border-2 border-[#E8CA87] p-6 sm:p-8 shadow-2xl text-center"
            >
              <button
                type="button"
                onClick={() => setActiveEnvelope(null)}
                aria-label="Close letter"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#F7DCE8]/60 hover:bg-[#F7DCE8] text-[#49354F] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-12 h-12 rounded-full bg-[#F7DCE8] border border-[#D6A0B5] mx-auto mb-3 flex items-center justify-center">
                <EnvelopeIcon icon={activeEnvelope.icon} />
              </div>

              <h3 className="font-serif-display text-2xl font-bold text-[#49354F]">
                {activeEnvelope.label}
              </h3>

              <div className="my-4 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-[#D6A0B5] to-transparent" />

              <p className="font-bengali text-base sm:text-lg text-[#49354F] leading-relaxed">
                {activeEnvelope.message}
              </p>

              <p className="mt-5 font-bengali text-sm font-semibold text-[#8A5A7E]">
                — তোমার ভাই ♡
              </p>

              <button
                type="button"
                onClick={() => setActiveEnvelope(null)}
                className="mt-6 min-h-[44px] px-7 py-2.5 rounded-full bg-[#49354F] text-[#FFFAFC] text-sm font-medium hover:bg-[#5B4063] transition-colors cursor-pointer"
              >
                Close Letter
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
