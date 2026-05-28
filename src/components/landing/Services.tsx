import { motion } from "framer-motion";
import {
  ArrowUpRight,
  RefreshCcw,
  FileCode2,
  FileCheck2,
  Database,
  Calculator,
  Cpu,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState, useRef } from "react";

import { mediaService } from "@/services/mediaService.ts";

type Service = {
  icon: LucideIcon;
  title: string;
  subtile: string;
  desc: string;
  image: string;
  video: string;
};

const services: Service[] = [
  {
    icon: RefreshCcw,
    title: "Revenue Cycle Management (RCM)",
    subtile: "Optimizing Financial Performance Across the Healthcare Lifecycle",
    desc: "Our end-to-end RCM solutions streamline the complete revenue cycle — from patient onboarding to final reimbursement — ensuring faster collections, reduced denials, improved cash flow, and operational transparency.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    video: mediaService.videos.v1,
  },
  {
    icon: FileCode2,
    title: "Medical Coding",
    subtile: "Precision Coding Powered by Expertise and Technology",
    desc: "Our certified coding specialists leverage deep domain expertise and intelligent validation processes to deliver accurate, compliant, and high-quality medical coding aligned with global healthcare standards.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    video: mediaService.videos.v2,
  },
  {
    icon: FileCheck2,
    title: "Claims Management",
    subtile: "Faster Claims. Smarter Processing. Better Outcomes.",
    desc: "We simplify and accelerate the claims lifecycle through structured workflows, proactive follow-ups, denial management, and analytics-driven processing to maximize reimbursement efficiency and minimize revenue leakage.",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
    video: mediaService.videos.v3,
  },
  {
    icon: Database,
    title: "Data Entry & Healthcare Data Conversion",
    subtile: "Secure, Scalable, and Intelligent Data Processing",
    desc: "From patient records to legacy healthcare data conversion, we provide highly accurate and secure data management solutions that support seamless digital transformation and operational continuity.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    video: mediaService.videos.v4,
  },
  {
    icon: Calculator,
    title: "Accounts Receivable (AR) Management",
    subtile: "Driving Collections with Strategic Follow-Up",
    desc: "Our AR specialists focus on reducing aging claims, improving collection ratios, and accelerating payment cycles through consistent follow-up and performance-driven execution.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    video: mediaService.videos.v5,
  },
  {
    icon: Cpu,
    title: "Healthcare Process Automation",
    subtile: "AI-Driven Workflows for Modern Healthcare Operations",
    desc: "We leverage automation, analytics, and intelligent process optimization to reduce manual effort, improve turnaround time, and enhance operational efficiency across healthcare workflows.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
    video: mediaService.videos.v6,
  },
];

const ServiceCard = ({
  service,
  isActive,
  onActivate,
}: {
  service: Service;
  isActive: boolean;
  onActivate: () => void;
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    onActivate();
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive) {
      // Force reload/load to ensure it's ready
      video.load();
      video.play().catch((err) => {
        console.warn("Video play failed:", err);
        // Retry logic for aggressive browsers
        const retryPlay = () => {
          video.play().catch(() => {});
          window.removeEventListener("touchstart", retryPlay);
          window.removeEventListener("click", retryPlay);
        };
        window.addEventListener("touchstart", retryPlay);
        window.addEventListener("click", retryPlay);
      });
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [isActive]);

  return (
    <motion.div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => {}}
      onClick={onActivate}
      animate={{ flex: isActive ? 4 : 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden rounded-3xl cursor-pointer shadow-card border border-border/60 group min-h-[120px]"
    >
      {/* Background Image (Poster) */}
      <img
        src={service.image}
        alt={service.title}
        loading="lazy"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${isActive ? "opacity-0" : "opacity-100"}`}
      />

      {/* Video Background */}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="auto"
        poster={service.image}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${isActive ? "opacity-100" : "opacity-0"}`}
      >
        <source src={service.video} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/40" />

      {/* Default Content (Visible when NOT active) */}
      <motion.div
        animate={{ opacity: isActive ? 0 : 1, y: isActive ? 20 : 0 }}
        transition={{ duration: 0.5 }}
        className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
      >
        <div className="w-16 h-16 rounded-2xl bg-background/15 backdrop-blur-md flex items-center justify-center border border-background/20 mb-4">
          <service.icon className="w-8 h-8 text-background" />
        </div>
        <h3 className="text-lg font-bold text-background leading-tight">
          {service.title.split(' ')[0]} {service.title.split(' ')[1] || ''}
        </h3>
      </motion.div>

      {/* Active Content (Fades in when active) */}
      <motion.div
        animate={{ 
          opacity: isActive ? 1 : 0,
          y: isActive ? 0 : 40 
        }}
        transition={{ duration: 0.6, delay: isActive ? 0.2 : 0 }}
        className={`relative h-full flex flex-col p-8 text-background justify-end items-start ${isActive ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <div className="w-12 h-12 rounded-xl bg-background/15 backdrop-blur-md flex items-center justify-center border border-background/20 mb-6">
          <service.icon className="w-6 h-6 text-background" />
        </div>

        <h3 className="text-2xl md:text-3xl font-bold mb-3 leading-tight">
          {service.title}
        </h3>

        <div className="space-y-3 mb-8">
          <p className="text-base text-background/90 font-semibold leading-relaxed">
            {service.subtile}
          </p>
          <p className="text-sm text-background/80 leading-relaxed max-w-md">
            {service.desc}
          </p>
        </div>

        <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-background/15 backdrop-blur-md border border-background/30 text-sm font-semibold hover:bg-background hover:text-foreground transition-all duration-300">
          Know More <ArrowUpRight className="w-4 h-4" />
        </button>
      </motion.div>
    </motion.div>
  );
};

export const Services = () => {
  const [active, setActive] = useState(services.length - 1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((a) => (a + 1) % services.length);
    }, 10000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section id="services" className="py-16">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto mb-16"
        >
          <span className="text-primary text-2xl font-bold tracking-[0.2em] ">
            Services
          </span>
          <div className="h-1 w-24 bg-primary mb-8 rounded-full mx-auto mt-2"></div>
          <h2 className="text-3xl md:text-5xl font-extrabold mt-3 mb-4 whitespace-nowrap">
            Solutions built for outcomes
          </h2>
          <p className="text-muted-foreground text-lg">
            At PBIS Global, we deliver intelligent healthcare support solutions
            designed to improve operational efficiency, accelerate
            reimbursements, enhance accuracy, and optimize overall revenue cycle
            performance. By combining healthcare expertise, AI-driven workflows,
            and scalable delivery models, we help healthcare organizations
            achieve measurable business outcomes with confidence.
          </p>
        </motion.div>

        <div
          className="flex flex-col md:flex-row gap-4 h-[480px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {services.map((s, i) => (
            <ServiceCard
              key={s.title}
              service={s}
              isActive={i === active}
              onActivate={() => setActive(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
