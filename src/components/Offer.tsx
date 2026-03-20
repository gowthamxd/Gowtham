import { motion } from "motion/react";

export default function Offer() {
  return (
    <section className="py-20 bg-accent overflow-hidden relative">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 text-[20rem] font-black leading-none select-none pointer-events-none -translate-x-1/4 -translate-y-1/4">
          SWFT
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-4">
              GET 10% OFF <br className="hidden md:block" /> YOUR FIRST ORDER
            </h2>
            <p className="text-white/80 font-medium uppercase tracking-widest">
              Join the elite squad today.
            </p>
          </div>
          
          <div className="flex w-full md:w-auto">
            <input 
              type="email" 
              placeholder="ENTER YOUR EMAIL" 
              className="bg-white/10 border border-white/20 px-6 py-4 text-white placeholder:text-white/50 focus:outline-none focus:bg-white/20 transition-all w-full md:w-80 font-bold"
            />
            <button className="bg-white text-accent px-8 py-4 font-black uppercase tracking-widest hover:bg-secondary hover:text-white transition-all">
              Shop Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
