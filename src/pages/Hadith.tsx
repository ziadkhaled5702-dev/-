import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ScrollText, ChevronRight, ChevronLeft, Quote } from 'lucide-react';
import { Hadith } from '../types';

export default function HadithPage() {
  const [hadiths, setHadiths] = useState<Hadith[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://hadis-api-id.vercel.app/hadith/abu-dawud?page=2&limit=300')
      .then((res) => res.json())
      .then((data) => {
        setHadiths(data.items);
        setLoading(false);
      });
  }, []);

  const nextHadith = () => {
    setCurrentIndex((prev) => (prev === hadiths.length - 1 ? 0 : prev + 1));
  };

  const prevHadith = () => {
    setCurrentIndex((prev) => (prev === 0 ? hadiths.length - 1 : prev - 1));
  };

  return (
    <div className="pt-24 pb-12 px-4 max-w-5xl mx-auto min-h-screen relative">
      <div className="atmosphere"></div>
      <header className="text-center mb-16 relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-text-main mb-4 flex items-center justify-center gap-4">
          <ScrollText className="text-indigo-600 dark:text-indigo-400 drop-shadow-[0_0_15px_rgba(129,140,248,0.3)]" size={42} />
          الأحاديث النبوية
        </h1>
        <p className="text-text-dim font-medium tracking-widest uppercase text-xs">مختارات من سنن أبي داود</p>
      </header>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-48 gap-8">
          <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-text-dim font-medium tracking-wide">جاري تحميل الأحاديث...</p>
        </div>
      ) : (
        <div className="space-y-16 relative z-10">
          {/* Card */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            className="glass-card p-12 md:p-24 rounded-[48px] border border-text-main/5 dark:border-white/5 relative overflow-hidden group shadow-2xl"
          >
            <Quote className="absolute top-10 left-10 text-text-main/[0.02] dark:text-white/[0.02] w-48 h-48 -z-0 transform -rotate-12 group-hover:scale-110 transition-transform duration-700" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-4 text-indigo-600 dark:text-indigo-400 font-bold mb-10">
                <span className="bg-indigo-400/10 py-1.5 px-5 rounded-full text-xs tracking-[2px] border border-indigo-400/20 uppercase font-mono">
                  Hadith No. {hadiths[currentIndex].number}
                </span>
              </div>
              
              <p className="quran-text text-3xl md:text-4xl leading-[2.2] text-justify group-hover:text-indigo-900 dark:group-hover:text-indigo-50 transition-colors duration-500">
                {hadiths[currentIndex].arab}
              </p>
            </div>
          </motion.div>

          {/* Controls */}
          <div className="flex items-center justify-between gap-6 max-w-lg mx-auto">
            <button
              onClick={prevHadith}
              className="w-16 h-16 rounded-[24px] bg-text-main/[0.03] border border-text-main/10 dark:border-white/10 flex items-center justify-center text-text-dim hover:bg-text-main hover:text-bg-deep dark:hover:bg-white transition-all shadow-xl"
            >
              <ChevronRight size={32} />
            </button>
            
            <div className="bg-text-main/[0.02] border border-text-main/10 dark:border-white/10 px-10 py-4 rounded-[24px] font-bold text-accent shadow-inner tracking-widest font-mono">
              {currentIndex + 1} <span className="text-text-dim/20 mx-2">/</span> {hadiths.length}
            </div>

            <button
              onClick={nextHadith}
              className="w-16 h-16 rounded-[24px] bg-text-main/[0.03] border border-text-main/10 dark:border-white/10 flex items-center justify-center text-text-dim hover:bg-text-main hover:text-bg-deep dark:hover:bg-white transition-all shadow-xl"
            >
              <ChevronLeft size={32} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
