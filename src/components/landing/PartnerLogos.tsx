import { motion } from "framer-motion";

import logo1 from "@/assets/683507420ad28a1f237a820d_office_ally_pimary_logo-1-1.webp";
import logo2 from "@/assets/EPIC2.webp";
import logo3 from "@/assets/image-1-1-1024x196.webp";
import logo4 from "@/assets/image-2-1.webp";
import logo5 from "@/assets/image-3-1.webp";
import logo6 from "@/assets/logo-2.webp";
import logo7 from "@/assets/logo10.webp";
import logo8 from "@/assets/logo11-1024x422.webp";
import logo9 from "@/assets/WhatsApp-Image-2025-12-20-at-6.33.58-PM-1024x209.webp";

const partners = [
  logo1, logo2, logo3, logo4, logo5, logo6, logo7, logo8, logo9
];

// We triple the array to ensure smooth infinite scrolling
const repeatedPartners = [...partners, ...partners, ...partners];

export const PartnerLogos = () => {
  return (
    <section className="py-12 border-b border-border/50 bg-background overflow-hidden">
      <div className="container mx-auto px-6 mb-12 text-center">
        <h3 className="text-3xl font-bold text-foreground">Some of the systems we work with</h3>
      </div>
      <div className="relative w-full flex overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        
        <motion.div
          animate={{ x: ["0%", "-33.333%"] }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
          className="flex flex-nowrap items-center gap-16 md:gap-24 whitespace-nowrap min-w-max"
        >
          {repeatedPartners.map((partnerSrc, i) => (
            <div key={i} className="flex items-center justify-center min-w-[200px]">
              <img src={partnerSrc} alt={`Partner System ${i}`} className="max-h-14 md:max-h-20 w-auto object-contain" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
