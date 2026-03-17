import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Info, ChevronDown, ChevronUp } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

gsap.registerPlugin(ScrollTrigger);

interface AllTiersSectionProps {
  className?: string;
}

type Currency = 'USD' | 'GBP' | 'EUR' | 'NGN';

const exchangeRates: Record<Currency, number> = {
  USD: 1,
  GBP: 0.79,
  EUR: 0.92,
  NGN: 1550,
};

const currencySymbols: Record<Currency, string> = {
  USD: '$',
  GBP: '£',
  EUR: '€',
  NGN: '₦',
};

const tiers = [
  { name: 'Bronze', size: 5000, price: 34, color: '#CD7F32' },
  { name: 'Silver', size: 10000, price: 59, color: '#C0C0C0' },
  { name: 'Gold', size: 15000, price: 79, color: '#F2C94C' },
  { name: 'Platinum', size: 25000, price: 130, color: '#E5E4E2' },
  { name: 'Diamond', size: 50000, price: 229, color: '#B9F2FF' },
  { name: 'Elite', size: 100000, price: 450, color: '#FFD700' },
  { name: 'Titan', size: 200000, price: 899, color: '#FF6B35' },
];

const rules = [
  { label: 'Profit Target Phase 1', value: '10%', info: 'Reach 10% profit to pass Phase 1' },
  { label: 'Profit Target Phase 2', value: '5%', info: 'Reach 5% profit to pass Phase 2' },
  { label: 'Max Drawdown', value: '10%', info: 'Maximum 10% account drawdown allowed' },
  { label: 'Daily Drawdown', value: '5%', info: 'Maximum 5% daily loss limit' },
  { label: 'Min Trading Days', value: '3', info: 'Minimum 3 trading days per phase' },
  { label: 'Payout', value: 'Biweekly', info: 'Get paid every two weeks' },
  { label: 'Profit Split', value: '80/20', info: 'You keep 80%, we take 20%' },
];

const AllTiersSection = ({ className = '' }: AllTiersSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const tiersRef = useRef<HTMLDivElement>(null);
  const rulesRef = useRef<HTMLDivElement>(null);
  const [currency, setCurrency] = useState<Currency>('USD');
  const [expandedTier, setExpandedTier] = useState<string | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Headline animation
      gsap.fromTo(
        headlineRef.current,
        { x: '-8vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 35%',
            scrub: 0.4,
          },
        }
      );

      // Tiers animation
      const tierCards = tiersRef.current?.querySelectorAll('.tier-item');
      tierCards?.forEach((card) => {
        gsap.fromTo(
          card,
          { x: '10vw', opacity: 0, rotateZ: 2 },
          {
            x: 0,
            opacity: 1,
            rotateZ: 0,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              end: 'top 60%',
              scrub: 0.4,
            },
          }
        );
      });

      // Rules animation
      gsap.fromTo(
        rulesRef.current,
        { y: '6vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: rulesRef.current,
            start: 'top 85%',
            end: 'top 60%',
            scrub: 0.4,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const convertPrice = (usdPrice: number) => {
    const converted = Math.round(usdPrice * exchangeRates[currency]);
    if (currency === 'NGN') {
      return `${currencySymbols[currency]}${converted.toLocaleString()}`;
    }
    return `${currencySymbols[currency]}${converted}`;
  };

  const formatSize = (size: number) => {
    if (size >= 1000) {
      return `$${size / 1000}K`;
    }
    return `$${size}`;
  };

  return (
    <section
      ref={sectionRef}
      id="all-tiers"
      className={`relative bg-[#0B0B0D] py-20 md:py-32 ${className}`}
    >
      <div className="w-full px-6 lg:px-12 xl:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column - Headline */}
          <div ref={headlineRef} className="opacity-0">
            <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight">
              All <span className="text-gradient-gold">Tiers</span>
            </h2>
            <p className="text-base md:text-lg text-[#A6A6AA] mt-4 max-w-md">
              Transparent pricing. Clear rules. Choose the account size that
              fits your trading style.
            </p>

            {/* Currency Selector */}
            <div className="mt-8">
              <span className="text-xs text-[#A6A6AA] font-mono uppercase tracking-wider block mb-3">
                Select Currency
              </span>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(exchangeRates) as Currency[]).map((curr) => (
                  <button
                    key={curr}
                    onClick={() => setCurrency(curr)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      currency === curr
                        ? 'bg-[#F2C94C] text-[#0B0B0D]'
                        : 'bg-white/5 text-[#A6A6AA] hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {curr}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Tier List */}
          <div ref={tiersRef} className="space-y-3">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className="tier-item tier-card opacity-0 overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedTier(
                      expandedTier === tier.name ? null : tier.name
                    )
                  }
                  className="w-full py-4 px-5 flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: tier.color }}
                    />
                    <div className="text-left">
                      <span
                        className="font-heading font-bold text-base md:text-lg uppercase"
                        style={{ color: tier.color }}
                      >
                        {tier.name}
                      </span>
                      <span className="text-white/60 text-sm ml-2">
                        {formatSize(tier.size)}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[#F2C94C] font-heading font-bold text-lg md:text-xl">
                      {convertPrice(tier.price)}
                    </span>
                    {expandedTier === tier.name ? (
                      <ChevronUp size={20} className="text-[#A6A6AA]" />
                    ) : (
                      <ChevronDown size={20} className="text-[#A6A6AA]" />
                    )}
                  </div>
                </button>

                {/* Expanded Content */}
                {expandedTier === tier.name && (
                  <div className="px-5 pb-4 pt-2 border-t border-white/5">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {['10% Target', '10% Max DD', '80/20 Split'].map(
                        (badge) => (
                          <span
                            key={badge}
                            className="px-2 py-1 bg-white/5 rounded text-xs text-[#A6A6AA]"
                          >
                            {badge}
                          </span>
                        )
                      )}
                    </div>
                    <button className="w-full py-2.5 bg-[#F2C94C] text-[#0B0B0D] font-bold rounded-lg hover:bg-[#F2C94C]/90 transition-colors flex items-center justify-center gap-2">
                      <Check size={16} />
                      Select {tier.name}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Rules Panel */}
        <div
          ref={rulesRef}
          className="mt-16 md:mt-24 card-dark p-6 md:p-10 opacity-0"
        >
          <h3 className="font-heading font-bold text-xl md:text-2xl text-white uppercase mb-6">
            Trading Rules
          </h3>

          <TooltipProvider>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {rules.map((rule, i) => (
                <Tooltip key={i}>
                  <TooltipTrigger asChild>
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl cursor-help hover:bg-white/10 transition-colors">
                      <span className="text-sm text-[#A6A6AA]">{rule.label}</span>
                      <div className="flex items-center gap-2">
                        <span className="font-heading font-bold text-white">
                          {rule.value}
                        </span>
                        <Info size={14} className="text-[#A6A6AA]" />
                      </div>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent
                    side="top"
                    className="bg-[#141419] border border-white/10 text-white text-sm max-w-xs"
                  >
                    {rule.info}
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          </TooltipProvider>
        </div>
      </div>
    </section>
  );
};

export default AllTiersSection;
