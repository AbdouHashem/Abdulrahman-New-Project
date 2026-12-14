import { CAREER_PILLARS } from '../data/portfolioData';

export function AboutCareerSection() {
  return (
    <section id="about" className="border-t border-white/8 py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#6FB7BE]">Career &amp; Background</p>
            <h2
              className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Analytical depth meets human-centered craft.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-[1.7] text-[#B2C0C1]">
              <p>
                With a background in Mathematics and Computer Science, I bring analytical thinking
                and a user-centered mindset to every project.
              </p>
              <p>
                I&apos;ve worked across different industries, collaborating with teams to transform
                business requirements and user needs into meaningful products.
              </p>
              <p>
                Beyond design, I enjoy teaching, exploring emerging technologies, and experimenting
                with AI to turn ideas into working products.
              </p>
            </div>
          </div>

          {/* Right 3-Pillar Breakdown */}
          <div id="approach" className="lg:col-span-7">
            <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0D1112]/80">
              {CAREER_PILLARS.map((pillar) => (
                <div key={pillar.index} className="p-6 sm:p-8">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono-tabular text-sm font-medium text-[#6FB7BE]">
                      {pillar.index}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#8B9B9C]">{pillar.subtitle}</p>
                      <p className="mt-3 text-sm leading-[1.68] text-[#B3C0C1]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
