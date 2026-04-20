import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Book, Headphones, X, Play, Pause, ChevronLeft, Bookmark, Heart as HeartIcon } from 'lucide-react';
import { Surah, Ayah } from '../types';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { doc, updateDoc, setDoc, query, collection, where, getDocs, deleteDoc, serverTimestamp } from 'firebase/firestore';

export default function Quran() {
  const { user } = useAuth();
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);
  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [readingLoading, setReadingLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [lastRead, setLastRead] = useState<{ surah: number, ayah: number } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch('https://api.alquran.cloud/v1/meta')
      .then((res) => res.json())
      .then((data) => {
        setSurahs(data.data.surahs.references);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (user) {
      loadUserData();
    } else {
      setFavorites([]);
      setLastRead(null);
    }
  }, [user]);

  const loadUserData = async () => {
    if (!user) return;
    
    // Load favorites
    const favQuery = query(collection(db, 'users', user.uid, 'favorites'));
    const favSnap = await getDocs(favQuery);
    const favIds: number[] = [];
    favSnap.forEach(doc => {
      favIds.push(doc.data().ayahNumberInOverallQuran || (doc.data().surahNumber * 1000 + doc.data().ayahNumber));
    });
    setFavorites(favIds);
  };

  const toggleFavorite = async (ayah: Ayah, surah: Surah) => {
    if (!user) return;
    
    const favId = `${surah.number}_${ayah.numberInSurah}`;
    const comboId = surah.number * 1000 + ayah.numberInSurah;
    const isFav = favorites.includes(comboId);
    
    try {
      const favRef = doc(db, 'users', user.uid, 'favorites', favId);
      if (isFav) {
        await deleteDoc(favRef);
        setFavorites(prev => prev.filter(id => id !== comboId));
      } else {
        await setDoc(favRef, {
          userId: user.uid,
          surahNumber: surah.number,
          ayahNumber: ayah.numberInSurah,
          surahName: surah.name,
          text: ayah.text,
          createdAt: serverTimestamp()
        });
        setFavorites(prev => [...prev, comboId]);
      }
    } catch (err) {
      console.error("Error toggling favorite", err);
    }
  };

  const saveProgress = async (ayah: Ayah, surah: Surah) => {
    if (!user) return;
    
    try {
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        lastReadSurah: surah.number,
        lastReadAyah: ayah.numberInSurah,
        updatedAt: serverTimestamp()
      });
      setLastRead({ surah: surah.number, ayah: ayah.numberInSurah });
    } catch (err) {
      console.error("Error saving progress", err);
    }
  };

  const openSurah = async (surah: Surah) => {
    setSelectedSurah(surah);
    setReadingLoading(true);
    setAyahs([]);
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/surah/${surah.number}`);
      const data = await res.json();
      setAyahs(data.data.ayahs);
    } catch (err) {
      console.error(err);
    } finally {
      setReadingLoading(false);
    }
  };

  const toggleAudio = (surahNumber: number) => {
    if (audio) {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        audio.play();
        setIsPlaying(true);
      }
      return;
    }

    const newAudio = new Audio(`https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/${surahNumber}.mp3`);
    newAudio.onended = () => setIsPlaying(false);
    newAudio.play();
    setAudio(newAudio);
    setIsPlaying(true);
  };

  const filteredSurahs = surahs.filter(
    (s) => s.name.includes(search) || s.englishName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto min-h-screen relative">
      <div className="atmosphere"></div>
      <header className="text-center mb-12 relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-text-main mb-6 flex items-center justify-center gap-4">
          <Book className="text-accent drop-shadow-[0_0_15px_rgba(251,191,36,0.3)]" size={42} />
          القرآن الكريم
        </h1>
        <p className="text-text-dim mb-10 font-medium tracking-wide">تصفح واستمع إلى سور القرآن الكريم</p>

        {/* Search Box */}
        <div className="max-w-xl mx-auto relative group">
          <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-text-dim/50 group-focus-within:text-accent transition-colors" size={24} />
          <input
            type="text"
            placeholder="ابحث عن سورة..."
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
              layoutId={`surah-${surah.number}`}
              key={surah.number}
              whileHover={{ y: -8, backgroundColor: 'rgba(251,191,36,0.05)' }}
              onClick={() => openSurah(surah)}
              className="glass-card p-7 rounded-[28px] cursor-pointer group flex items-center justify-between border border-text-main/5 dark:border-white/5"
            >
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-text-main/5 dark:bg-white/5 text-accent font-bold flex items-center justify-center border border-text-main/5 dark:border-white/5 group-hover:bg-accent group-hover:text-bg-deep transition-all duration-300">
                  {surah.number}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-main group-hover:text-accent transition-colors">{surah.name}</h3>
                  <p className="text-sm text-text-dim font-mono tracking-wider">{surah.englishName}</p>
                </div>
              </div>
              <div className="text-text-dim/20 group-hover:text-accent transition-all transform group-hover:translate-x-[-4px]">
                <ChevronLeft size={24} />
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Reading View Popup */}
      <AnimatePresence>
        {selectedSurah && (
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="fixed inset-0 z-[60] bg-bg-deep/95 backdrop-blur-xl overflow-y-auto"
          >
            <div className="max-w-4xl mx-auto min-h-screen pt-12 px-6 pb-24 relative">
              {/* Header */}
              <div className="sticky top-4 bg-surface backdrop-blur-2xl z-20 p-5 rounded-3xl flex items-center justify-between border border-text-main/10 dark:border-white/10 mb-12 shadow-2xl">
                <button
                  onClick={() => {
                    setSelectedSurah(null);
                    if (audio) {
                      audio.pause();
                      setAudio(null);
                      setIsPlaying(false);
                    }
                  }}
                  className="p-3 hover:bg-text-main/10 rounded-2xl transition-colors text-text-dim hover:text-text-main"
                >
                  <X size={28} />
                </button>
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-accent mb-1">{selectedSurah.name}</h2>
                  <p className="text-xs text-text-dim uppercase tracking-[2px] font-bold">Ayahs: {selectedSurah.numberOfAyahs}</p>
                </div>
                <button
                  onClick={() => toggleAudio(selectedSurah.number)}
                  className={`p-4 rounded-2xl flex items-center gap-3 transition-all ${
                    isPlaying ? 'bg-accent text-white dark:text-bg-deep' : 'bg-text-main/5 dark:bg-white/5 text-accent hover:bg-accent hover:text-white dark:hover:text-bg-deep'
                  }`}
                >
                  {isPlaying ? <Pause size={22} /> : <Play size={22} />}
                  <span className="font-bold hidden sm:inline text-sm">{isPlaying ? 'إيقاف' : 'استماع'}</span>
                </button>
              </div>

              {/* Content */}
              {readingLoading ? (
                <div className="flex flex-col items-center justify-center py-48 gap-6">
                  <div className="w-14 h-14 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-text-dim font-medium">جاري تحميل السورة...</p>
                </div>
              ) : (
                <div className="space-y-12 mb-20">
                  {/* Bismillah */}
                  {selectedSurah.number !== 1 && selectedSurah.number !== 9 && (
                    <div className="quran-text text-center text-4xl md:text-5xl font-bold mt-8 mb-16 text-accent/80">
                      بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                    </div>
                  )}

                  <div className="text-justify leading-[3.4] text-3xl md:text-4xl text-text-main/90">
                    {ayahs.map((ayah) => {
                      const ayahComboId = selectedSurah.number * 1000 + ayah.numberInSurah;
                      const isFavorited = favorites.includes(ayahComboId);
                      
                      return (
                        <span key={ayah.number} className="relative inline group">
                          <span className="quran-text hover:bg-accent/10 rounded-lg px-2 py-1 transition-colors cursor-default">
                            {ayah.text}{' '}
                            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-accent/30 text-base text-accent font-bold mx-3 font-serif">
                              {ayah.numberInSurah}
                            </span>{' '}
                          </span>
                          
                          {/* Floating Controls for each Ayah */}
                          <div className="absolute -top-12 left-1/2 -translate-x-1/2 hidden group-hover:flex items-center gap-2 bg-surface backdrop-blur-xl border border-text-main/10 p-1.5 rounded-2xl shadow-2xl z-10 animate-in fade-in zoom-in duration-200">
                            <button 
                              onClick={() => toggleFavorite(ayah, selectedSurah)}
                              className={`p-2 rounded-xl transition-all ${isFavorited ? 'text-rose-500 bg-rose-500/10' : 'text-text-dim hover:text-rose-500 hover:bg-rose-500/10'}`}
                              title="تفضيل"
                            >
                              <HeartIcon size={18} fill={isFavorited ? 'currentColor' : 'none'} />
                            </button>
                            <div className="w-px h-4 bg-text-main/10"></div>
                            <button 
                              onClick={() => saveProgress(ayah, selectedSurah)}
                              className="p-2 rounded-xl text-text-dim hover:text-accent hover:bg-accent/10 transition-all"
                              title="حفظ التقدم"
                            >
                              <Bookmark size={18} />
                            </button>
                          </div>
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
