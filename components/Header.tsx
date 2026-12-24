import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import DarkModeToggle from './DarkModeToggle';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-white dark:bg-gray-950 shadow-md py-2' 
        : 'bg-white/80 dark:bg-gray-950/80 backdrop-blur-md py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex-shrink-0 flex items-center group" aria-label="CNEST Home">
            <img
              src="/logos/cnest-horizontal-light.png"
              alt="KLE CNEST - Center for Next-Gen Entrepreneurship in Science & Technology Foundation"
              className="h-11 sm:h-12 w-auto object-contain dark:hidden transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <img
              src="/logos/cnest-horizontal-dark.png"
              alt="KLE CNEST - Center for Next-Gen Entrepreneurship in Science & Technology Foundation"
              className="h-11 sm:h-12 w-auto object-contain hidden dark:block transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>
          
          <div className="hidden lg:flex items-center gap-3 xl:gap-4">
            <div className="flex items-center space-x-1.5 xl:space-x-3">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  location.pathname === item.href ||
                  (item.href === '/careers' && location.pathname === '/notices');

                return (
                  <Link
                    key={item.label}
                    to={item.href}
                    className={`px-2.5 py-1.5 rounded-md text-sm font-semibold whitespace-nowrap transition-colors ${
                      isActive
                        ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                        : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-900'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <DarkModeToggle />
          </div>

          <div className="-mr-2 flex lg:hidden items-center gap-2">
            <DarkModeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-white dark:bg-gray-950 shadow-xl absolute w-full top-full left-0 border-t border-gray-200 dark:border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_ITEMS.map((item) => {
              const isActive =
                location.pathname === item.href ||
                (item.href === '/careers' && location.pathname === '/notices');
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium ${
                    isActive
                      ? 'text-blue-600 dark:text-blue-400 font-bold bg-blue-50 dark:bg-blue-900/20'
                      : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;