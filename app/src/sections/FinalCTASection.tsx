import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Mail, MessageCircle, Twitter } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FinalCTASectionProps {
  className?: string;
}

const FinalCTASection = ({ className = '' }: FinalCTASectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Headline animation
      gsap.fromTo(
        headlineRef.current,
        { y: '6vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 0.4,
          },
        }
      );

      // CTA animation
      gsap.fromTo(
        ctaRef.current,
        { scale: 0.92, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'top 45%',
            scrub: 0.4,
          },
        }
      );

      // Footer animation
      gsap.fromTo(
        footerRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            end: 'top 70%',
            scrub: 0.4,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToTiers = () => {
    const element = document.getElementById('tier-stack');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToRules = () => {
    const element = document.getElementById('all-tiers');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="final-cta"
      className={`relative bg-[#0B0B0D] ${className}`}
    >
      {/* CTA Content */}
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-20">
        <div ref={headlineRef} className="text-center opacity-0">
          <h2 className="font-heading font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white uppercase tracking-tight">
            Start Your{' '}
            <span className="text-gradient-gold">Evaluation</span>
          </h2>
          <p className="text-base md:text-lg text-[#A6A6AA] mt-6 max-w-lg mx-auto">
            Create an account. Choose a tier. Trade within the rules. Get funded.
          </p>
        </div>

        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center gap-4 mt-10 opacity-0"
        >
          <button
            onClick={scrollToTiers}
            className="btn-gold flex items-center gap-2 text-base md:text-lg px-8 py-4"
          >
            Start Evaluation
            <ArrowRight size={20} />
          </button>
          <button
            onClick={scrollToRules}
            className="px-8 py-4 border border-white/20 rounded-xl text-white font-medium hover:bg-white/5 transition-colors"
          >
            View Rules
          </button>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-6 mt-16">
          {['SSL Secured', 'MT5 Verified', 'Instant Setup'].map((badge, i) => (
            <div
              key={i}
              className="flex items-center gap-2 text-[#A6A6AA] text-sm"
            >
              <div className="w-2 h-2 rounded-full bg-[#F2C94C]" />
              {badge}
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer
        ref={footerRef}
        className="border-t border-white/5 bg-[#0B0B0D]/50 backdrop-blur-sm opacity-0"
      >
        <div className="w-full px-6 lg:px-12 py-12">
          <div className="grid md:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="font-heading font-black text-2xl text-white mb-4">
                ZENITH
              </div>
              <p className="text-[#A6A6AA] text-sm max-w-sm">
                Premium proprietary trading firm. Automated risk management.
                Instant funding for serious traders worldwide.
              </p>
              <div className="flex items-center gap-4 mt-6">
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-[#A6A6AA] hover:text-[#F2C94C] hover:bg-white/10 transition-colors"
                >
                  <Twitter size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-[#A6A6AA] hover:text-[#F2C94C] hover:bg-white/10 transition-colors"
                >
                  <MessageCircle size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-[#A6A6AA] hover:text-[#F2C94C] hover:bg-white/10 transition-colors"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <div className="font-mono text-xs text-[#A6A6AA] uppercase tracking-wider mb-4">
                Quick Links
              </div>
              <ul className="space-y-3">
                {['Evaluation Tiers', 'Trading Rules', 'Platform', 'FAQ'].map(
                  (link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-white/70 hover:text-[#F2C94C] transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <div className="font-mono text-xs text-[#A6A6AA] uppercase tracking-wider mb-4">
                Legal
              </div>
              <ul className="space-y-3">
                {['Terms & Conditions', 'Privacy Policy', 'Risk Disclosure', 'Refund Policy'].map(
                  (link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-white/70 hover:text-[#F2C94C] transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-[#A6A6AA] text-xs">
              © 2024 Zenith Traders. All rights reserved.
            </div>
            <div className="text-[#A6A6AA] text-xs text-center md:text-right max-w-md">
              Trading involves substantial risk. Past performance is not
              indicative of future results. Please read our risk disclosure
              carefully.
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default FinalCTASection;
