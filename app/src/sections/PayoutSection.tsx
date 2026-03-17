import { useRef, useLayoutEffect, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Wallet, Calendar, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface PayoutSectionProps {
  className?: string;
}

const PayoutSection = ({ className = '' }: PayoutSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const graphicRef = useRef<HTMLDivElement>(null);
  const label80Ref = useRef<HTMLDivElement>(null);
  const [animatedValue, setAnimatedValue] = useState(0);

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
        graphicRef.current,
        { y: '70vh', scale: 0.78, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, ease: 'power2.out' },
        0.05
      );

      scrollTl.fromTo(
        label80Ref.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'back.out(1.6)' },
        0.2
      );

      // SETTLE (30-70%): Static

      // EXIT (70-100%)
      scrollTl.fromTo(
        graphicRef.current,
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0, ease: 'power2.in' },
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

  // Animate the 80% counter
  useEffect(() => {
    const duration = 2000;
    const startTime = Date.now();
    const endValue = 80;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedValue(Math.round(eased * endValue));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animate();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="payout"
      className={`section-pinned bg-[#0B0B0D] ${className}`}
    >
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        {/* Headline */}
        <div
          ref={headlineRef}
          className="absolute top-[10%] left-0 right-0 text-center px-4 opacity-0"
        >
          <h2 className="font-heading font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white uppercase tracking-tight">
            You Earn{' '}
            <span className="text-gradient-gold">{animatedValue}%</span>
          </h2>
          <p className="text-base md:text-lg text-[#A6A6AA] mt-4 max-w-xl mx-auto">
            Biweekly payouts. No hidden fees. Keep the majority of your profits.
          </p>
        </div>

        {/* Split Graphic */}
        <div
          ref={graphicRef}
          className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[90vw] md:w-[72vw] lg:w-[60vw] opacity-0"
        >
          <div className="relative rounded-2xl overflow-hidden">
            <img
              src="/payout_graphic.jpg"
              alt="Profit Split"
              className="w-full h-auto object-cover"
            />

            {/* 80% Label Overlay */}
            <div
              ref={label80Ref}
              className="absolute left-[20%] top-1/2 -translate-y-1/2 opacity-0"
            >
              <div className="text-center">
                <div className="font-heading font-black text-5xl md:text-7xl lg:text-8xl text-[#F2C94C]">
                  80%
                </div>
                <div className="text-white/80 text-sm md:text-base font-mono uppercase tracking-wider mt-2">
                  Your Profit
                </div>
              </div>
            </div>

            {/* 20% Label */}
            <div className="absolute right-[15%] top-1/2 -translate-y-1/2 text-center">
              <div className="font-heading font-bold text-3xl md:text-4xl text-[#A6A6AA]">
                20%
              </div>
              <div className="text-white/50 text-xs md:text-sm font-mono uppercase tracking-wider mt-1">
                Platform Fee
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="absolute bottom-[8%] left-0 right-0 flex justify-center gap-4 md:gap-8 px-4 flex-wrap">
          {[
            { icon: Wallet, label: 'Biweekly Payouts', desc: 'Every 2 weeks' },
            { icon: Calendar, label: 'No Lock-in', desc: 'Trade freely' },
            { icon: TrendingUp, label: 'Scale Up', desc: 'Grow to $2M' },
          ].map((feature, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-4 md:px-6 py-3 bg-white/5 rounded-xl border border-white/10"
            >
              <feature.icon size={24} className="text-[#F2C94C]" />
              <div>
                <div className="text-white font-medium text-sm md:text-base">
                  {feature.label}
                </div>
                <div className="text-[#A6A6AA] text-xs">{feature.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PayoutSection;
