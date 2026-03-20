import { Instagram } from "lucide-react";

const socialImages = [
  "https://images.unsplash.com/photo-1511886929837-354d827aae26?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1552667466-07770ae110d0?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1579952318543-7de388a47005?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?q=80&w=800&auto=format&fit=crop",
];

export default function SocialProof() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4">JOIN THE SQUAD</h2>
          <p className="text-white/50 uppercase tracking-widest font-bold flex items-center justify-center gap-2">
            <Instagram size={18} /> @SWFT_OFFICIAL
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {socialImages.map((img, index) => (
            <div key={index} className="aspect-square overflow-hidden group relative">
              <img
                src={img}
                alt={`Social ${index}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram size={32} className="text-white" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="px-10 py-4 border border-white/10 font-bold uppercase tracking-widest hover:bg-white/5 transition-colors">
            Follow Us
          </button>
        </div>
      </div>
    </section>
  );
}
