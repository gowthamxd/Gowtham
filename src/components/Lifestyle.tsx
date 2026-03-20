import { motion } from "motion/react";

export default function Lifestyle() {
  return (
    <section className="relative h-[80vh] w-full flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=2000&auto=format&fit=crop"
          alt="Football Player"
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-sm mb-4 block">
              Performance First
            </span>
            <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
              BUILT FOR <br /> PERFORMANCE
            </h2>
            <p className="text-white/70 text-lg mb-10 font-medium">
              Engineered with the latest moisture-wicking technology to keep you dry and comfortable from kickoff to the final whistle.
            </p>
            <button className="px-10 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-accent hover:text-white transition-all">
              Explore Tech
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
