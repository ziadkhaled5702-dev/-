import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ChevronRight, ChevronLeft, RefreshCcw, Sun, Moon } from 'lucide-react';

interface Zekr {
  content: string;
  count: string;
  description: string;
  reference: string;
}

export default function Azkar() {
  const [morningAzkar, setMorningAzkar] = useState<Zekr[]>([]);
  const [eveningAzkar, setEveningAzkar] = useState<Zekr[]>([]);
  const [tasbeeh, setTasbeeh] = useState<Zekr[]>([]);
  const [activeTab, setActiveTab] = useState<'morning' | 'evening' | 'tasbeeh'>('morning');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('https://raw.githubusercontent.com/nawafalqari/azkar-api/56df51279ab6eb86dc2f6202c7de26c8948331c1/azkar.json');
        const data = await res.json();
        setMorningAzkar(data['أذكار الصباح']);
        setEveningAzkar(data['أذكار المساء']);
        setTasbeeh(data['تسابيح']);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getActiveList = () => {
    if (activeTab === 'morning') return morningAzkar;
    if (activeTab === 'evening') return eveningAzkar;
    return tasbeeh;
  };

  const currentList = getActiveList();
  const currentZekr = currentList[currentIndex];

  const next = () => setCurrentIndex((prev) => (prev === currentList.length - 1 ? 0 : prev + 1));
  const prev = () => setCurrentIndex((prev) => (prev === 0 ? currentList.length - 1 : prev - 1));

  return (
    <div className="pt-24 pb-12 px-4 max-w-5xl mx-auto min-h-screen relative">
      <div className="atmosphere"></div>
      <header className="text-center mb-16 relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-text-main mb-4 flex items-center justify-center gap-4">
          <Heart className="text-rose-600 dark:text-rose-400 drop-shadow-[0_0_15px_rgba(244,114,182,0.3)]" size={42} fill="currentColor" />
          الأذكار والتسابيح
        </h1>
      </header>

      {/* Tabs */}
      <div className="flex justify-center flex-wrap gap-4 mb-16 relative z-10">
        {[
          { id: 'morning', label: 'أذكار الصباح', icon: Sun, color: 'text-amber-600 dark:text-amber-400' },
          { id: 'evening', label: 'أذكار المساء', icon: Moon, iconFill: true, color: 'text-indigo-600 dark:text-indigo-400' },
          { id: 'tasbeeh', label: 'تسابيح', icon: RefreshCcw, color: 'text-emerald-600 dark:text-emerald-400' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id as any);
              setCurrentIndex(0);
            }}
            className={`group flex items-center gap-3 px-8 py-4 rounded-[24px] font-bold transition-all duration-300 border ${
              activeTab === tab.id 
                ? `${tab.color} border-current bg-text-main/[0.03] scale-105 shadow-[0_10px_30px_rgba(255,255,255,0.05)]` 
                : 'text-text-dim border-text-main/5 dark:border-white/5 hover:border-text-main/10 hover:text-text-main'
            }`}
          >
            <tab.icon size={22} fill={tab.id === activeTab && tab.iconFill ? 'currentColor' : 'none'} className="group-hover:rotate-12 transition-transform" />
            <span className="tracking-wide">{tab.label}</span>
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-48 gap-8">
          <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
          <p className="text-text-dim font-medium">جاري تحميل الأذكار...</p>
        </div>
      ) : (
        <div className="space-y-16 relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTab}-${currentIndex}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="glass-card p-12 md:p-24 rounded-[48px] border border-text-main/5 dark:border-white/5 text-center min-h-[440px] flex flex-col justify-center gap-10 shadow-2xl overflow-hidden group"
            >
              <div className="text-accent/5 text-9xl font-bold absolute -top-10 -right-10 select-none group-hover:scale-110 transition-transform duration-700">
                {currentIndex + 1}
              </div>
              
              <p className="quran-text text-3xl md:text-5xl leading-[1.8] font-bold drop-shadow-sm">
                {currentZekr?.content}
              </p>
              
              {currentZekr?.description && (
                <p className="text-text-dim font-medium text-xl border-t border-text-main/5 dark:border-white/5 pt-10 italic max-w-3xl mx-auto">
                  {currentZekr.description}
                </p>
              )}

              <div className="mt-8">
                <span className="inline-block bg-accent/10 text-accent border border-accent/20 px-10 py-3 rounded-full font-black text-lg shadow-[0_0_20px_rgba(251,191,36,0.1)]">
                   كرر {currentZekr?.count} مرات
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between gap-6 max-w-lg mx-auto">
            <button
              onClick={prev}
              className="w-16 h-16 rounded-[24px] bg-text-main/[0.03] border border-text-main/10 dark:border-white/10 flex items-center justify-center text-text-dim hover:bg-text-main hover:text-bg-deep dark:hover:bg-white transition-all shadow-xl"
            >
              <ChevronRight size={32} />
            </button>
            
            <div className="bg-text-main/[0.02] border border-text-main/10 dark:border-white/10 px-10 py-4 rounded-[24px] font-bold text-text-main shadow-inner tracking-[4px] font-mono">
              {currentIndex + 1} <span className="text-text-dim/20 mx-2">/</span> {currentList.length}
            </div>

            <button
              onClick={next}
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
