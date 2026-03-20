import { motion } from "motion/react";

export default function FinalCta() {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      {/* Background Text */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none">
        <span className="text-[30vw] font-black italic tracking-tighter leading-none">SWFT</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-6xl md:text-9xl font-black mb-12 leading-none tracking-tighter">
            START YOUR <br /> <span className="text-accent italic">GAME</span>
          </h2>
          <button className="px-16 py-6 bg-accent text-white font-black uppercase tracking-[0.2em] text-lg hover:bg-accent/90 transition-all transform hover:scale-105 active:scale-95 shadow-2xl shadow-accent/20">
            Shop Jerseys Now
          </button>
        </motion.div>
      </div>
    </section>
  );
}
