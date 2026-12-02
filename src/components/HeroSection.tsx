import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Calendar,
  ChevronDown,
  Clock,
  Gift,
  Heart,
  Timer,
  Zap,
} from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';
import { FloatingDecorations } from './FloatingDecorations';
import { SafeImage } from './SafeImage';

interface TimeLeft {
  arrived: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getDhakaCountdown(targetIso: string): TimeLeft {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diff <= 0) {
    return { arrived: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { arrived: false, days, hours, minutes, seconds };
}

export function HeroSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    getDhakaCountdown(birthdayConfig.targetDateIso)
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(getDhakaCountdown(birthdayConfig.targetDateIso));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  const scrollToMemories = () => {
    document.getElementById('memories')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#553463] via-[#A96D9A] to-[#F7DCE8] pt-8 pb-16 sm:py-16 px-4 sm:px-6"
    >
      <FloatingDecorations dark />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Artwork: Mawa Princess Illustration */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-full max-w-sm sm:max-w-md rounded-[2rem] p-2 bg-gradient-to-br from-[#E8CA87]/80 via-[#F7DCE8]/70 to-[#D6A0B5]/80 shadow-[0_24px_60px_rgba(45,20,55,0.45)]">
            <div className="aspect-[3/4] rounded-[1.6rem] overflow-hidden bg-[#49354F]">
              <SafeImage
                src={birthdayConfig.artwork.heroPrincess}
                alt="Illustration of a girl with a pink bow holding pink roses overlooking a twilight palace"
                loading="eager"
                fallbackLabel="Happy Birthday Mawa"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-3 -right-3 w-12 h-12 rounded-full bg-[#49354F] border-2 border-[#E8CA87] flex items-center justify-center shadow-lg">
              <Heart className="w-5 h-5 text-[#F7DCE8] fill-[#D6A0B5]" />
            </div>
          </div>
        </motion.div>

        {/* Right Typography + Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="lg:col-span-7 text-center flex flex-col items-center"
        >
          {/* Tilted Crown SVG */}
          <svg
            width="48"
            height="34"
            viewBox="0 0 48 34"
            fill="none"
            className="mb-1 -rotate-12 drop-shadow-[0_0_10px_rgba(232,202,135,0.85)]"
            aria-hidden="true"
          >
            <path
              d="M4 28L9 10L19 19L24 5L29 19L39 10L44 28H4Z"
              stroke="#E8CA87"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </svg>

          <h1 className="font-serif-display text-5xl sm:text-6xl md:text-7xl font-bold text-[#FFFAFC] leading-[0.95] drop-shadow-[0_6px_24px_rgba(73,53,79,0.45)]">
            {birthdayConfig.hero.headingTop}
            <br />
            <span className="italic font-semibold text-[#FFF4F9]">
              {birthdayConfig.hero.headingBottom}
            </span>
          </h1>

          {/* Name Ribbon */}
          <div className="mt-5 inline-block rounded-full bg-gradient-to-r from-[#F7DCE8] via-[#FFFAFC] to-[#F7DCE8] px-6 sm:px-8 py-2 shadow-[0_8px_24px_rgba(73,53,79,0.28)] border border-[#D6A0B5]">
            <p className="font-serif-display text-xl sm:text-2xl font-bold text-[#49354F] tracking-wide">
              {birthdayConfig.recipientName}
            </p>
          </div>

          {/* Bengali Pet Name */}
          <div className="mt-3 flex items-center justify-center gap-2.5 text-[#FFFAFC]">
            <span className="h-px w-8 bg-[#E8CA87]/80" />
            <p className="font-bengali text-lg sm:text-xl font-medium">
              {birthdayConfig.recipientBengaliName} ♡
            </p>
            <span className="h-px w-8 bg-[#E8CA87]/80" />
          </div>

          <p className="mt-3 max-w-lg text-sm sm:text-base italic text-[#FFFAFC]/95 leading-relaxed">
            {birthdayConfig.hero.subtitle}
          </p>

          {/* Countdown Box */}
          <div className="mt-7 w-full max-w-lg relative rounded-3xl bg-[#3D2546]/80 backdrop-blur-md border border-[#E8CA87]/65 p-5 sm:p-6 shadow-[0_14px_40px_rgba(45,20,55,0.45)]">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#49354F] border border-[#E8CA87] flex items-center justify-center shadow">
              <Gift className="w-4 h-4 text-[#E8CA87]" />
            </div>

            {timeLeft.arrived ? (
              <div className="py-4">
                <p className="font-serif-display text-2xl sm:text-3xl font-bold text-[#E8CA87]">
                  {birthdayConfig.hero.arrivedMessage}
                </p>
                <p className="mt-1 font-bengali text-sm text-[#F7DCE8]">
                  শুভ জন্মদিন, আমার আদরের মাওয়া!
                </p>
              </div>
            ) : (
              <>
                <p className="text-sm sm:text-base font-medium text-[#FFFAFC] mb-4">
                  {birthdayConfig.hero.countdownLabel}
                </p>
                <div className="grid grid-cols-4 gap-2 sm:gap-3">
                  {[
                    { label: 'Days', value: pad(timeLeft.days), Icon: Calendar },
                    { label: 'Hours', value: pad(timeLeft.hours), Icon: Clock },
                    { label: 'Minutes', value: pad(timeLeft.minutes), Icon: Timer },
                    { label: 'Seconds', value: pad(timeLeft.seconds), Icon: Zap },
                  ].map(({ label, value, Icon }) => (
                    <div
                      key={label}
                      className="rounded-2xl bg-[#FFFAFC]/10 border border-[#E8CA87]/35 py-3 px-1.5 flex flex-col items-center"
                    >
                      <Icon className="w-4 h-4 text-[#E8CA87] mb-1" />
                      <span className="text-2xl sm:text-3xl font-bold text-[#FFFAFC] tabular-nums leading-none">
                        {value}
                      </span>
                      <span className="mt-1.5 text-[11px] sm:text-xs text-[#F7DCE8]/90">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Stay Happy Brush Ribbon */}
          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FFFAFC]/90 px-6 py-2 shadow-md border border-[#D6A0B5]/50">
            <span className="font-serif-display italic text-lg sm:text-xl font-semibold text-[#49354F]">
              {birthdayConfig.hero.ribbonNote}
            </span>
            <Heart className="w-4 h-4 text-[#D6A0B5] fill-[#D6A0B5]" />
          </div>

          {/* Scroll Down Affordance */}
          <button
            type="button"
            onClick={scrollToMemories}
            aria-label="Scroll to Memories"
            className="mt-6 flex flex-col items-center gap-1.5 text-[#49354F] hover:opacity-80 transition-opacity cursor-pointer"
          >
            <span className="text-xs font-medium tracking-wide">Scroll Down</span>
            <span className="w-9 h-9 rounded-full border border-[#49354F]/40 bg-[#FFFAFC]/70 flex items-center justify-center shadow-sm">
              <ChevronDown className="w-4 h-4" />
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
