import { motion } from "framer-motion";
import {
  Award,
  BarChart,
  Medal,
  ShieldCheck,
  Sliders,
  Focus,
  Gem,
  Headset,
  Eye,
  HeartPulse,
} from "lucide-react";
import aboutTeam from "@/assets/about-team.webp";
import efficiency from "@/assets/ai-efficiency.webp";
import medicalBilling from "@/assets/medicalbilling.png.webp";
import deliveryservices from "@/assets/delivery.png.webp";
import precision from "@/assets/precision.png.webp";
import techWorkflow from "@/assets/tech-workflow.webp";
import measure from "@/assets/mesurement.webp";
import perform from "@/assets/perform.webp";
import intergrity from "@/assets/intergrity.webp";
import bespoke from "@/assets/bespoke.webp";

import quality from "@/assets/quality.webp";
import support from "@/assets/support.webp";

const items = [
  { icon: Award, title: "AI-powered operational efficiency", image: efficiency },
  {
    icon: BarChart,
    title: "Deep expertise in Medical Billing, Coding & RCM",
    image: medicalBilling,
  },
  {
    icon: Medal,
    title: "Data-driven decision making and measurable outcomes",
    image: perform,
  },
  {
    icon: ShieldCheck,
    title: "Transparent and compliance-focused processes",
    image: intergrity,
  },
  {
    icon: Sliders,
    title: "Scalable and customized delivery models",
    image: deliveryservices,
  },
  {
    icon: Focus,
    title: "Highly skilled and certified healthcare professionals",
    image: aboutTeam,
  },
  {
    icon: Gem,
    title: "Precision-driven execution with attention to detail",
    image: precision,
  },
  {
    icon: Headset,
    title:
      "Strong focus on quality, turnaround time, and financial performance",
    image: support,
  },
  {
    icon: Eye,
    title: "Technology-enabled workflows for higher accuracy and productivity",
    image: techWorkflow,
  },
  {
    icon: HeartPulse,
    title: "Reliable partnership approach with long-term commitment",
    image: bespoke,
  },
];

export const WhyPbis = () => (
  <section id="why-pbis" className="py-16 bg-white">
    <div className="container mx-auto px-6">
      <div className="flex flex-col lg:flex-row gap-16 items-start">
        <div className="lg:w-1/3 sticky top-32">
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter text-[#0A2161] leading-none mb-8 ">
            Why <br /> Choose <br />
            <span className="text-primary">PBIS Global?</span>
          </h2>
          <p className="mt-8 text-xl text-gray-500 max-w-sm leading-relaxed">
            We combine healthcare expertise, intelligent automation, AI-driven
            workflows, and operational excellence to deliver scalable, accurate,
            and high-performing revenue cycle solutions for modern healthcare
            organizations.
          </p>
        </div>

        <div className="lg:w-2/3 grid sm:grid-cols-2 gap-px bg-primary/10 border border-primary/10 rounded-3xl overflow-hidden">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative bg-white p-10 md:p-12 group transition-all duration-500 flex flex-col justify-center overflow-hidden"
            >
              {/* Background Image that appears on hover */}
              <img
                src={it.image}
                alt={it.title}
                className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
              />

              {/* Dark overlay to ensure text remains readable over any video */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10">
                <it.icon className="w-10 h-10 text-primary group-hover:text-white mb-6 transition-colors duration-500" />
                <h3 className="text-xl md:text-2xl font-bold group-hover:text-white transition-colors duration-500">
                  {it.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
