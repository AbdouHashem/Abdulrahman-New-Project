import { ArrowDownRight, ArrowUpRight, User } from 'lucide-react';
import { useState } from 'react';
import { FOUNDATION_HIGHLIGHTS, HERO_PORTRAIT_SRC } from '../data/portfolioData';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="relative pt-10 pb-16 lg:pt-16 lg:pb-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* 2-Column Hero Split with matched heights */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:py-4">
            <div>
              <p className="text-sm font-medium tracking-[0.01em] text-[#6FB7BE]">
                Product Designer &amp; Product Builder · 4+ Years Experience
              </p>

              <h1
                className="font-display mt-5 text-[clamp(2.25rem,4.3vw,3.65rem)] font-bold leading-[1.08] tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                Turning complex problems into intuitive digital experiences.
              </h1>

              <p className="mt-6 max-w-[60ch] text-base leading-[1.68] text-[#B8C4C5] sm:text-[17px]">
                I&apos;m a Product Designer with 4+ years of experience turning complex problems into
                intuitive digital experiences. With a background in Mathematics and Computer Science,
                I bring analytical thinking and a user-centered mindset to every project.
              </p>

              <p className="mt-4 max-w-[60ch] text-base leading-[1.68] text-[#96A5A6]">
                Beyond design, I enjoy teaching, exploring emerging technologies, and experimenting
                with AI to turn ideas into working products.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#1A4D52] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#24676E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E9BA4]"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#about"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#D3DDDD] transition-colors duration-150 hover:text-white underline-offset-4 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B7A82] rounded-sm"
              >
                <span>Background &amp; Approach</span>
                <ArrowUpRight className="h-4 w-4 text-[#6FB7BE]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Atmospheric Dark-Teal Studio Portrait Frame */}
          <div className="lg:col-span-5">
            <div className="hero-portrait-glow relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-2xl border border-white/10 px-6 pt-8 lg:min-h-[460px]">
              {/* Subtle internal grid lines matching the reference card aesthetic */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }}
              />

              {/* Index & Subtle Caption */}
              <div className="relative z-10 mb-auto flex items-center justify-between text-xs text-[#9AB0B2]">
                <span className="font-mono-tabular font-medium text-white/85">00</span>
                <span>Mathematics · CS · Product Design</span>
              </div>

              {/* User Portrait */}
              {!imageError ? (
                <div className="relative z-10 mt-4 flex flex-1 items-end justify-center overflow-hidden">
                  <img
                    src={HERO_PORTRAIT_SRC}
                    alt="Portrait of A. M. Hashem, Product Designer and Builder"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full max-h-[390px] w-auto object-contain object-bottom drop-shadow-[0_24px_36px_rgba(0,0,0,0.65)] lg:max-h-[420px]"
                  />
                </div>
              ) : (
                <div className="relative z-10 my-auto flex flex-col items-center justify-center py-16 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#6FB7BE]">
                    <User className="h-8 w-8" />
                  </div>
                  <p className="mt-4 font-display text-lg font-semibold text-white">A. M. Hashem</p>
                  <p className="mt-1 text-sm text-[#96A5A6]">Product Designer &amp; Builder</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Foundation Strip below Hero Split */}
        <div className="mt-12 grid grid-cols-1 border-y border-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {FOUNDATION_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.index}
              className={`py-6 ${
                idx !== 0 ? 'border-t border-white/10 sm:border-t-0' : ''
              } ${idx % 2 === 1 ? 'sm:border-l sm:border-white/10 sm:pl-6' : ''} ${
                idx >= 2 ? 'sm:border-t sm:border-white/10 lg:border-t-0' : ''
              } ${idx > 0 ? 'lg:border-l lg:border-white/10 lg:pl-6' : ''} lg:pr-6`}
            >
              <span className="font-mono-tabular text-xs font-medium text-[#6FB7BE]">
                {item.index}
              </span>
              <h2 className="font-display mt-2 text-base font-semibold tracking-tight text-white">
                {item.label}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#95A4A5]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
