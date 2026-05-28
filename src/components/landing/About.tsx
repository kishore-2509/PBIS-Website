import { motion } from "framer-motion";
import { mediaService } from "@/services/mediaService";

export const About = () => (
  <section id="about" className="py-16 relative overflow-hidden bg-white">
    {/* Background with Overlay */}
    <div className="absolute inset-0 z-0">
      <img
        src={mediaService.images.healthcareBpoBg}
        alt="Healthcare BPO Background"
        className="w-full h-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/40 to-white/60" />
    </div>

    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center max-w-4xl mx-auto"
      >
        {/* Heading */}
        <div className="mb-6 flex flex-col items-center">
          <h3 className="text-primary text-2xl font-bold tracking-[0.2em] mb-4">
            Who We Are
          </h3>
          <div className="h-1 w-24 bg-primary mb-8 rounded-full"></div>
        </div>

        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-extrabold text-[#0A2161] tracking-tight leading-tight mb-8">
          The Future of Healthcare BPO is Here
        </h2>

        {/* Paragraph */}
        <p className="text-xl md:text-2xl text-[#0A2161]/90 font-medium leading-tight">
          Phoenix Business Initiatives (PBI) combines deep healthcare expertise with advanced AI and automation to maximize revenue with speed, precision, and transparency.
          We are not just a service provider — we are your intelligent revenue partner.
        </p>
      </motion.div>
    </div>
  </section>
);
