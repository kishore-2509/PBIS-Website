import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const testimonials = [
  {
    quote: "Having PBI on board is always reassuring because billing is where our business risk is. They repeatedly deliver with a no-nonsense, error-free approach.",
    author: "Physician, New Jersey",
  },
  {
    quote: "Great businesses prove their worth and I now recommend PBI myself — excellent service, competitive pricing, and outstanding personal care.",
    author: "Data Entry Company, London",
  },
  {
    quote: "PBI has consistently understood our needs in this complex industry and always gets it right, first time and on time.",
    author: "COO, TPA in Florida",
  }
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <h3 className="text-primary text-2xl font-bold tracking-[0.2em] mb-4">
            Testimonials
          </h3>
          <div className="h-1 w-24 bg-primary  rounded-full mx-auto"></div>
          {/* <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#1A1A1A] max-w-4xl"
          >
            <span className="text-[#0A3161]">Testimonials (Curated)</span> 
          </motion.h2> */}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className="relative p-10 rounded-[3rem] bg-[#E5E6EB] hover:bg-primary transition-all duration-500 flex flex-col h-full min-h-[480px] group cursor-default overflow-hidden"
            >
              <h3 className="text-xl font-extrabold mb-8 text-[#1A1A1A] group-hover:text-white transition-colors duration-300 leading-snug pr-4">
                {t.author}
              </h3>
              
              <p className="text-[#4B4B4B] group-hover:text-white/90 transition-colors duration-300 text-lg leading-relaxed mb-12 flex-grow font-medium">
                {t.quote}
              </p>
              
              <div className="flex items-center mt-auto pb-4">
                <span className="font-bold text-base flex items-center gap-2 text-primary group-hover:text-white transition-colors duration-300 cursor-pointer hover:opacity-80">
                  Learn more
                </span>
              </div>

              {/* White Cutout Circle */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white rounded-full transition-transform duration-500 group-hover:scale-110" />

              {/* The circular button at the bottom right */}
              <div className="absolute bottom-2 right-2 p-2">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-primary group-hover:bg-primary rounded-full flex items-center justify-center shadow-lg transition-all duration-500 group-hover:scale-105 group-hover:rotate-12">
                   <ArrowUpRight className="w-8 h-8 md:w-10 md:h-10 text-white group-hover:text-white transition-colors duration-300" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
