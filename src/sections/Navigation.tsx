import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Leaf } from 'lucide-react';

interface NavigationProps {
  scrollY: number;
}

const navItems = [
  { label: 'Início', href: '#hero' },
  { label: 'Jornada', href: '#timeline' },
  { label: 'Músicas', href: '#musicas' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Doar', href: '#doar' },
  { label: 'Manifesto', href: '#manifesto' },
];

export default function Navigation({ scrollY }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isScrolled = scrollY > 100;

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="#hero" className="flex items-center gap-2 group">
              <div className={`p-2 rounded-lg transition-colors ${
                isScrolled ? 'bg-[#2D5016]' : 'bg-white/20'
              }`}>
                <Leaf className={`w-5 h-5 transition-colors ${
                  isScrolled ? 'text-white' : 'text-white'
                }`} />
              </div>
              <span className={`font-bold text-lg transition-colors ${
                isScrolled ? 'text-[#2D5016]' : 'text-white'
              }`}>
                Verdes Campos
              </span>
            </a>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative text-sm font-medium transition-colors group ${
                    isScrolled ? 'text-[#2C2C2C]' : 'text-white'
                  }`}
                >
                  {item.label}
                  <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                    isScrolled ? 'bg-[#F4C430]' : 'bg-white'
                  }`} />
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <a
                href="#doar"
                className="inline-flex items-center px-5 py-2.5 bg-[#F4C430] text-[#2C2C2C] text-sm font-semibold rounded-lg hover:bg-[#e5b52a] transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                Apoie Agora
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isScrolled ? 'text-[#2C2C2C]' : 'text-white'
              }`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div 
              className="absolute inset-0 bg-black/50"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              className="absolute right-0 top-0 bottom-0 w-72 bg-white shadow-xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="p-6 pt-20">
                <nav className="flex flex-col gap-4">
                  {navItems.map((item, index) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="text-lg font-medium text-[#2C2C2C] hover:text-[#2D5016] transition-colors py-2 border-b border-gray-100"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {item.label}
                    </motion.a>
                  ))}
                </nav>
                <motion.a
                  href="#doar"
                  onClick={() => setIsOpen(false)}
                  className="mt-6 block w-full text-center px-5 py-3 bg-[#F4C430] text-[#2C2C2C] font-semibold rounded-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  Apoie Agora
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
