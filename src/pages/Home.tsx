import { motion } from 'motion/react';
import { Heart, ArrowLeft, Book, MessageCircle, Moon } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="pt-24 pb-12 min-h-screen relative">
      <div className="atmosphere"></div>
      
      {/* Hero Section */}
      <section className="relative px-4 mb-20">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="immersive-hero p-10 md:p-16 rounded-[40px] relative overflow-hidden text-center shadow-primary/20"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Moon size={160} fill="currentColor" className="text-accent" />
            </div>

            <div className="relative z-10">
              <span className="inline-block text-accent font-bold tracking-[3px] uppercase text-sm mb-6 drop-shadow-sm">
                آية اليوم
              </span>
              <h1 className="quran-text text-4xl md:text-6xl font-bold mb-8 leading-relaxed">
                "إِنَّ هَٰذَا الْقُرْآنَ يَهْدِي لِلَّتِي هِيَ أَقْوَمُ"
              </h1>
              <p className="text-text-dim text-lg md:text-xl font-medium mb-12 italic">
                سورة الإسراء - آية ٩
              </p>
              
              <div className="flex flex-wrap justify-center gap-6">
                <Link
                  to="/quran"
                  className="btn-primary flex items-center gap-3 shadow-[0_10px_25px_rgba(251,191,36,0.3)] hover:-translate-y-1"
                >
                  استكمال القراءة
                  <ArrowLeft size={20} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "يوم مستمر", value: "٤٢", icon: Moon },
            { label: "صفحة منتهية", value: "١٨٥", icon: Book },
            { label: "سورة محفوظة", value: "١٢", icon: Heart },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="stat-card glass-card p-8 rounded-3xl group hover:border-accent/20"
            >
              <stat.icon className="text-accent/20 group-hover:text-accent transition-colors mb-4" size={24} />
              <span className="stat-value text-accent text-5xl font-bold block mb-2">{stat.value}</span>
              <span className="stat-label text-text-dim text-xs tracking-widest uppercase font-bold">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-7xl mx-auto px-4 mb-20">
        <h3 className="text-2xl font-bold text-text-main mb-8 flex items-center gap-3">
          <span className="w-1.5 h-6 bg-accent rounded-full"></span>
          روتين اليوم
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {[
            { 
              title: "القرآن الكريم", 
              desc: "قراءة واستماع لأشهر القراء وتلاوات خاشعة.", 
              icon: Book, 
              path: "/quran",
              progress: 100,
              pText: "مكتمل"
            },
            { 
              title: "تفسير سورة مريم", 
              desc: "متابعة التفسير الميسر والتدبر في الآيات.", 
              icon: MessageCircle, 
              path: "/tafseer",
              progress: 45,
              pText: "٤٥٪"
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ x: 10 }}
              className="p-8 rounded-[32px] glass-card flex flex-col sm:flex-row items-center gap-8 border-r-4 border-accent relative group"
            >
              <div className={`w-20 h-20 bg-accent/5 text-accent rounded-2xl flex shrink-0 items-center justify-center group-hover:scale-110 transition-transform`}>
                <item.icon size={36} />
              </div>
              <div className="flex-1 text-center sm:text-right">
                <h3 className="text-2xl font-bold text-text-main mb-2">{item.title}</h3>
                <p className="text-text-dim mb-6 text-sm leading-relaxed">{item.desc}</p>
                <div className="flex items-center gap-4">
                  <div className="h-2 flex-1 bg-black/5 dark:bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.progress}%` }}
                      className="h-full bg-accent"
                    />
                  </div>
                  <span className="text-accent font-bold text-sm min-w-[50px]">{item.pText}</span>
                </div>
              </div>
              <Link to={item.path} className="absolute inset-0 z-10 opacity-0" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Legacy Charity Footer */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="text-center p-8 rounded-3xl border border-black/5 dark:border-white/5 bg-text-main/[0.01]">
          <p className="text-text-dim italic leading-loose text-sm font-medium">
            هذا الموقع صدقة جارية لجميع أموات المسلمين. اللهم اغفر للموتى وعافهم واعف عنهم، وتغمدهم بواسع رحمتك.
          </p>
        </div>
      </section>
    </div>
  );
}
