import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Zap, Shield, Server, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface PlatformSectionProps {
  className?: string;
}

const features = [
  { icon: Zap, label: 'Raw Spreads', desc: 'From 0.0 pips' },
  { icon: Shield, label: 'Risk Engine', desc: 'Real-time monitoring' },
  { icon: Server, label: 'MT5 Platform', desc: 'Industry standard' },
  { icon: Clock, label: 'Fast Execution', desc: '< 10ms latency' },
];

const PlatformSection = ({ className = '' }: PlatformSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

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
      scrollTl.fromTo(
        headlineRef.current,
        { y: '-10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        cardRef.current,
        { x: '60vw', rotateY: 28, opacity: 0 },
        { x: 0, rotateY: 0, opacity: 1, ease: 'power2.out' },
        0.05
      );

      scrollTl.fromTo(
        featuresRef.current,
        { y: '4vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.2
      );

      // SETTLE (30-70%): Static

      // EXIT (70-100%)
      scrollTl.fromTo(
        cardRef.current,
        { y: 0, scale: 1, opacity: 1 },
        { y: '18vh', scale: 0.92, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        headlineRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );

      scrollTl.fromTo(
        featuresRef.current,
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
      id="platform"
      className={`section-pinned bg-[#0B0B0D] ${className}`}
    >
      <div className="relative w-full h-full flex flex-col items-center justify-center perspective-container">
        {/* Headline */}
        <div
          ref={headlineRef}
          className="absolute top-[10%] left-0 right-0 text-center px-4 opacity-0"
        >
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white uppercase tracking-tight">
            Built For <span className="text-gradient-gold">Speed</span>
          </h2>
          <p className="text-base md:text-lg text-[#A6A6AA] mt-4 max-w-xl mx-auto">
            MT5. Real-time risk. Raw spreads. Professional-grade infrastructure.
          </p>
        </div>

        {/* Platform Card */}
        <div
          ref={cardRef}
          className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[90vw] md:w-[74vw] lg:w-[65vw] opacity-0"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="relative rounded-2xl overflow-hidden animate-float">
            <img
              src="/platform_card.jpg"
              alt="Trading Platform"
              className="w-full h-auto object-cover"
            />

            {/* Risk Engine Badge */}
            <div className="absolute top-4 left-4 md:top-6 md:left-6">
              <div className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-[#F2C94C]/20 backdrop-blur-sm rounded-lg border border-[#F2C94C]/40">
                <Shield size={16} className="text-[#F2C94C]" />
                <span className="text-[#F2C94C] font-mono text-xs md:text-sm uppercase tracking-wider">
                  Risk Engine Active
                </span>
              </div>
            </div>

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/60 via-transparent to-transparent" />
          </div>
        </div>

        {/* Feature Grid */}
        <div
          ref={featuresRef}
          className="absolute bottom-[8%] left-0 right-0 flex justify-center gap-3 md:gap-6 px-4 flex-wrap opacity-0"
        >
          {features.map((feature, i) => (
            <div
              key={i}
              className="flex items-center gap-2 md:gap-3 px-3 md:px-5 py-2 md:py-3 bg-white/5 rounded-xl border border-white/10 hover:border-[#F2C94C]/30 transition-colors"
            >
              <feature.icon size={18} className="text-[#F2C94C]" />
              <div>
                <div className="text-white font-medium text-xs md:text-sm">
                  {feature.label}
                </div>
                <div className="text-[#A6A6AA] text-[10px] md:text-xs">
                  {feature.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlatformSection;
