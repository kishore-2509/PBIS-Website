import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Headset, FileText, ShieldAlert, TrendingUp } from "lucide-react";
import careersVideo from "@/assets/14999564_1920_1080_25fps.mp4";

const roles = [
  {
    title: "Medical Coding",
    desc: "Medical Coder",
    icon: FileText,
  },
  {
    title: "Medical Billing",
    desc: "Charge Entry, Payment Posting",
    icon: TrendingUp,
  },
  {
    title: "AR Caller",
    desc: "Expert patient and payer communication to drive collections.",
    icon: Headset,
  },
  {
    title: "AR Analyst",
    desc: "In-depth analysis of accounts receivable to optimize revenue.",
    icon: ShieldAlert,
  },
];

export const Careers = () => (
  <section id="careers" className="pt-24 pb-12">
    <div className="container mx-auto px-6 relative">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
        {/* Left Side: Sticky Content (Title & Video) */}
        <div className="flex flex-col items-center w-full lg:w-1/2 lg:sticky lg:top-32 flex flex-col gap-8 lg:pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <span className="text-primary text-2xl font-bold tracking-[0.2em]">
              Careers
            </span>
            <div className="h-1 w-24 bg-primary mt-2 mb-8 rounded-full"></div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight leading-tight mt-3 mb-4">
              Build your future with PBIS
            </h2>
            <p className="text-muted-foreground text-lg">
              Join a team shaping the next decade of intelligent healthcare
              operations.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="w-full min-h-[350px] lg:min-h-[450px] rounded-3xl overflow-hidden shadow-elegant border border-border/60 relative group bg-card"
          >
            {/* Background Video */}
            <video
              src={careersVideo}
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover transition-all duration-700 scale-105 group-hover:scale-100"
            />

            {/* Neutral Text Protection Overlay */}
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-90 transition-opacity duration-500" />

            {/* Text Content Overlay */}
            <div className="absolute bottom-8 left-8 right-8 z-10">
              <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-3 leading-tight">
                Empowering Healthcare Professionals
              </h3>
              <p className="text-white/80 text-sm md:text-base leading-relaxed">
                Join us in transforming the way medical revenue cycles are
                managed globally. We are building the future.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Scrolling Cards Track */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6 lg:pt-8 lg:pb-32">
          {roles.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
              whileHover={{ x: -8, scale: 1.02 }}
              className="group p-8 md:p-10 rounded-3xl bg-card border border-border/60 shadow-elegant flex flex-col relative overflow-hidden cursor-pointer"
            >
              {/* Subtle gradient background glow on hover */}
              <div className="absolute inset-0" />

              <div className="relative z-10 flex flex-col md:flex-row gap-6 md:items-center justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-primary-soft flex items-center justify-center mb-6 shadow-sm ">
                    <r.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-extrabold text-2xl mb-3 text-foreground leading-tight">
                    {r.title}
                  </h3>
                  <p className="text-base text-muted-foreground leading-relaxed max-w-sm">
                    {r.desc}
                  </p>
                </div>

                <div className="mt-4 md:mt-0 md:min-w-[140px]">
                  <Button
                    variant="outline"
                    className="w-full md:w-auto rounded-xl group-hover:bg-[#0A3161] group-hover:text-white group-hover:border-[#0A3161] transition-all duration-300 shadow-sm border-border/80 px-8 py-6 text-base font-semibold"
                  >
                    Apply Now
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
