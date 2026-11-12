import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=1080&fit=crop&q=80" 
          alt="Innovation and Entrepreneurship" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-black/70"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 text-center sm:text-left">
            <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl mb-6">
              Centre for Next Gen <span className="text-blue-400 dark:text-blue-300">Entrepreneurship</span> in Science & Technology
            </h1>
            <p className="mt-4 text-xl text-gray-300 dark:text-gray-200 mb-8 leading-relaxed">
              A Government of Karnataka–supported Technology Business Incubator at KLE Technological University, Belagavi. We provide the ecosystem, funding, and expertise to help deep-tech startups grow right where they are born.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start">
              <Link 
                to="/contact" 
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 transition-all duration-300 shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-0.5"
              >
                Join CNEST
                <ArrowRight className="ml-2 -mr-1 w-5 h-5" />
              </Link>
              <Link 
                to="/about" 
                className="inline-flex items-center justify-center px-8 py-3 border border-gray-400 dark:border-gray-300 text-base font-medium rounded-md text-gray-200 dark:text-gray-100 hover:text-white hover:border-white dark:hover:border-white transition-all duration-300 backdrop-blur-sm bg-white/5 dark:bg-white/10 transform hover:-translate-y-0.5"
              >
                Learn More
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-5 justify-end">
            <div className="relative p-8 xl:p-10 rounded-3xl bg-slate-950/45 backdrop-blur-md border border-white/15 shadow-2xl flex items-center justify-center">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-blue-500/20 via-emerald-500/15 to-transparent blur-xl pointer-events-none" aria-hidden="true"></div>
              <img
                src="/logos/cnest-vertical-dark.png"
                alt="KLE CNEST Official Emblem"
                className="relative w-56 xl:w-64 h-auto object-contain drop-shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;