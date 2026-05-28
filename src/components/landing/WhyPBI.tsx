import { motion } from "framer-motion";
import { Bot, BarChart3, ShieldCheck, Globe, UserCheck } from "lucide-react";

const points = [
  {
    icon: Bot,
    title: "AI-assisted coding and claims processing",
    description: "Leveraging advanced artificial intelligence to ensure precision in coding and speed in claims lifecycle management.",
  },
  {
    icon: BarChart3,
    title: "Real-time analytics and revenue dashboards",
    description: "Instant access to critical financial metrics and performance data for informed decision-making.",
  },
  {
    icon: ShieldCheck,
    title: "HIPAA-compliant infrastructure",
    description: "Zero-compromise security protocols ensuring total data protection and regulatory compliance.",
  },
  {
    icon: Globe,
    title: "Global Delivery Model",
    description: "A seamless onshore & offshore model designed for maximum efficiency and 24/7 operational continuity.",
  },
  {
    icon: UserCheck,
    title: "Dedicated Account Management",
    description: "Personalized support and strategic partnership — we are an extension of your team, not just a helpdesk.",
  },
];

export const WhyPBI = () => {
  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h3 className="text-primary text-2xl font-bold tracking-[0.2em] mb-4">
            Why PBIS
          </h3>
          <div className="h-1 w-24 bg-primary mb-8 rounded-full mx-auto"></div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
            Built for Results. <span className="text-primary">Powered by Intelligence.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-[#F8F9FA] border border-transparent hover:border-primary/20 hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-500">
                <point.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-500" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors duration-500">
                {point.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
