import { motion } from 'motion/react';
import { CloudLightning, Heart, Infinity as InfinityIcon, Sparkles, Users } from 'lucide-react';
import { birthdayConfig, TimelineChapter } from '../config/birthdayConfig';

function ChapterMotif({ motif }: { motif: TimelineChapter['motif'] }) {
  if (motif === 'bond') return <Users className="w-6 h-6 text-[#49354F]" />;
  if (motif === 'storm') return <CloudLightning className="w-6 h-6 text-[#49354F]" />;
  if (motif === 'peace') return <Sparkles className="w-6 h-6 text-[#49354F]" />;
  return <InfinityIcon className="w-6 h-6 text-[#49354F]" />;
}

export function StoryTimelineSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#E8DDF8] via-[#F7DCE8]/70 to-[#E8DDF8] py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="h-px w-10 bg-[#D6A0B5]" />
            <Heart className="w-4 h-4 text-[#49354F]" />
            <span className="h-px w-10 bg-[#D6A0B5]" />
          </div>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#49354F]">
            {birthdayConfig.story.heading}
          </h2>
          <p className="mt-2 font-bengali text-base sm:text-lg text-[#49354F]/85">
            {birthdayConfig.story.subtitle}
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Center line on md+, left rail on mobile */}
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#E8CA87] via-[#D6A0B5] to-[#E8CA87]"
          />

          <div className="space-y-8 sm:space-y-10">
            {birthdayConfig.story.chapters.map((chapter, index) => {
              const isLeft = index % 2 === 0;
              return (
                <motion.div
                  key={chapter.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  className={`relative flex items-start md:items-center ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Glowing Heart Node */}
                  <div
                    aria-hidden="true"
                    className="absolute left-5 md:left-1/2 -translate-x-1/2 top-5 md:top-1/2 md:-translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#FFFAFC] border-2 border-[#E8CA87] shadow-[0_0_16px_rgba(214,160,181,0.75)] flex items-center justify-center"
                  >
                    <Heart className="w-3.5 h-3.5 text-[#D6A0B5] fill-[#D6A0B5]" />
                  </div>

                  {/* Card */}
                  <div
                    className={`ml-12 md:ml-0 w-full md:w-[calc(50%-2.25rem)] rounded-3xl bg-[#FFFAFC]/88 backdrop-blur-md border border-[#D6A0B5]/45 p-5 sm:p-6 shadow-[0_10px_28px_rgba(73,53,79,0.1)] flex items-start gap-4 ${
                      isLeft ? 'md:mr-auto' : 'md:ml-auto'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F7DCE8] to-[#E8DDF8] border border-[#E8CA87]/60 flex items-center justify-center shrink-0 shadow-sm">
                      <ChapterMotif motif={chapter.motif} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-serif-display text-xl font-bold text-[#49354F] leading-snug">
                        {chapter.title}
                      </h3>
                      <p className="font-bengali text-xs font-semibold text-[#8A5A7E] mb-2">
                        {chapter.bengaliTitle}
                      </p>
                      <p className="font-bengali text-sm sm:text-[15px] text-[#49354F]/90 leading-relaxed">
                        {chapter.body}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Divider */}
        <div className="mt-12 flex items-center justify-center gap-3 text-[#49354F]/85">
          <span className="h-px w-12 sm:w-20 bg-[#D6A0B5]" />
          <p className="font-serif-display italic text-lg sm:text-xl font-semibold">
            {birthdayConfig.story.footerDivider}
          </p>
          <span className="h-px w-12 sm:w-20 bg-[#D6A0B5]" />
        </div>
      </div>
    </section>
  );
}
