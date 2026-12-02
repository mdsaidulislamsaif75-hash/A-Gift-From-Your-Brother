import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { CakeSlice, Gift, Heart, Sparkles, Star } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';
import { useAuthProgress } from '../context/AuthProgressContext';
import { SafeImage } from './SafeImage';

function BirthdayCakeIllustration({
  candlesLit,
  cakeCut,
}: {
  candlesLit: boolean;
  cakeCut: boolean;
}) {
  return (
    <div className="relative w-64 sm:w-72 mx-auto select-none">
      <svg viewBox="0 0 280 240" className="w-full h-auto drop-shadow-xl">
        {/* Cake Plate */}
        <ellipse cx="140" cy="212" rx="118" ry="18" fill="#FFFAFC" stroke="#E8CA87" strokeWidth="2.5" />
        <ellipse cx="140" cy="208" rx="102" ry="12" fill="#F7DCE8" opacity="0.6" />

        {/* Bottom Tier */}
        <rect x="44" y="142" width="192" height="64" rx="14" fill="#F7DCE8" stroke="#D6A0B5" strokeWidth="2" />
        {/* Bottom Tier Frosting Drips */}
        <path
          d="M44 150 Q58 168 72 150 Q86 172 100 150 Q116 168 130 150 Q145 174 160 150 Q175 168 190 150 Q205 172 220 150 L236 150 L236 142 Q236 134 222 134 L58 134 Q44 134 44 142 Z"
          fill="#FFFAFC"
        />

        {/* Cake Front Plaque */}
        <rect x="78" y="156" width="124" height="38" rx="10" fill="#FFFAFC" stroke="#D6A0B5" strokeWidth="1.5" />
        <text
          x="140"
          y="174"
          textAnchor="middle"
          fill="#49354F"
          fontSize="12"
          fontWeight="700"
          fontFamily="Cormorant Garamond, serif"
          fontStyle="italic"
        >
          Make A Wish,
        </text>
        <text
          x="140"
          y="188"
          textAnchor="middle"
          fill="#49354F"
          fontSize="12"
          fontWeight="700"
          fontFamily="Cormorant Garamond, serif"
          fontStyle="italic"
        >
          Mawa! ♡
        </text>

        {/* Top Tier */}
        <rect x="72" y="84" width="136" height="54" rx="12" fill="#F3C5DA" stroke="#D6A0B5" strokeWidth="2" />
        <path
          d="M72 92 Q85 108 98 92 Q112 110 126 92 Q140 108 154 92 Q168 110 182 92 Q196 106 208 92 L208 84 Q208 76 196 76 L84 76 Q72 76 72 84 Z"
          fill="#FFFAFC"
        />

        {/* Decorative Pink Roses */}
        <circle cx="84" cy="136" r="8" fill="#E87DA6" />
        <circle cx="196" cy="136" r="8" fill="#E87DA6" />
        <circle cx="140" cy="78" r="7" fill="#E87DA6" />

        {/* 5 Candles */}
        {[94, 117, 140, 163, 186].map((x, idx) => (
          <g key={x}>
            <rect
              x={x - 3.5}
              y="40"
              width="7"
              height="36"
              rx="3"
              fill={idx % 2 === 0 ? '#FFFAFC' : '#E8DDF8'}
              stroke="#D6A0B5"
              strokeWidth="1.2"
            />
            {/* Candle Flame */}
            <g className={candlesLit ? 'animate-candle' : ''} style={{ transformOrigin: `${x}px 34px` }}>
              {candlesLit && (
                <circle cx={x} cy="28" r="11" fill="#FDE7A9" opacity="0.45" />
              )}
              <path
                d={`M${x} 19 C${x + 5} 26 ${x + 5} 34 ${x} 36 C${x - 5} 34 ${x - 5} 26 ${x} 19 Z`}
                fill={candlesLit ? '#FBBF24' : '#FDE68A'}
              />
            </g>
          </g>
        ))}

        {/* Cut Slice Animation */}
        {cakeCut && (
          <g transform="translate(24, -8) rotate(8 210 180)">
            <path
              d="M175 154 L228 148 L228 198 L175 204 Z"
              fill="#F7DCE8"
              stroke="#49354F"
              strokeWidth="1.5"
            />
            <path d="M175 154 L228 148 L206 138 L158 144 Z" fill="#FFFAFC" />
          </g>
        )}
      </svg>
    </div>
  );
}

export function CakeAndGiftSection() {
  const { progress, user, setWishMade, setCakeCut, setGiftOpened, saveWishNote, signInWithGoogle } =
    useAuthProgress();

  const [candlesLit, setCandlesLit] = useState(progress.wishMade);
  const [cakeCut, setLocalCakeCut] = useState(progress.cakeCut);
  const [giftOpened, setLocalGiftOpened] = useState(progress.giftOpened);
  const [wishInput, setWishInput] = useState('');
  const [wishSavedNotice, setWishSavedNotice] = useState(false);

  const isLit = candlesLit || progress.wishMade;
  const isCut = cakeCut || progress.cakeCut;
  const isGiftOpen = giftOpened || progress.giftOpened;

  const fireConfetti = () => {
    void confetti({
      particleCount: 75,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#F7DCE8', '#E8DDF8', '#E8CA87', '#D6A0B5', '#49354F'],
    });
  };

  const handleMakeWish = () => {
    setCandlesLit(true);
    void setWishMade();
  };

  const handleCutCake = () => {
    setCandlesLit(true);
    setLocalCakeCut(true);
    void setCakeCut();
    fireConfetti();
  };

  const handleSaveWish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishInput.trim()) return;
    if (!user) {
      await signInWithGoogle();
      return;
    }
    const ok = await saveWishNote(wishInput, 'cake_wish');
    if (ok) {
      setWishInput('');
      setWishSavedNotice(true);
      window.setTimeout(() => setWishSavedNotice(false), 3500);
    }
  };

  const handleOpenGift = () => {
    setLocalGiftOpened(true);
    void setGiftOpened();
    fireConfetti();
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#51335E] via-[#A96B99] to-[#74487C] py-16 sm:py-20 px-4 sm:px-6 text-[#FFFAFC]">
      <div className="max-w-5xl mx-auto space-y-20">
        {/* PART 1: INTERACTIVE BIRTHDAY CAKE */}
        <div className="rounded-[2.25rem] bg-[#FFFAFC]/12 backdrop-blur-md border border-[#E8CA87]/50 p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Cake Illustration & Make A Wish Button */}
            <div className="md:col-span-6 text-center">
              <BirthdayCakeIllustration candlesLit={isLit} cakeCut={isCut} />

              <div className="mt-4">
                <button
                  type="button"
                  onClick={handleMakeWish}
                  className="min-h-[46px] px-7 py-2.5 rounded-full bg-gradient-to-r from-[#49354F] to-[#6B4677] text-[#FFFAFC] border border-[#E8CA87] shadow-[0_8px_24px_rgba(45,20,55,0.45)] inline-flex items-center gap-2 text-sm sm:text-base font-medium hover:scale-[1.03] active:scale-[0.98] transition-transform cursor-pointer"
                >
                  <Star className="w-4 h-4 text-[#E8CA87]" />
                  <span>
                    {isLit ? 'Candles Glowing ✨' : birthdayConfig.cake.makeWishButton}
                  </span>
                </button>
              </div>
            </div>

            {/* Right Prompt + Cut Cake Interaction */}
            <div className="md:col-span-6 text-center space-y-5">
              <div className="rounded-3xl bg-[#FFFAFC]/92 text-[#49354F] border border-[#E8CA87]/70 p-5 sm:p-6 shadow-xl">
                <Heart className="w-6 h-6 text-[#D6A0B5] mx-auto mb-2" />
                {!isCut ? (
                  <>
                    <p className="font-bengali text-base sm:text-lg font-semibold leading-relaxed">
                      {isLit
                        ? `${birthdayConfig.cake.wishPrompt} ♡`
                        : 'ক্যান্ডেলগুলোতে আলো জ্বালাতে "Make A Wish" বাটনে চাপ দাও।'}
                    </p>
                  </>
                ) : (
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                  >
                    <p className="font-serif-display text-3xl sm:text-4xl font-bold text-[#49354F]">
                      {birthdayConfig.cake.celebrationMessage} 🎉
                    </p>
                    <p className="mt-2 text-sm text-[#49354F]/80">
                      {birthdayConfig.cake.celebrationSubtext}
                    </p>
                  </motion.div>
                )}
              </div>

              {isLit && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <button
                    type="button"
                    onClick={handleCutCake}
                    className="min-h-[48px] w-full sm:w-auto px-8 py-3 rounded-full bg-gradient-to-r from-[#3D2445] via-[#5F3C6B] to-[#3D2445] text-[#FFFAFC] border-2 border-[#E8CA87] shadow-[0_10px_28px_rgba(40,15,48,0.45)] inline-flex items-center justify-center gap-2.5 text-base font-semibold hover:scale-[1.03] active:scale-[0.98] transition-transform cursor-pointer"
                  >
                    <CakeSlice className="w-5 h-5 text-[#E8CA87]" />
                    <span>
                      {isCut ? 'Celebrate Again 🎂' : birthdayConfig.cake.cutCakeButton}
                    </span>
                  </button>

                  {/* Optional Persistent Wish Input (Firestore) */}
                  <form onSubmit={handleSaveWish} className="pt-2 space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        maxLength={500}
                        value={wishInput}
                        onChange={(e) => setWishInput(e.target.value)}
                        placeholder="Write a secret wish to keep in your vault..."
                        className="flex-1 min-w-0 rounded-full bg-[#FFFAFC]/92 text-[#49354F] placeholder:text-[#49354F]/50 px-4 py-2.5 text-xs sm:text-sm border border-[#E8CA87]/70 focus:outline-none focus:ring-2 focus:ring-[#E8CA87]"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2.5 rounded-full bg-[#E8CA87] text-[#49354F] text-xs sm:text-sm font-semibold hover:bg-[#F3D89B] transition-colors shrink-0 cursor-pointer"
                      >
                        {user ? 'Save' : 'Sign in & Save'}
                      </button>
                    </div>
                    {wishSavedNotice && (
                      <p className="text-xs text-[#E8CA87] font-medium">
                        Your wish has been saved safely in your Keepsake Vault ♡
                      </p>
                    )}
                  </form>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* PART 2: SECRET GIFT BOX */}
        <div className="text-center">
          <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#FFFAFC]">
            {birthdayConfig.secretGift.heading} ♡
          </h2>
          <div className="mt-2 flex items-center justify-center gap-3 text-[#F7DCE8]">
            <span className="h-px w-8 bg-[#E8CA87]/70" />
            <p className="font-bengali text-base sm:text-lg">
              {birthdayConfig.secretGift.subtitle}
            </p>
            <span className="h-px w-8 bg-[#E8CA87]/70" />
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Left Teddy */}
            <div className="hidden md:flex md:col-span-3 justify-center">
              <div className="rounded-3xl p-1.5 bg-gradient-to-br from-[#E8CA87]/70 to-[#F7DCE8]/60 shadow-xl">
                <SafeImage
                  src={birthdayConfig.artwork.teddyHeart}
                  alt="Cute teddy bear holding a heart"
                  fallbackLabel="For Mawa"
                  className="w-44 h-44 rounded-[1.3rem] object-cover"
                />
              </div>
            </div>

            {/* Center Gift Box */}
            <div className="md:col-span-5 flex flex-col items-center">
              <motion.div
                animate={
                  isGiftOpen
                    ? { scale: [1, 1.05, 1], rotate: [0, -2, 2, 0] }
                    : { y: [0, -6, 0] }
                }
                transition={{
                  duration: isGiftOpen ? 0.6 : 4,
                  repeat: isGiftOpen ? 0 : Infinity,
                }}
                className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-3xl p-1.5 bg-gradient-to-br from-[#E8CA87] via-[#F7DCE8] to-[#D6A0B5] shadow-[0_18px_45px_rgba(40,15,48,0.5)]"
              >
                <SafeImage
                  src={birthdayConfig.artwork.secretGiftBox}
                  alt="Purple starry gift box with golden ribbon"
                  fallbackLabel="Birthday Surprise"
                  className="w-full h-full rounded-[1.3rem] object-cover"
                />
                {isGiftOpen && (
                  <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-[#E8CA87] text-[#49354F] flex items-center justify-center shadow-lg">
                    <Sparkles className="w-5 h-5" />
                  </div>
                )}
              </motion.div>

              <button
                type="button"
                onClick={handleOpenGift}
                className="mt-6 min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-[#49354F] via-[#6B4477] to-[#49354F] text-[#FFFAFC] border-2 border-[#E8CA87] shadow-[0_10px_28px_rgba(35,15,42,0.5)] inline-flex items-center gap-2.5 text-sm sm:text-base font-medium hover:scale-[1.03] active:scale-[0.98] transition-transform cursor-pointer"
              >
                <Gift className="w-5 h-5 text-[#E8CA87]" />
                <span>
                  {isGiftOpen
                    ? birthdayConfig.secretGift.openedButtonText
                    : birthdayConfig.secretGift.buttonText}
                </span>
              </button>
            </div>

            {/* Right Hidden Message Card */}
            <div className="md:col-span-4">
              <AnimatePresence mode="wait">
                {isGiftOpen ? (
                  <motion.div
                    key="revealed"
                    initial={{ opacity: 0, scale: 0.9, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="rounded-3xl bg-[#FFFDF9] text-[#49354F] border-2 border-[#E8CA87] p-6 shadow-2xl text-center"
                  >
                    <Sparkles className="w-6 h-6 text-[#D6A0B5] mx-auto mb-2" />
                    <p className="font-bengali text-base sm:text-lg font-medium leading-relaxed">
                      {birthdayConfig.secretGift.message} ♡
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="locked"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="rounded-3xl bg-[#FFFAFC]/10 border border-[#E8CA87]/40 p-6 text-center backdrop-blur-sm"
                  >
                    <Gift className="w-7 h-7 text-[#E8CA87] mx-auto mb-2 opacity-80" />
                    <p className="font-bengali text-sm text-[#F7DCE8]">
                      গোপন বার্তাটি দেখতে উপহারের বক্সটি খোলো ♡
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
