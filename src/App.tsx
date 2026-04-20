import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Quran from './pages/Quran';
import Hadith from './pages/Hadith';
import Tafseer from './pages/Tafseer';
import Azkar from './pages/Azkar';
import Saved from './pages/Saved';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-bg-deep transition-colors duration-500">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/quran" element={<Quran />} />
                <Route path="/hadith" element={<Hadith />} />
                <Route path="/tafseer" element={<Tafseer />} />
                <Route path="/azkar" element={<Azkar />} />
                <Route path="/saved" element={<Saved />} />
              </Routes>
            </main>
            
            <footer className="py-16 border-t border-black/5 dark:border-white/5 relative z-10">
              <div className="max-w-7xl mx-auto px-4 text-center text-text-main">
                <p className="text-accent font-bold text-2xl mb-4 drop-shadow-[0_0_10px_rgba(251,191,36,0.3)] dark:drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]">✨ رتّل المصحف</p>
                <p className="text-text-dim font-medium tracking-wide">
                  تم التطوير بواسطة محمد أحمد الجعيدي ❤️ {new Date().getFullYear()}
                </p>
                <div className="mt-8 flex justify-center gap-4 text-text-dim opacity-30 text-xs uppercase tracking-[3px]">
                  <span>القرآن</span>
                  <span>•</span>
                  <span>التفسير</span>
                  <span>•</span>
                  <span>الأحاديث</span>
                </div>
              </div>
            </footer>
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}
