import React from 'react';
import { Award, CheckCircle2, TrendingUp, Sparkles } from 'lucide-react';

const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-yellow-500 via-orange-500 to-orange-600 shadow-2xl">
          {/* Ambient lighting effects */}
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-white/15 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-black/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-yellow-300/10 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="relative px-6 py-12 sm:px-10 sm:py-16 md:p-16 lg:p-20 flex flex-col lg:flex-row items-center justify-between gap-10">
            {/* Left Content Column */}
            <div className="flex-1 text-center md:text-left w-full">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 text-white backdrop-blur-md border border-white/25 mb-6 shadow-sm">
                <Award className="w-4 h-4 text-yellow-200" />
                <span className="font-semibold text-sm tracking-wide">Major Achievement</span>
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-300 animate-ping"></span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight tracking-tight">
                Empowered by ₹10 Crores Funding
              </h2>

              <p className="text-orange-50 text-base sm:text-lg md:text-xl max-w-2xl mb-8 leading-relaxed font-normal">
                We are proud to announce that the Government of Karnataka has entrusted CNEST with significant funding to accelerate the growth of the startup ecosystem in our region.
              </p>

              {/* Key Highlights Badges */}
              <div className="flex flex-wrap gap-3 sm:gap-4 justify-center md:justify-start mb-8">
                <div className="bg-white/15 backdrop-blur-md px-5 py-3 rounded-xl border border-white/25 shadow-sm text-left">
                  <span className="block text-xl sm:text-2xl font-bold text-white leading-tight">Govt of Karnataka</span>
                  <span className="text-orange-100 text-xs sm:text-sm font-medium">Supported By</span>
                </div>
                <div className="bg-white/15 backdrop-blur-md px-5 py-3 rounded-xl border border-white/25 shadow-sm text-left">
                  <span className="block text-xl sm:text-2xl font-bold text-white leading-tight">Expanding</span>
                  <span className="text-orange-100 text-xs sm:text-sm font-medium">Our Reach</span>
                </div>
              </div>

              {/* Institutional Backing Logos Bar */}
              <div className="pt-6 border-t border-white/20">
                <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-200" />
                  <span className="text-xs font-bold uppercase tracking-widest text-orange-100">
                    Institutional Backing & Governance
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-2xl">
                  {/* Logo 1: Government of Karnataka */}
                  <div className="group bg-white/95 hover:bg-white rounded-2xl p-3 sm:px-4 sm:py-3 shadow-lg shadow-orange-950/15 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center border border-white/60">
                    <div className="h-12 w-full flex items-center justify-center">
                      <img
                        src="/logos/govt-of-karnataka-transparent.png"
                        alt="Government of Karnataka - Dept. of E, IT & Bt"
                        className="max-h-11 max-w-[92%] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-[11px] font-semibold text-gray-700 tracking-tight mt-1 text-center">
                      Dept. of E, IT & Bt
                    </span>
                  </div>

                  {/* Logo 2: K-tech */}
                  <div className="group bg-white/95 hover:bg-white rounded-2xl p-3 sm:px-4 sm:py-3 shadow-lg shadow-orange-950/15 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center border border-white/60">
                    <div className="h-12 w-full flex items-center justify-center">
                      <img
                        src="/logos/k-tech-transparent.png"
                        alt="K-tech - Karnataka Innovation Technology Society"
                        className="max-h-8 max-w-[85%] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-[11px] font-semibold text-gray-700 tracking-tight mt-1 text-center">
                      Innovation Network
                    </span>
                  </div>

                  {/* Logo 3: Startup Karnataka */}
                  <div className="group bg-white/95 hover:bg-white rounded-2xl p-3 sm:px-4 sm:py-3 shadow-lg shadow-orange-950/15 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center border border-white/60">
                    <div className="h-12 w-full flex items-center justify-center">
                      <img
                        src="/logos/startup-karnataka-transparent.png"
                        alt="Startup Karnataka"
                        className="max-h-11 max-w-[85%] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-[11px] font-semibold text-gray-700 tracking-tight mt-1 text-center">
                      Startup Karnataka
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Side Circular ₹10Cr Visual Badge */}
            <div className="flex-shrink-0 relative mt-6 lg:mt-0">
              <div className="w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full border-4 border-white/20 flex items-center justify-center p-2.5 bg-white/5 backdrop-blur-sm shadow-2xl">
                <div className="w-full h-full bg-gradient-to-tr from-white/25 to-white/10 backdrop-blur-md rounded-full flex flex-col items-center justify-center border-2 border-white/40 shadow-inner group hover:scale-[1.02] transition-transform duration-300">
                  <span className="block text-5xl sm:text-6xl lg:text-7xl font-black text-white drop-shadow-md tracking-tight">
                    ₹10Cr
                  </span>
                  <span className="text-white font-bold tracking-widest uppercase text-sm sm:text-base mt-2 px-4 py-1 rounded-full bg-white/20 border border-white/30 backdrop-blur-sm shadow-sm">
                    Grant
                  </span>
                  <span className="text-orange-100 text-[11px] font-medium tracking-wider uppercase mt-2 opacity-90">
                    TBI 2.0 Initiative
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;