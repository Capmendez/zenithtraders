import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface TierStackSectionProps {
  className?: string;
}

const tiers = [
  { name: 'BRONZE', size: '$5K', price: 34, color: '#CD7F32' },
  { name: 'SILVER', size: '$10K', price: 59, color: '#C0C0C0' },
  { name: 'GOLD', size: '$15K', price: 79, color: '#F2C94C' },
  { name: 'PLATINUM', size: '$25K', price: 130, color: '#E5E4E2' },
  { name: 'DIAMOND', size: '$50K', price: 229, color: '#B9F2FF' },
  { name: 'ELITE', size: '$100K', price: 450, color: '#FFD700' },
  { name: 'TITAN', size: '$200K', price: 899, color: '#FF6B35' },
];

const TierStackSection = ({ className = '' }: TierStackSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0-30%)
      // Headline entrance
      scrollTl.fromTo(
        headlineRef.current,
        { y: '-10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );

      // Stack container scale
      scrollTl.fromTo(
        stackRef.current,
        { scale: 0.86 },
        { scale: 1, ease: 'none' },
        0
      );

      // Tier cards staggered entrance
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        scrollTl.fromTo(
          card,
          { y: '60vh', rotateX: 55, opacity: 0 },
          { y: 0, rotateX: 0, opacity: 1, ease: 'power2.out' },
          i * 0.03
        );
      });

      // SETTLE (30-70%): Static - cards hold position

      // EXIT (70-100%)
      scrollTl.fromTo(
        stackRef.current,
        { y: 0, scale: 1, opacity: 1 },
        { y: '-18vh', scale: 0.92, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        headlineRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="tier-stack"
      className={`section-pinned bg-[#0B0B0D] ${className}`}
    >
      <div className="relative w-full h-full flex flex-col items-center justify-center perspective-container">
        {/* Headline */}
        <div
          ref={headlineRef}
          className="absolute top-[10%] left-0 right-0 text-center px-4 opacity-0"
        >
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white uppercase tracking-tight">
            Choose Your{' '}
            <span className="text-gradient-gold">Evaluation</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#A6A6AA] mt-3 max-w-xl mx-auto">
            Pick a tier. Pass the rules. Trade funded.
          </p>
        </div>

        {/* Tier Stack */}
        <div
          ref={stackRef}
          className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[90vw] md:w-[62vw] lg:w-[55vw]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="flex flex-col items-center gap-[-20px]">
            {tiers.map((tier, index) => (
              <div
                key={tier.name}
                ref={(el) => { cardRefs.current[index] = el; }}
                className="tier-card w-full py-3 md:py-4 px-4 md:px-6 flex items-center justify-between opacity-0"
                style={{
                  marginTop: index > 0 ? '-20px' : 0,
                  zIndex: tiers.length - index,
                  borderLeft: `3px solid ${tier.color}`,
                }}
              >
                <div className="flex items-center gap-3 md:gap-6">
                  <span
                    className="font-heading font-bold text-sm md:text-lg uppercase"
                    style={{ color: tier.color }}
                  >
                    {tier.name}
                  </span>
                  <span className="text-white/60 text-xs md:text-sm font-mono">
                    {tier.size}
                  </span>
                </div>
                <div className="flex items-center gap-4 md:gap-8">
                  <span className="text-[#F2C94C] font-heading font-bold text-base md:text-xl">
                    ${tier.price}
                  </span>
                  <button className="hidden sm:block px-3 md:px-4 py-1.5 md:py-2 bg-[#F2C94C]/10 border border-[#F2C94C]/30 rounded-lg text-[#F2C94C] text-xs md:text-sm font-medium hover:bg-[#F2C94C]/20 transition-colors">
                    Select
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rules Preview */}
        <div className="absolute bottom-[8%] left-0 right-0 flex justify-center gap-4 md:gap-8 px-4 flex-wrap">
          {['10% Target', '10% Max DD', '80/20 Split'].map((rule, i) => (
            <div
              key={i}
              className="px-3 md:px-4 py-1.5 md:py-2 bg-white/5 rounded-full border border-white/10"
            >
              <span className="text-xs md:text-sm text-[#A6A6AA] font-mono">
                {rule}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TierStackSection;
