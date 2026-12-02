import { useEffect, useState } from 'react';
import {
  Camera,
  Gift,
  Heart,
  Home,
  LogIn,
  LogOut,
  MoonStar,
  Music,
  Sparkles,
  User as UserIcon,
  X,
} from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';
import { useMusic } from '../context/MusicContext';
import { useAuthProgress } from '../context/AuthProgressContext';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'memories', label: 'Memories', icon: Camera },
  { id: 'surprise', label: 'Surprise', icon: Sparkles },
  { id: 'dua', label: 'Dua', icon: MoonStar },
  { id: 'love', label: 'Love', icon: Heart },
];

export function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [accountOpen, setAccountOpen] = useState(false);
  const { isPlaying, togglePlay } = useMusic();
  const { user, signInWithGoogle, signOut, signingIn, authError, wishes, deleteWishNote } =
    useAuthProgress();

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    const observed = new Set<HTMLElement>();
    const attachSections = () => {
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && !observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      }
    };

    attachSections();

    let mutationObserver: MutationObserver | undefined;
    if (observed.size < NAV_ITEMS.length && typeof MutationObserver !== 'undefined') {
      mutationObserver = new MutationObserver(() => {
        attachSections();
        if (observed.size === NAV_ITEMS.length) {
          mutationObserver?.disconnect();
        }
      });
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      mutationObserver?.disconnect();
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveId(id);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#3A2442]/92 backdrop-blur-md border-b border-[#E8CA87]/25 shadow-[0_4px_24px_rgba(73,53,79,0.28)]">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-6">
          {/* Left Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="flex items-center gap-2 text-[#FFFAFC] whitespace-nowrap shrink-0 group"
          >
            <span className="w-7 h-7 rounded-lg bg-[#E8CA87]/15 border border-[#E8CA87]/50 flex items-center justify-center text-[#E8CA87] group-hover:scale-105 transition-transform">
              <Gift className="w-4 h-4" />
            </span>
            <span className="font-serif-display text-sm sm:text-base font-semibold tracking-wide hidden sm:inline">
              {birthdayConfig.siteTitle}
            </span>
          </a>

          {/* Center Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="flex items-center gap-0.5 sm:gap-4 overflow-x-auto no-scrollbar"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-1.5 sm:px-2.5 py-1.5 flex flex-col sm:flex-row items-center gap-0.5 sm:gap-1.5 text-[10px] sm:text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#FFFAFC]'
                      : 'text-[#F7DCE8]/70 hover:text-[#FFFAFC]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-1.5 right-1.5 h-0.5 rounded-full bg-[#E8CA87]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Music Toggle & Google Account */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              aria-label="Open wishes and account"
              className="h-9 px-2.5 rounded-full bg-[#F7DCE8]/12 border border-[#E8CA87]/40 text-[#FFFAFC] text-xs font-medium flex items-center gap-1.5 hover:bg-[#F7DCE8]/20 transition-colors cursor-pointer"
            >
              {user?.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || 'Account'}
                  className="w-5 h-5 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <UserIcon className="w-3.5 h-3.5 text-[#E8CA87]" />
              )}
              <span className="hidden md:inline whitespace-nowrap">
                {user ? user.displayName?.split(' ')[0] || 'Saved' : 'Save Wishes'}
              </span>
            </button>

            <button
              type="button"
              data-music-toggle="true"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause Nasheed' : 'Play Nasheed'}
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                isPlaying
                  ? 'bg-[#D6A0B5]/30 border-[#E8CA87] text-[#FFFAFC] shadow-[0_0_12px_rgba(232,202,135,0.45)]'
                  : 'bg-[#F7DCE8]/10 border-[#E8CA87]/40 text-[#F7DCE8] hover:bg-[#F7DCE8]/20'
              }`}
            >
              <Music className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Account & Saved Wishes Modal */}
      {accountOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Birthday Wishes Vault"
        >
          <div className="w-full max-w-md rounded-3xl bg-[#FFFAFC] text-[#49354F] border border-[#D6A0B5]/50 shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-[#49354F] to-[#63436B] px-6 py-4 flex items-center justify-between text-[#FFFAFC]">
              <div>
                <h3 className="font-serif-display text-xl font-semibold">
                  Mawa&apos;s Keepsake Vault
                </h3>
                <p className="text-xs text-[#F7DCE8]/85">
                  Save your opened letters, cake wishes &amp; reflections
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAccountOpen(false)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              {authError && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-800">
                  {authError}
                </div>
              )}

              {!user ? (
                <div className="text-center space-y-4 py-2">
                  <p className="text-sm text-[#49354F]/85 leading-relaxed">
                    Sign in with Google to save your birthday wishes, opened envelopes, and favourite memories securely across visits.
                  </p>
                  <button
                    type="button"
                    disabled={signingIn}
                    onClick={() => void signInWithGoogle()}
                    className="w-full min-h-[44px] rounded-full bg-[#49354F] text-[#FFFAFC] font-medium text-sm flex items-center justify-center gap-2 hover:bg-[#5B4063] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <LogIn className="w-4 h-4 text-[#E8CA87]" />
                    <span>{signingIn ? 'Signing in...' : 'Sign in with Google'}</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#F7DCE8]/45 border border-[#D6A0B5]/35 p-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      {user.photoURL ? (
                        <img
                          src={user.photoURL}
                          alt={user.displayName || 'User'}
                          className="w-10 h-10 rounded-full object-cover border border-[#D6A0B5]"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-[#49354F] text-[#FFFAFC] flex items-center justify-center font-semibold">
                          {(user.displayName || 'M')[0]}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-semibold truncate">
                          {user.displayName || 'Jannatul Mawa Bushra'}
                        </p>
                        <p className="text-xs text-[#49354F]/70">
                          Synced to your personal vault
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => void signOut()}
                      className="px-3 py-1.5 rounded-full border border-[#49354F]/25 text-xs font-medium hover:bg-[#49354F]/10 flex items-center gap-1.5 cursor-pointer shrink-0"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold mb-2">
                      Your Saved Wishes &amp; Notes ({wishes.length})
                    </h4>
                    {wishes.length === 0 ? (
                      <p className="text-xs text-[#49354F]/70 rounded-2xl bg-[#E8DDF8]/35 p-4 text-center">
                        No wishes saved yet. Make a wish on the birthday cake below to save one here!
                      </p>
                    ) : (
                      <ul className="space-y-2">
                        {wishes.map((w) => (
                          <li
                            key={w.id}
                            className="rounded-2xl bg-[#FFFAFC] border border-[#D6A0B5]/40 p-3 flex items-start justify-between gap-3"
                          >
                            <p className="text-sm leading-relaxed text-[#49354F]">
                              {w.wishText}
                            </p>
                            <button
                              type="button"
                              onClick={() => void deleteWishNote(w.id)}
                              aria-label="Delete wish"
                              className="text-xs text-[#49354F]/50 hover:text-rose-600 shrink-0 px-1.5 py-1 cursor-pointer"
                            >
                              Remove
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
