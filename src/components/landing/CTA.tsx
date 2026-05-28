import { motion } from "framer-motion";
import { ArrowRight, Target, ShieldCheck, Cpu, Users } from "lucide-react";
import { mediaService } from "@/services/mediaService";

const features = [
  {
    icon: Target,
    title: "Scalable Solutions",
    desc: "Flexible healthcare workforce that grows with your needs, irrespective of the size and complexity of your operations.",
    video: mediaService.videos.v3,
  },
  {
    icon: ShieldCheck,
    title: "Accuracy & Compliance",
    desc: "99.5%+ accuracy rates backed by rigorous quality assurance and full HIPAA compliance at every step of the process.",
    video: mediaService.videos.v2,
  },
  {
    icon: Cpu,
    title: "Technology-Enabled",
    desc: "AI-powered workflows, Robotic Process Automation (RPA) and real-time analytics that drive measurable operational gains.",
    video: mediaService.videos.v1,
  },
  {
    icon: Users,
    title: "Domain Expertise",
    desc: "Specialization in coding, billing, denial management, medical record digitization and clinical documentation workflows.",
    video: mediaService.videos.v3,
  },
];

export const CTA = () => {
  return (
    <>
      {/* Extended Arm Features Section */}
      <section className="py-24 bg-[#F4F5F7] perspective-1000">
        <div className="container mx-auto px-6 max-w-[1400px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black text-foreground leading-tight mb-4">
              Your Extended Arm in <br className="hidden md:block" />
              <span className="text-primary">Healthcare Operations</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mt-6">
              Phoenix Business Initiatives (PBI) is a technology-driven
              healthcare back office services company delivering excellence in
              Revenue Cycle Management, clinical support, and digital process
              automation for healthcare organizations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group h-[420px] [perspective:1000px] cursor-pointer"
              >
                <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  {/* Front of Card */}
                  <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] bg-white rounded-3xl p-8 shadow-xl shadow-black/5 border border-border/40 flex flex-col">
                    <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary/20 shrink-0">
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-foreground font-bold text-[22px] leading-snug mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-[15px] leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>

                  {/* Back of Card (Video) */}
                  <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-3xl overflow-hidden shadow-2xl shadow-primary/30 border border-primary/20">
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover"
                    >
                      <source src={feature.video} type="video/mp4" />
                    </video>
                    {/* Overlay to ensure text readability */}
                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-8 text-center">
                      <feature.icon className="w-16 h-16 text-white mb-6 animate-pulse drop-shadow-md" />
                      <h3 className="text-white font-bold text-2xl mb-4 drop-shadow-md">
                        {feature.title}
                      </h3>
                      <button className="px-8 py-3 bg-white text-primary rounded-full font-bold text-base hover:scale-105 transition-transform mt-4 shadow-xl">
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blue CTA Section */}
      <section className="py-2 bg-[#f5f5f5] relative overflow-hidden">
        {/* Abstract Shapes */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <circle cx="200" cy="200" r="150" fill="white" />
          </svg>
        </div>

        {/* <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-black text-[#0A3161] mb-8 leading-tight">
              Ready to transform your healthcare operations?
            </h2>
            <p className="text-[#0A3161] text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
              Join hundreds of healthcare partners who have optimized their
              revenue cycle with our AI-driven solutions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="px-10 py-5 rounded-full bg-white text-primary font-bold text-lg hover:scale-105 transition-transform shadow-xl flex items-center justify-center gap-2">
                Get Started Now <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-10 py-5 rounded-full bg-white border-2 border-white/30 text-[#0A3161] font-bold text-lg hover:bg-white/10 transition-colors">
                Talk to an Expert
              </button>
            </div>
          </motion.div>
        </div> */}
      </section>
    </>
  );
};
