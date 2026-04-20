import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, BookOpen, Heart, ScrollText, Clock, Home, Sun, Moon, LogIn, LogOut, User as UserIcon, Bookmark, Contrast, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, isGrayscale, toggleTheme, toggleGrayscale } = useTheme();
  const { user, login, logout, error, clearError } = useAuth();

  const navLinks = [
    { title: 'الرئيسية', path: '/', icon: Home },
    { title: 'القرآن الكريم', path: '/quran', icon: BookOpen },
    { title: 'التفسير', path: '/tafseer', icon: ScrollText },
    { title: 'الأحاديث', path: '/hadith', icon: ScrollText },
    { title: 'الأذكار', path: '/azkar', icon: Heart },
    { title: 'المحفوظات', path: '/saved', icon: Bookmark },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      {/* Error Banner */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-rose-500 text-white overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertCircle size={18} />
                <span className="text-sm font-medium">{error}</span>
              </div>
              <button onClick={clearError} className="p-1 hover:bg-white/10 rounded-lg transition-colors">
                <X size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-3 text-text-main">
            <span className="text-2xl font-bold text-accent flex items-center gap-2 tracking-tight">
              <span className="text-3xl drop-shadow-[0_0_10px_rgba(251,191,36,0.3)]">✨</span>
              رتّل المصحف
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 hover:text-accent ${
                    isActive ? 'nav-item-active' : 'text-text-main opacity-60'
                  }`
                }
              >
                <link.icon size={18} />
                <span className="text-[15px]">{link.title}</span>
              </NavLink>
            ))}
            
            <button
              onClick={toggleTheme}
              className="p-2 mx-1 rounded-xl bg-primary-dim text-accent hover:bg-accent/20 transition-all border border-accent/10"
              title={theme === 'light' ? 'الوضع الليلي' : 'الوضع الفاتح'}
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            <button
              onClick={toggleGrayscale}
              className={`p-2 mx-1 rounded-xl transition-all border ${isGrayscale ? 'bg-accent text-bg-deep border-accent' : 'bg-primary-dim text-accent border-accent/10 hover:bg-accent/20'}`}
              title="الأبيض والأسود"
            >
              <Contrast size={20} />
            </button>

            {user ? (
              <div className="flex items-center gap-2 mr-2">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/5">
                  <UserIcon size={16} className="text-accent" />
                  <span className="text-xs font-bold text-text-main max-w-[100px] truncate">{user.displayName || 'مستخدم'}</span>
                </div>
                <button
                  onClick={logout}
                  className="p-2 rounded-xl bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 transition-all border border-rose-500/10"
                  title="تسجيل الخروج"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <button
                onClick={login}
                className="flex items-center gap-2 px-4 py-2 mr-2 rounded-xl bg-accent text-bg-deep font-bold hover:brightness-110 transition-all shadow-lg shadow-accent/20"
              >
                <LogIn size={18} />
                <span className="text-sm">دخول</span>
              </button>
            )}
          </div>

          {/* Mobile Actions */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleGrayscale}
              className={`p-2 rounded-xl transition-all ${isGrayscale ? 'text-accent' : 'text-accent/40'}`}
              title="الأبيض والأسود"
            >
              <Contrast size={22} />
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-accent"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon size={24} /> : <Sun size={24} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-accent hover:brightness-110 transition-all p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-bg-deep border-t border-black/5 dark:border-white/5 shadow-2xl"
          >
            <div className="px-3 py-4 flex flex-col gap-1">
              {user && (
                <div className="flex items-center gap-3 p-4 mb-2 rounded-xl bg-accent/5 border border-accent/10">
                  <UserIcon size={24} className="text-accent" />
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-text-main">{user.displayName || 'مستخدم'}</span>
                    <span className="text-xs text-text-dim">{user.email}</span>
                  </div>
                </div>
              )}
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-4 py-3.5 px-4 rounded-xl transition-all ${
                      isActive ? 'bg-accent/10 text-accent font-bold' : 'text-text-main opacity-60 hover:bg-black/5 dark:hover:bg-white/5'
                    }`
                  }
                >
                  <link.icon size={20} />
                  <span className="text-lg">{link.title}</span>
                </NavLink>
              ))}
              {user ? (
                <button
                  onClick={() => { logout(); setIsOpen(false); }}
                  className="flex items-center gap-4 py-3.5 px-4 rounded-xl transition-all text-rose-500 hover:bg-rose-500/5 mt-4 border border-rose-500/10"
                >
                  <LogOut size={20} />
                  <span className="text-lg">تسجيل الخروج</span>
                </button>
              ) : (
                <button
                  onClick={() => { login(); setIsOpen(false); }}
                  className="flex items-center gap-4 py-3.5 px-4 rounded-xl transition-all bg-accent text-bg-deep font-bold mt-4"
                >
                  <LogIn size={20} />
                  <span className="text-lg">تسجيل الدخول</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
