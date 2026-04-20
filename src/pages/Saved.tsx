import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bookmark, Heart, Trash2, Clock, BookOpen, ChevronLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { collection, query, getDocs, deleteDoc, doc, getDoc } from 'firebase/firestore';

interface Favorite {
  id: string;
  surahNumber: number;
  ayahNumber: number;
  surahName: string;
  text: string;
  createdAt: any;
}

export default function Saved() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [lastRead, setLastRead] = useState<{ surah: number, ayah: number, updatedAt: any } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadSavedData();
    } else {
      setLoading(false);
    }
  }, [user]);

  const loadSavedData = async () => {
    if (!user) return;
    setLoading(true);
    try {
      // Load Favorites
      const favQuery = query(collection(db, 'users', user.uid, 'favorites'));
      const favSnap = await getDocs(favQuery);
      const favs: Favorite[] = [];
      favSnap.forEach(doc => {
        favs.push({ id: doc.id, ...doc.data() } as Favorite);
      });
      setFavorites(favs.sort((a, b) => b.createdAt?.seconds - a.createdAt?.seconds));

      // Load Last Read
      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        const data = userSnap.data();
        if (data.lastReadSurah) {
          setLastRead({
            surah: data.lastReadSurah,
            ayah: data.lastReadAyah,
            updatedAt: data.updatedAt
          });
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = async (id: string) => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, 'users', user.uid, 'favorites', id));
      setFavorites(prev => prev.filter(f => f.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) {
    return (
      <div className="pt-32 pb-12 px-4 max-w-3xl mx-auto min-h-screen text-center">
        <div className="atmosphere"></div>
        <div className="glass-card p-12 rounded-[40px] border border-text-main/5 relative z-10">
          <Bookmark size={64} className="mx-auto text-accent mb-8 opacity-20" />
          <h2 className="text-3xl font-bold text-text-main mb-4">سجل دخولك لحفظ بياناتك</h2>
          <p className="text-text-dim text-lg mb-8">يجب عليك تسجيل الدخول لتتمكن من حفظ الآيات ومتابعة تقدمك في القراءة.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-12 px-4 max-w-5xl mx-auto min-h-screen relative">
      <div className="atmosphere"></div>
      
      <header className="mb-16 relative z-10 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-text-main mb-6 flex items-center justify-center gap-4">
          <Bookmark className="text-accent drop-shadow-[0_0_15px_rgba(251,191,36,0.3)]" size={42} />
          المحفوظات
        </h1>
        <p className="text-text-dim font-medium">سجل تلاوتك والآيات التي اخترتها</p>
      </header>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 gap-6">
          <div className="w-14 h-14 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
          <p className="text-text-dim font-medium">جاري جلب بياناتك...</p>
        </div>
      ) : (
        <div className="space-y-12 relative z-10">
          
          {/* Last Read Section */}
          {lastRead && (
            <section>
              <div className="flex items-center gap-3 mb-6">
                <Clock className="text-indigo-400" size={24} />
                <h2 className="text-2xl font-bold text-text-main">آخر ما قرأت</h2>
              </div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-8 rounded-[32px] border border-indigo-500/10 flex items-center justify-between group hover:border-indigo-500/30 transition-all"
              >
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                    <BookOpen size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-text-main mb-1">سورة {lastRead.surah}</h3>
                    <p className="text-text-dim">توقفت عند الآية رقم {lastRead.ayah}</p>
                    <p className="text-[10px] text-text-dim opacity-40 uppercase tracking-widest mt-2">
                       {lastRead.updatedAt?.toDate().toLocaleString('ar-EG')}
                    </p>
                  </div>
                </div>
                <div className="text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                   <ChevronLeft size={32} />
                </div>
              </motion.div>
            </section>
          )}

          {/* Favorites Section */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <Heart className="text-rose-500" size={24} fill="currentColor" />
              <h2 className="text-2xl font-bold text-text-main">الآيات المفضلة</h2>
            </div>

            {favorites.length === 0 ? (
              <div className="glass-card p-16 rounded-[40px] border border-text-main/5 text-center">
                <p className="text-text-dim text-lg italic">لم تقم بإضافة أي آيات للمفضلة بعد.</p>
              </div>
            ) : (
              <div className="grid gap-6">
                <AnimatePresence>
                  {favorites.map((fav) => (
                    <motion.div
                      key={fav.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="glass-card p-8 rounded-[32px] border border-text-main/5 relative group overflow-hidden"
                    >
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                          <span className="text-accent font-bold text-lg">سورة {fav.surahName} - آية {fav.ayahNumber}</span>
                          <button 
                            onClick={() => removeFavorite(fav.id)}
                            className="p-2 text-text-dim hover:text-rose-500 hover:bg-rose-500/10 rounded-xl transition-all"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                        <p className="quran-text text-2xl md:text-3xl text-text-main leading-relaxed text-right">
                          {fav.text}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </section>

        </div>
      )}
    </div>
  );
}
