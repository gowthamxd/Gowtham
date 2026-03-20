export default function Footer() {
  return (
    <footer className="bg-secondary pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="col-span-1 lg:col-span-1">
            <span className="text-3xl font-black tracking-tighter italic mb-6 block">SWFT</span>
            <p className="text-white/50 text-sm leading-relaxed mb-8">
              Premium football jerseys built for performance, speed, and elite confidence. Join the SWFT movement.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Shop</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><a href="#" className="hover:text-accent transition-colors">All Jerseys</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Bestsellers</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Accessories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><a href="#" className="hover:text-accent transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Newsletter</h4>
            <p className="text-white/50 text-xs mb-4">Subscribe to get special offers and once-in-a-lifetime deals.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="EMAIL" 
                className="bg-background border border-white/10 px-4 py-3 text-xs w-full focus:outline-none focus:border-accent transition-colors"
              />
              <button className="bg-accent text-white px-6 py-3 text-xs font-bold uppercase">Join</button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/5 gap-6">
          <p className="text-white/30 text-[10px] uppercase tracking-widest font-bold">
            © 2026 SWFT ATHLETICS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <a key={item} href="#" className="text-white/30 text-[10px] uppercase tracking-widest font-bold hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
