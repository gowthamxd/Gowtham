import { ShieldCheck, Wind, Zap, Truck } from "lucide-react";

const features = [
  {
    title: "Premium Quality",
    description: "Elite grade materials for the modern athlete.",
    icon: ShieldCheck,
  },
  {
    title: "Breathable Fabric",
    description: "Stay cool under pressure with advanced ventilation.",
    icon: Wind,
  },
  {
    title: "Game Ready Fit",
    description: "Tailored for maximum movement and performance.",
    icon: Zap,
  },
  {
    title: "Fast Delivery",
    description: "Get your gear in record time, worldwide.",
    icon: Truck,
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-background border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-6 border border-white/5 group-hover:border-accent/50 transition-colors">
                <feature.icon className="text-accent" size={28} />
              </div>
              <h3 className="text-xl mb-3 tracking-tight">{feature.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
