import { motion } from "motion/react";
import { Product } from "../types";
import { ShoppingCart } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group relative bg-secondary border border-white/5 overflow-hidden"
    >
      {/* Tag */}
      {product.tag && (
        <div className="absolute top-4 left-4 z-10 bg-accent text-white text-[10px] font-black uppercase px-2 py-1 tracking-tighter">
          {product.tag}
        </div>
      )}

      {/* Image Container */}
      <div className="aspect-[4/5] overflow-hidden bg-[#1a1a1c]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        {/* Quick Add Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/80 to-transparent">
          <button className="w-full py-3 bg-white text-black font-bold uppercase text-xs flex items-center justify-center gap-2 hover:bg-accent hover:text-white transition-colors">
            <ShoppingCart size={14} />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-6">
        <h3 className="text-lg mb-1 group-hover:text-accent transition-colors">{product.name}</h3>
        <p className="text-white/50 font-mono text-sm">₹{product.price.toLocaleString()}</p>
      </div>
    </motion.div>
  );
}
