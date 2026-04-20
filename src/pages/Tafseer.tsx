import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ScrollText, X, ChevronLeft } from 'lucide-react';
import { Surah } from '../types';

interface TafseerAyah {
  aya: number;
  arabic_text: string;
  translation: string;
}

export default function Tafseer() {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);
  const [tafseers, setTafseers] = useState<TafseerAyah[]>([]);
  const [tafseerLoading, setTafseerLoading] = useState(false);

  useEffect(() => {
    fetch('https://api.alquran.cloud/v1/meta')
      .then((res) => res.json())
      .then((data) => {
        setSurahs(data.data.surahs.references);
        setLoading(false);
      });
  }, []);

  const openTafseer = async (surah: Surah) => {
    setSelectedSurah(surah);
    setTafseerLoading(true);
    setTafseers([]);
    try {
      const res = await fetch(`https://quranenc.com/api/v1/translation/sura/arabic_moyassar/${surah.number}`);
      const data = await res.json();
      setTafseers(data.result);
    } catch (err) {
      console.error(err);
    } finally {
      setTafseerLoading(false);
    }
  };

  const filteredSurahs = surahs.filter(
    (s) => s.name.includes(search) || s.englishName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto min-h-screen relative">
      <div className="atmosphere"></div>
      <header className="text-center mb-16 relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-text-main mb-6 flex items-center justify-center gap-4">
          <ScrollText className="text-accent drop-shadow-[0_0_15px_rgba(251,191,36,0.3)]" size={42} />
          تفسير القرآن الكريم
        </h1>
        <p className="text-text-dim mb-10 font-medium tracking-wide">التفسير الميسر لسور القرآن الكريم</p>

        <div className="max-w-xl mx-auto relative group">
          <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-text-dim/50 group-focus-within:text-accent transition-colors" size={24} />
          <input
            type="text"
            placeholder="ابحث عن سورة للتفسير..."
            className="w-full pr-14 pl-6 py-5 rounded-2xl bg-text-main/[0.03] border border-text-main/10 dark:border-white/10 outline-none focus:ring-4 focus:ring-accent/5 focus:border-accent/30 transition-all text-text-main placeholder:text-text-dim/40 shadow-2xl"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </header>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 gap-6">
          <div className="w-14 h-14 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
          <p className="text-text-dim font-medium animate-pulse">جاري تحميل القائمة...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 relative z-10">
          {filteredSurahs.map((surah) => (
            <motion.div
              layoutId={`surah-t-${surah.number}`}
              key={surah.number}
              whileHover={{ y: -8, backgroundColor: 'rgba(52,211,153,0.05)' }}
              onClick={() => openTafseer(surah)}
              className="glass-card p-7 rounded-[28px] cursor-pointer group flex items-center justify-between border border-text-main/5 dark:border-white/5"
            >
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-text-main/5 dark:bg-white/5 text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-center border border-text-main/5 dark:border-white/5 group-hover:bg-emerald-600 group-hover:text-bg-deep transition-all duration-300">
                  {surah.number}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-main group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">{surah.name}</h3>
                  <p className="text-sm text-text-dim font-mono tracking-wider">{surah.englishName}</p>
                </div>
              </div>
              <div className="text-text-dim/20 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-all transform group-hover:translate-x-[-4px]">
                <ChevronLeft size={24} />
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Tafseer View Popup */}
      <AnimatePresence>
        {selectedSurah && (
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="fixed inset-0 z-[60] bg-bg-deep/95 backdrop-blur-xl overflow-y-auto"
          >
            <div className="max-w-4xl mx-auto min-h-screen pt-12 px-6 pb-24 relative">
              <div className="sticky top-4 bg-surface backdrop-blur-2xl z-20 p-5 rounded-3xl flex items-center justify-between border border-text-main/10 dark:border-white/10 mb-12 shadow-2xl">
                <button
                  onClick={() => setSelectedSurah(null)}
                  className="p-3 hover:bg-text-main/10 rounded-2xl transition-colors text-text-dim hover:text-text-main"
                >
                  <X size={28} />
                </button>
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-1">{selectedSurah.name}</h2>
                  <p className="text-xs text-text-dim uppercase tracking-[2px] font-bold">التفسير الميسر</p>
                </div>
                <div className="w-12"></div>
              </div>

              {tafseerLoading ? (
                <div className="flex flex-col items-center justify-center py-48 gap-6">
                  <div className="w-14 h-14 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-text-dim font-medium">جاري تحميل التفسير...</p>
                </div>
              ) : (
                <div className="space-y-8 mb-20">
                  {tafseers.map((item) => (
                    <motion.div
                      key={item.aya}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="glass-card p-10 rounded-[40px] border border-text-main/5 dark:border-white/5 relative group overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500/20 group-hover:bg-emerald-500 transition-colors"></div>
                      <div className="flex flex-col gap-6">
                        <div className="flex items-center gap-5">
                          <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border border-emerald-500/20">
                            {item.aya}
                          </span>
                          <p className="quran-text text-3xl font-bold text-text-main leading-loose group-hover:text-emerald-50">{item.arabic_text}</p>
                        </div>
                        <div className="h-px bg-text-main/5 dark:bg-white/5 w-full"></div>
                        <p className="text-xl text-text-main/50 leading-relaxed font-medium group-hover:text-text-main transition-colors">
                          {item.translation}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
