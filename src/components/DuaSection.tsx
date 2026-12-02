import { motion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';
import { FloatingDecorations } from './FloatingDecorations';

export function DuaSection() {
  return (
    <section
      id="dua"
      className="relative overflow-hidden bg-[#3B2246] py-16 sm:py-20 px-4 sm:px-6"
    >
      {/* Peaceful Twilight Islamic Artwork Backdrop */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img
          src={birthdayConfig.artwork.islamicDuaBackdrop}
          alt=""
          className="w-full h-full object-cover opacity-35"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#3B2246]/85 via-[#49354F]/75 to-[#4F325B]/90" />
      </div>

      <FloatingDecorations dark />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#FFFAFC] mb-8 drop-shadow">
          {birthdayConfig.dua.heading} ♡
        </h2>

        {/* Ornate Arched Parchment Frame */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative rounded-t-[3.5rem] rounded-b-3xl bg-[#FFF9F2]/96 border-2 border-[#E8CA87] p-6 sm:p-10 shadow-[0_20px_60px_rgba(25,10,35,0.5)]"
        >
          {/* Top Star Diamond Ornament */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rotate-45 rounded-md bg-[#49354F] border-2 border-[#E8CA87] flex items-center justify-center shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-[#E8CA87] -rotate-45" />
          </div>

          <div className="space-y-4 font-bengali text-[#49354F] text-base sm:text-lg leading-[1.85] pt-2">
            {birthdayConfig.dua.paragraphs.map((line, index) => (
              <div key={index}>
                <p>{line}</p>
                {index < birthdayConfig.dua.paragraphs.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="mt-4 flex items-center justify-center gap-2 text-[#D6A0B5]"
                  >
                    <span className="h-px w-10 bg-[#E8CA87]/70" />
                    <span className="w-2 h-2 rotate-45 bg-[#D6A0B5]" />
                    <span className="h-px w-10 bg-[#E8CA87]/70" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Ameen Capsule */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <Heart className="w-4 h-4 text-[#D6A0B5]" />
            <span className="inline-block rounded-full bg-gradient-to-r from-[#F7DCE8] via-[#F2BFD5] to-[#F7DCE8] border border-[#D6A0B5] px-7 py-2 font-bengali text-base sm:text-lg font-bold text-[#49354F] shadow-sm">
              {birthdayConfig.dua.ameen}
            </span>
            <Heart className="w-4 h-4 text-[#D6A0B5]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
