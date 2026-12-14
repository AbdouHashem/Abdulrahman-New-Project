import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { PORTFOLIO_EMAIL } from '../data/portfolioData';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setSenderEmail('');
    setMessage('');
  };

  return (
    <footer id="contact" className="border-t border-white/8 pt-16 pb-10 lg:pt-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Invitation */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#6FB7BE]">Contact</p>
            <h2
              className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Let&apos;s build something clear, thoughtful, and useful.
            </h2>
            <p className="mt-4 max-w-[50ch] text-base leading-[1.68] text-[#9EACAC]">
              Open to product design roles, B2B/SaaS architecture consulting, teaching workshops, and
              AI-driven product collaborations.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PORTFOLIO_EMAIL}`}
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#1A4D52] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#24676E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E9BA4]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{PORTFOLIO_EMAIL}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/12 bg-white/5 px-4 py-2.5 text-xs font-medium text-[#D3DDDD] transition-colors duration-150 hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E9BA4]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#6FB7BE]" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Clean Project Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/10 bg-[#0D1112] p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center">
                  <p className="font-display text-xl font-semibold text-white">
                    Message drafted for {PORTFOLIO_EMAIL}
                  </p>
                  <p className="mt-2 text-sm text-[#9AA8A9]">
                    Thank you for reaching out. You can also send directly via your email client
                    using the address on the left.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 inline-flex min-h-[40px] items-center rounded-lg border border-white/12 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/5"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#CBD5D6]">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#0A0D0E] px-3.5 py-2.5 text-sm text-white placeholder-[#627172] focus:border-[#3E9BA4] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#CBD5D6]">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#0A0D0E] px-3.5 py-2.5 text-sm text-white placeholder-[#627172] focus:border-[#3E9BA4] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-[#CBD5D6]">
                      Project or Inquiry
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me a bit about the product, timeline, or idea..."
                      className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#0A0D0E] px-3.5 py-2.5 text-sm text-white placeholder-[#627172] focus:border-[#3E9BA4] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#1A4D52] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#24676E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E9BA4]"
                  >
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Minimal Footer */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/8 pt-8 text-xs text-[#7D8C8D] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} A. M. Hashem · Product Designer &amp; Product Builder</p>
          <div className="flex items-center gap-6">
            <a href="#top" className="transition-colors hover:text-white">
              Back to top
            </a>
            <a href="#projects" className="transition-colors hover:text-white">
              Projects
            </a>
            <a href="#about" className="transition-colors hover:text-white">
              About
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
