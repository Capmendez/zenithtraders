import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  className?: string;
}

const HeroSection = ({ className = '' }: HeroSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  // Auto-play entrance animation on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Entrance animation
      tl.fromTo(
        headlineRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 }
      )
        .fromTo(
          subheadlineRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          '-=0.35'
        )
        .fromTo(
          dashboardRef.current,
          { scale: 0.92, rotateX: 18, opacity: 0 },
          { scale: 1, rotateX: 0, opacity: 1, duration: 0.9 },
          '-=0.4'
        )
        .fromTo(
          glowRef.current,
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 0.22, duration: 0.8 },
          '-=0.6'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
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
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set([headlineRef.current, subheadlineRef.current], {
              y: 0,
              opacity: 1,
            });
            gsap.set(dashboardRef.current, { y: 0, scale: 1, opacity: 1 });
            gsap.set(glowRef.current, { scale: 1, opacity: 0.22 });
          },
        },
      });

      // ENTRANCE (0-30%): Hold - micro parallax only
      scrollTl.fromTo(
        dashboardRef.current,
        { y: 10 },
        { y: 0, ease: 'none' },
        0
      );

      // SETTLE (30-70%): Static

      // EXIT (70-100%): Elements exit
      scrollTl.fromTo(
        [headlineRef.current, subheadlineRef.current],
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        dashboardRef.current,
        { y: 0, scale: 1, opacity: 1 },
        { y: '22vh', scale: 0.92, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        glowRef.current,
        { opacity: 0.22, scale: 1 },
        { opacity: 0, scale: 0.9, ease: 'power2.in' },
        0.75
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className={`section-pinned bg-[#0B0B0D] ${className}`}
    >
      <div className="relative w-full h-full flex flex-col items-center justify-center perspective-container">
        {/* Gold Glow Behind Dashboard */}
        <div
          ref={glowRef}
          className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[40vh] rounded-full opacity-0"
          style={{
            background:
              'radial-gradient(ellipse, rgba(242, 201, 76, 0.4) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="font-heading font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white text-center tracking-tight uppercase opacity-0 absolute top-[10%] left-0 right-0 px-4"
        >
          Trade The{' '}
          <span className="text-gradient-gold">Future</span>
        </h1>

        {/* Subheadline */}
        <p
          ref={subheadlineRef}
          className="text-base sm:text-lg md:text-xl text-[#A6A6AA] text-center max-w-2xl px-4 opacity-0 absolute top-[18%] left-0 right-0"
        >
          Automated risk. Real-time data. Instant funding.
        </p>

        {/* 3D Dashboard Card */}
        <div
          ref={dashboardRef}
          className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[86vw] md:w-[74vw] lg:w-[70vw] opacity-0 card-3d"
          style={{
            transformStyle: 'preserve-3d',
            perspective: '1000px',
          }}
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl animate-float">
            <img
              src="/dashboard_card.jpg"
              alt="Trading Dashboard"
              className="w-full h-auto object-cover"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/40 via-transparent to-transparent" />
          </div>
        </div>

        {/* Stats Row */}
        <div className="absolute bottom-[12%] left-0 right-0 flex justify-center gap-8 md:gap-16 px-4">
          {[
            { value: '$50M+', label: 'Total Payouts' },
            { value: '10K+', label: 'Funded Traders' },
            { value: '80%', label: 'Profit Split' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="font-heading font-bold text-2xl md:text-4xl text-[#F2C94C]">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm text-[#A6A6AA] font-mono uppercase tracking-wider mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
