import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const news = [
  {
    title: "PBIS Global Showcases AI RCM Suite at HIMSS 2026",
    date: "2026-04-15",
    image: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "PBIS Wins Dual 2026 Healthcare Innovation Awards",
    date: "2026-03-30",
    image: "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "PBIS Launches AI Denial Prediction Engine",
    date: "2026-03-27",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "PBIS Expands Coding Operations to Three New Regions",
    date: "2026-01-06",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
  },
];

export const News = () => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="news" className="py-10">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-primary text-2xl font-bold tracking-[0.2em]">Newsroom</span>
          <div className="h-1 w-24 bg-primary mb-8 rounded-full mx-auto mt-2"></div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight leading-tight mt-3 mb-4">Latest from <span className="text-primary">PBIS Global</span></h2>
          <p className="text-muted-foreground text-lg">Hover any story to preview</p>
        </motion.div>

        <div className="relative w-full rounded-3xl bg-card border border-border/60 shadow-card">
          {news.map((n, i) => (
            <div
              key={n.title}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`relative flex items-center justify-between gap-4 px-6 md:px-10 py-6 border-b border-border/60 last:border-b-0 transition-colors duration-300 first:rounded-t-3xl last:rounded-b-3xl ${
                hovered === i ? "bg-primary-soft/60" : ""
              }`}
            >
              <h3 className="font-semibold text-base md:text-lg flex-1 min-w-0 truncate">{n.title}</h3>
              <span className="hidden sm:block text-sm text-muted-foreground font-medium tabular-nums">{n.date}</span>
              <Button variant="outline" size="sm" className="rounded-full shrink-0">Read More</Button>

              <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-10">
                <motion.img
                  src={n.image}
                  alt=""
                  loading="lazy"
                  initial={false}
                  animate={{
                    opacity: hovered === i ? 1 : 0,
                    scale: hovered === i ? 1 : 0.9,
                    y: hovered === i ? 0 : 10,
                  }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="ml-24 md:ml-48 w-64 md:w-96 h-40 md:h-56 object-cover rounded-xl shadow-elegant border-2 border-background"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
