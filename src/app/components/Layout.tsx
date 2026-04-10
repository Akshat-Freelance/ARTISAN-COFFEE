import { useState, useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { Coffee, Menu as MenuIcon, X, Instagram, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/menu", label: "Menu" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-gradient-to-r from-amber-900/95 via-orange-900/95 to-yellow-900/95 backdrop-blur-lg shadow-2xl"
            : "bg-gradient-to-r from-amber-900/90 via-orange-900/90 to-yellow-900/90 backdrop-blur-md"
        }`}
      >
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <motion.div
                whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                {/* Coffee cup with steam */}
                <div className="relative bg-gradient-to-br from-amber-100 to-orange-100 p-3 rounded-2xl shadow-xl">
                  <Coffee className="w-7 h-7 text-amber-900" />
                  {/* Animated steam */}
                  <motion.div
                    animate={{
                      y: [-5, -15],
                      opacity: [0.6, 0],
                      scale: [1, 1.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                    className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-1 h-3 bg-amber-100/60 rounded-full blur-sm"
                  />
                  <motion.div
                    animate={{
                      y: [-5, -15],
                      opacity: [0.6, 0],
                      scale: [1, 1.5],
                    }}
                    transition={{
                      duration: 2,
                      delay: 0.3,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                    className="absolute -top-2 left-1/3 w-1 h-3 bg-orange-100/60 rounded-full blur-sm"
                  />
                  <motion.div
                    animate={{
                      y: [-5, -15],
                      opacity: [0.6, 0],
                      scale: [1, 1.5],
                    }}
                    transition={{
                      duration: 2,
                      delay: 0.6,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                    className="absolute -top-2 right-1/3 w-1 h-3 bg-yellow-100/60 rounded-full blur-sm"
                  />
                </div>
              </motion.div>
              <div>
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-2xl font-['Caveat'] text-amber-50 block leading-tight"
                >
                  Café Vibes
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-xs font-['DM_Sans'] text-amber-200 tracking-wider"
                >
                  ARTISAN COFFEE
                </motion.span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={link.to}
                    className={`relative font-['DM_Sans'] transition-colors ${
                      isActive(link.to)
                        ? "text-amber-100"
                        : "text-amber-200 hover:text-amber-50"
                    }`}
                  >
                    {link.label}
                    {isActive(link.to) && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-300 via-orange-300 to-yellow-300 rounded-full"
                      />
                    )}
                  </Link>
                </motion.div>
              ))}
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(251, 191, 36, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 text-amber-900 px-6 py-2 rounded-full font-['DM_Sans'] font-bold shadow-xl"
              >
                Order Now
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-amber-50"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </motion.button>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden mt-4 space-y-4 overflow-hidden"
              >
                {navLinks.map((link) => (
                  <motion.div
                    key={link.to}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                  >
                    <Link
                      to={link.to}
                      className={`block font-['DM_Sans'] ${
                        isActive(link.to) ? "text-amber-100" : "text-amber-200"
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <button className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 text-amber-900 px-6 py-2 rounded-full font-['DM_Sans'] font-bold">
                  Order Now
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </motion.header>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="relative overflow-hidden bg-gradient-to-br from-amber-950 via-orange-950 to-yellow-950 text-amber-50 py-16">
        <div className="absolute inset-0 opacity-10">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
            }}
            className="absolute top-10 left-10 w-40 h-40 bg-orange-500 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [90, 0, 90],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
            }}
            className="absolute bottom-10 right-10 w-60 h-60 bg-amber-500 rounded-full blur-3xl"
          />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-amber-100/20 p-2 rounded-xl">
                  <Coffee className="w-5 h-5 text-amber-300" />
                </div>
                <span className="text-xl font-['Caveat']">Café Vibes</span>
              </div>
              <p className="text-amber-300 font-['DM_Sans'] text-sm">
                Where aesthetics meet amazing coffee ✨
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h3 className="font-['DM_Sans'] font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2 font-['DM_Sans'] text-sm">
                {navLinks.map((link) => (
                  <motion.div
                    key={link.to}
                    whileHover={{ x: 5 }}
                  >
                    <Link
                      to={link.to}
                      className="block text-amber-300 hover:text-amber-100 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="font-['DM_Sans'] font-semibold mb-4">Hours</h3>
              <div className="text-amber-300 font-['DM_Sans'] text-sm space-y-1">
                <p>Mon - Fri: 7am - 9pm</p>
                <p>Sat - Sun: 8am - 10pm</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="font-['DM_Sans'] font-semibold mb-4">Connect</h3>
              <div className="flex gap-3">
                <motion.a
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  href="#"
                  className="bg-amber-100/20 p-2 rounded-lg hover:bg-amber-100/30 transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  href="#"
                  className="bg-amber-100/20 p-2 rounded-lg hover:bg-amber-100/30 transition-colors"
                >
                  <Heart className="w-5 h-5" />
                </motion.a>
              </div>
              <p className="text-amber-300 font-['DM_Sans'] text-sm mt-4">
                @cafevibes
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="pt-8 border-t border-amber-800 text-center font-['DM_Sans'] text-sm text-amber-300"
          >
            <p>Made with 🤎 in NYC • © 2026 Café Vibes</p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}