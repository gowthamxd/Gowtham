import ProductCard from "./ProductCard";
import { Product } from "../types";

const featuredProducts: Product[] = [
  {
    id: "1",
    name: "Striker Style",
    price: 999,
    image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=800&auto=format&fit=crop",
    tag: "New Arrival",
  },
  {
    id: "2",
    name: "Elite Blue",
    price: 1099,
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "3",
    name: "Phantom Black",
    price: 1299,
    image: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?q=80&w=800&auto=format&fit=crop",
    tag: "Limited Edition",
  },
];

const bestsellers: Product[] = [
  {
    id: "4",
    name: "Velocity Red",
    price: 1199,
    image: "https://images.unsplash.com/photo-1551958219-acbc608c6377?q=80&w=800&auto=format&fit=crop",
    tag: "🔥 Popular",
  },
  {
    id: "5",
    name: "Apex White",
    price: 999,
    image: "https://images.unsplash.com/photo-1518091043644-c1d445bcc97a?q=80&w=800&auto=format&fit=crop",
    tag: "Top Rated",
  },
  {
    id: "6",
    name: "Midnight Pro",
    price: 1499,
    image: "https://images.unsplash.com/photo-1543351611-58f69d7c1781?q=80&w=800&auto=format&fit=crop",
    tag: "🔥 Popular",
  },
];

export default function ProductGrid({ title, products, showCta = false }: { title: string, products: Product[], showCta?: boolean }) {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-black">{title}</h2>
            <div className="w-20 h-1 bg-accent mt-4" />
          </div>
          {showCta && (
            <button className="hidden md:block text-sm font-bold uppercase tracking-widest border-b-2 border-accent pb-1 hover:text-accent transition-colors">
              Shop All Jerseys
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {showCta && (
          <div className="mt-12 text-center md:hidden">
            <button className="w-full py-4 border border-white/10 text-sm font-bold uppercase tracking-widest hover:bg-white/5 transition-colors">
              Shop All Jerseys
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export { featuredProducts, bestsellers };
