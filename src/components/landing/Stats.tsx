import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

interface CounterProps {
  value: number;
  suffix?: string;
  decimals?: number;
}

const Counter = ({ value, suffix = "", decimals = 0 }: CounterProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 100,
  });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    } else {
      motionValue.set(0);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      if (ref.current) {
        (ref.current as HTMLElement).textContent =
          Intl.NumberFormat("en-US", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          }).format(latest) + suffix;
      }
    });
    return () => unsubscribe();
  }, [springValue, suffix, decimals]);

  return <span ref={ref}>0{suffix}</span>;
};

const stats = [
  {
    label: "Clean Claims Rate",
    value: 98,
    suffix: "%+",
  },
  {
    label: "Reduction in Denial Rate",
    value: 40,
    suffix: "%",
  },
  {
    label: "Average Turnaround Time",
    value: 72,
    suffix: " Hrs",
  },
  {
    label: "HIPAA Compliant Operations",
    value: 100,
    suffix: "%",
  },
];

export const Stats = () => {
  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4"
          >
            <span className="text-primary text-2xl font-bold tracking-[0.2em]">
              Performance
            </span>
            <div className="h-1 w-24 bg-primary mt-2 mb-8 rounded-full mx-auto"></div>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-extrabold text-[#0A2161] tracking-tight leading-tight max-w-4xl"
          >
            Measured by <span className="text-primary">Impact.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative p-12 rounded-[3.5rem] bg-[#F4F5F7] hover:bg-primary transition-all duration-500 flex flex-col items-center justify-center text-center cursor-default shadow-sm hover:shadow-2xl hover:shadow-primary/20"
            >
              <div className="text-3xl md:text-4xl font-black text-[#0A3161] group-hover:text-white transition-colors duration-500 mb-6">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>

              <div className="w-16 h-1 bg-primary group-hover:bg-white/30 rounded-full mb-6 transition-colors duration-500" />

              <p className="text-[#0A3161] group-hover:text-white/90 transition-colors duration-500 text-lg font-extrabold uppercase tracking-widest leading-tight">
                {stat.label}
              </p>

              {/* Decorative element like testimonials */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
