import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, TrendingUp, Shield, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface TierSpotlightSectionProps {
  className?: string;
}

const features = [
  { icon: TrendingUp, label: '10% Profit Target' },
  { icon: Shield, label: '10% Max Drawdown' },
  { icon: Clock, label: 'Biweekly Payouts' },
];

const TierSpotlightSection = ({ className = '' }: TierSpotlightSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0-30%)
      scrollTl.fromTo(
        headlineRef.current,
        { y: '-8vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        cardRef.current,
        { x: '60vw', rotateY: 35, opacity: 0 },
        { x: 0, rotateY: 0, opacity: 1, ease: 'power2.out' },
        0.05
      );

      scrollTl.fromTo(
        glowRef.current,
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 0.25, ease: 'none' },
        0.1
      );

      // SETTLE (30-70%): Static

      // EXIT (70-100%)
      scrollTl.fromTo(
        cardRef.current,
        { x: 0, rotateY: 0, opacity: 1 },
        { x: '-55vw', rotateY: -28, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        headlineRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );

      scrollTl.fromTo(
        glowRef.current,
        { opacity: 0.25 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="tier-spotlight"
      className={`section-pinned bg-[#0B0B0D] ${className}`}
    >
      <div className="relative w-full h-full flex flex-col items-center justify-center perspective-container">
        {/* Gold Glow */}
        <div
          ref={glowRef}
          className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[30vh] rounded-full opacity-0"
          style={{
            background:
              'radial-gradient(ellipse, rgba(242, 201, 76, 0.5) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />

        {/* Headline */}
        <div
          ref={headlineRef}
          className="absolute top-[10%] left-0 right-0 text-center px-4 opacity-0"
        >
          <span className="font-mono text-xs md:text-sm text-[#F2C94C] uppercase tracking-[0.2em] mb-2 block">
            Recommended Tier
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight">
            Diamond <span className="text-gradient-gold">$50K</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A6A6AA] mt-3 max-w-lg mx-auto">
            A $50K account built for serious traders. The perfect balance of
            opportunity and risk management.
          </p>
        </div>

        {/* Featured Card */}
        <div
          ref={cardRef}
          className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 w-[90vw] md:w-[70vw] lg:w-[60vw] opacity-0"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="relative rounded-2xl overflow-hidden">
            <img
              src="/featured_tier_card.jpg"
              alt="Diamond Tier"
              className="w-full h-auto object-cover"
            />

            {/* Overlay Content */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/60 to-transparent flex flex-col justify-end p-6 md:p-10">
              <div className="flex items-end justify-between">
                <div>
                  <span className="font-mono text-xs text-[#B9F2FF] uppercase tracking-wider">
                    Diamond Tier
                  </span>
                  <div className="font-heading font-black text-4xl md:text-6xl text-white mt-1">
                    $50,000
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[#F2C94C] font-bold text-xl md:text-2xl">
                      $229
                    </span>
                    <span className="text-[#A6A6AA] text-sm">one-time fee</span>
                  </div>
                </div>

                <button className="btn-gold hidden md:flex items-center gap-2">
                  Get Started
                  <Check size={18} />
                </button>
              </div>

              {/* Features */}
              <div className="flex flex-wrap gap-3 mt-6">
                {features.map((feature, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 px-3 py-2 bg-white/10 backdrop-blur-sm rounded-lg"
                  >
                    <feature.icon size={16} className="text-[#F2C94C]" />
                    <span className="text-xs md:text-sm text-white">
                      {feature.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile CTA */}
        <button className="md:hidden absolute bottom-[10%] btn-gold flex items-center gap-2">
          Get Started
          <Check size={18} />
        </button>
      </div>
    </section>
  );
};

export default TierSpotlightSection;
