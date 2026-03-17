import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

const StickyCTA = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight;
      setIsVisible(scrollY > heroHeight * 0.3);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTiers = () => {
    const element = document.getElementById('tier-stack');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <button
      onClick={scrollToTiers}
      className={`fixed z-[90] transition-all duration-500 ${
        isVisible
          ? 'opacity-100 translate-x-0'
          : 'opacity-0 translate-x-10 pointer-events-none'
      } ${
        // Desktop: right side centered
        'right-4 lg:right-8 top-1/2 -translate-y-1/2'
      }`}
    >
      <div className="btn-gold flex items-center gap-2 text-sm lg:text-base whitespace-nowrap">
        <span className="hidden lg:inline">Start Evaluation</span>
        <span className="lg:hidden">Start</span>
        <ArrowRight size={18} />
      </div>
    </button>
  );
};

export default StickyCTA;
