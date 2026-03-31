import { motion } from 'motion/react';

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section className="bg-[var(--color-brand-dark)] pt-40 pb-24 md:pt-48 md:pb-32 px-6 relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto text-center relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="inline-block mb-6">
            <span className="text-[var(--color-brand-accent)] text-[14px] font-medium uppercase tracking-[0.05em]">
              YOQILG'I SHAHOBCHALARI UCHUN
            </span>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants}
            className="text-white text-5xl md:text-[64px] font-bold leading-[1.1] tracking-[-0.02em] mb-8 whitespace-pre-line"
          >
            {"Shahobchangizni\nreal vaqtda boshqaring"}
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="text-[#9E9E9E] text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-[1.6]"
          >
            NabysPetrol — kassir nazorati, moliyaviy tahlil va Telegram orqali ogohlantirish. Bitta platformada. Oyiga atigi $39.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <a href="https://t.me/oyatillonabijonov" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-[var(--color-brand-accent)] hover:bg-[var(--color-brand-accent-hover)] text-white px-8 py-4 rounded-full font-medium transition-colors text-lg text-center">
              Bepul boshlash
            </a>
            <a href="https://t.me/oyatillonabijonov" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-transparent border border-white text-white hover:bg-white/10 px-8 py-4 rounded-full font-medium transition-colors text-lg text-center">
              Demo ko'rish
            </a>
          </motion.div>
          
          {/* Minimal Dashboard Mockup */}
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
            className="relative max-w-4xl mx-auto bg-[#222222] rounded-t-2xl border border-white/10 border-b-0 p-6 pt-8 shadow-2xl overflow-hidden h-[300px] md:h-[400px]"
          >
            <div className="absolute top-4 left-4 flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-6 h-full">
              <div className="col-span-2 flex flex-col gap-4">
                <div className="h-24 bg-white/5 rounded-lg w-full"></div>
                <div className="flex-1 bg-white/5 rounded-lg w-full flex items-end p-4 gap-2">
                  {[40, 70, 45, 90, 65, 85, 100, 55, 75].map((h, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 1, delay: 1.5 + (i * 0.1), ease: "easeOut" }}
                      className="flex-1 bg-[var(--color-brand-accent)]/80 rounded-t-sm"
                    ></motion.div>
                  ))}
                </div>
              </div>
              <div className="col-span-1 flex flex-col gap-4">
                <div className="h-32 bg-white/5 rounded-lg w-full"></div>
                <div className="flex-1 bg-white/5 rounded-lg w-full"></div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

