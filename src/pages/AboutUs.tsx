import { motion, Variants } from "framer-motion";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import approachBg from "@/assets/approach-bg.png";
import missionBg from "@/assets/mission-dart.png";
import visionBg from "@/assets/vision-eye.png";
import ourStoryImg from "@/assets/our-story.png";
import heroBgVideo from "@/assets/8348320-uhd_3840_2160_25fps.mp4";
import {
  ShieldCheck,
  Star,
  Lightbulb,
  Handshake,
  Lock,
  Users,
  Settings,
  Cpu,
  Quote,
  ArrowLeft,
  Target,
  Eye,
} from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

const waveAnimation: Variants = {
  hidden: { opacity: 0, y: 60, rotateX: 15 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      type: "spring",
      damping: 25,
      stiffness: 80,
      delay: i * 0.15,
    },
  }),
};

const values = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    desc: "We operate with complete transparency at every level",
  },
  {
    icon: Star,
    title: "Excellence",
    desc: "We hold ourselves to the highest standards, always",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    desc: "We continuously evolve to stay ahead of the industry",
  },
  {
    icon: Handshake,
    title: "Partnership",
    desc: "Your success is our success — no exceptions",
  },
  {
    icon: Lock,
    title: "Compliance",
    desc: "HIPAA, security, and ethics are non-negotiable",
  },
];

const pillars = [
  {
    icon: Users,
    title: "People",
    desc: "A scalable, certified team with deep expertise in US and UK healthcare billing",
  },
  {
    icon: Settings,
    title: "Process",
    desc: "Refined, standardised workflows that leave no room for error",
  },
  {
    icon: Cpu,
    title: "Technology",
    desc: "AI-assisted tools, automation, and real-time analytics that amplify human performance",
  },
];

const AboutUs = () => (
  <main className="min-h-screen bg-background">
    <Navbar />

    {/* ── Hero ── */}
    <section className="relative pt-40 pb-28 min-h-[520px] flex items-center overflow-hidden">
      {/* Video background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
        src={heroBgVideo}
      />
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-[#0A2161]/72" />

      <div className="container mx-auto px-6 max-w-5xl relative z-10 text-center">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-primary text-2xl font-bold tracking-[0.3em] mb-4"
        >
          About Us
        </motion.p>
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none mb-6"
        >
          More Than a BPO —{" "}
          <span className="text-primary">A Revenue Intelligence Partner</span>
        </motion.h1>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="text-lg md:text-xl text-white/80 font-medium max-w-2xl mx-auto leading-relaxed"
        >
          Decades of healthcare expertise. Powered by AI. Driven by people who
          care.
        </motion.p>

        {/* Back to Homepage Button */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          className="mt-10"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/40 text-white font-bold text-sm tracking-widest hover:bg-white hover:text-[#0A2161] transition-all duration-300 group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to Homepage
          </Link>
        </motion.div>
      </div>
    </section>

    {/* ── Our Story ── */}
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Sticky label */}
          <motion.div
            variants={waveAnimation}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:w-1/3 lg:sticky lg:top-32"
          >
            <div className="overflow-hidden rounded-2xl shadow-2xl border border-primary/10 group">
              <img 
                src={ourStoryImg} 
                alt="Our Story" 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            variants={waveAnimation}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            className="lg:w-2/3 space-y-6 text-[#0A2161]/80 text-lg leading-relaxed"
          >
            <p>
              Phoenix Business Initiatives was founded on a simple belief — that
              healthcare providers deserve to focus on patients, not paperwork.
              Since our inception, we have been on a mission to remove the
              operational burden of revenue cycle management from healthcare
              organisations, replacing it with accuracy, speed, and trust.
            </p>
            <p>
              What started as a specialised billing and coding company has
              evolved into a full-spectrum revenue cycle intelligence firm —
              integrating artificial intelligence, process automation, and human
              expertise to deliver outcomes that go far beyond traditional BPO.
            </p>
            <p>
              With delivery centres in India and client-facing teams across the
              United States and United Kingdom, PBI operates as a true global
              partner — combining cost efficiency with world-class quality.
            </p>
          </motion.div>
        </div>
      </div>
    </section>

    {/* ── Mission & Vision ── */}
    <section className="py-24 bg-[#f5f5f5] overflow-hidden perspective-1000">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12">
          {[
            {
              label: "Our Mission",
              text: "To empower healthcare organisations with intelligent, automated, and people-first revenue cycle solutions — enabling them to maximise collections, minimise risk, and focus on what matters most: patient care.",
              image: missionBg,
              icon: Target,
            },
            {
              label: "Our Vision",
              text: "To be the most trusted AI-powered healthcare revenue operations partner across the globe — setting new benchmarks in accuracy, compliance, and client success.",
              image: visionBg,
              icon: Eye,
            },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              variants={waveAnimation}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              custom={i}
              className="group h-[350px] relative [preserve-3d] transition-all duration-700 cursor-pointer"
            >
              {/* Card Face: Front */}
              <div className="absolute inset-0 [backface-visibility:hidden] bg-white rounded-3xl p-10 border border-border/50 shadow-card flex flex-col justify-center transition-all duration-500 group-hover:[transform:rotateY(180deg)]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-primary text-sm font-black tracking-[0.25em]">
                    {item.label}
                  </span>
                </div>
                <p className="text-[#0A2161] text-xl font-bold leading-relaxed">
                  {item.text}
                </p>
              </div>

              {/* Card Face: Back */}
              <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(-180deg)] group-hover:[transform:rotateY(0deg)] bg-black rounded-3xl overflow-hidden transition-all duration-500 shadow-2xl">
                <img
                  src={item.image}
                  alt={item.label}
                  className="absolute inset-0 w-full h-full object-cover opacity-100 transition-transform duration-700"
                />
                {/* Sharp dark gradient overlay for readability like reference */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/40 to-transparent" />
                
                <div className="relative z-10 h-full p-12 flex flex-col justify-end text-left">
                  <div className="mb-6">
                    <item.icon className="w-12 h-12 text-white mb-6" />
                    <h3 className="text-white text-3xl font-black uppercase tracking-tight leading-tight mb-4">
                      {item.label}
                    </h3>
                  </div>
                  <p className="text-white/90 text-lg font-bold leading-snug max-w-sm">
                    {item.text}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Our Values ── */}
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          variants={waveAnimation}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-2xl font-bold tracking-[0.2em] block mb-3">
            Our Values
          </span>
          <div className="h-1 w-24 bg-primary mb-8 rounded-full mx-auto" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              variants={waveAnimation}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              className="flex items-start gap-5 p-7 rounded-2xl border border-border/60 bg-[#f5f5f5] hover:shadow-card hover:border-primary/20 transition-all duration-300 group"
            >
              <div className="w-12 h-12 shrink-0 rounded-xl bg-primary/10 group-hover:bg-primary flex items-center justify-center transition-colors duration-300">
                <v.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <div>
                <h3 className="text-[#0A2161] font-bold text-lg mb-1">
                  {v.title}
                </h3>
                <p className="text-[#0A2161]/65 text-sm leading-relaxed">
                  {v.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Our Approach ── */}
    <section className="relative py-24 overflow-hidden">
      {/* Background image with light overlay */}
      {/* <img
        src={approachBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      /> */}
      <div className="absolute inset-0 bg-white/93" />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <motion.div
          variants={waveAnimation}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-6"
        >
          <span className="text-primary text-2xl font-bold tracking-[0.2em] block mb-3">
            Our Approach
          </span>
          <div className="h-1 w-24 bg-primary mb-8 rounded-full mx-auto mt-2" />
          <h2 className="text-4xl md:text-5xl font-black text-[#0A2161] tracking-tighter mb-4">
            People + Process + Technology
          </h2>
          <p className="text-[#0A2161]/65 text-lg max-w-2xl mx-auto leading-relaxed">
            We believe no AI can replace the nuance of a trained healthcare
            professional — but every trained professional deserves the power of
            AI behind them. That is why our model is built on three equally
            important pillars:
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mt-14">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              variants={waveAnimation}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              className="bg-[#f5f5f5] border border-border/60 rounded-3xl p-8 text-center hover:bg-primary hover:border-primary transition-all duration-300 group cursor-default"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 group-hover:bg-white/20 flex items-center justify-center mx-auto mb-5 transition-colors duration-300">
                <p.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-[#0A2161] group-hover:text-white font-bold text-xl mb-3 transition-colors duration-300">
                {p.title}
              </h3>
              <p className="text-[#0A2161]/65 group-hover:text-white/80 text-sm leading-relaxed transition-colors duration-300">
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Leadership Note ── */}
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          variants={waveAnimation}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative bg-[#f5f5f5] rounded-3xl p-10 md:p-14 border border-border/50"
        >
          <Quote className="w-12 h-12 text-primary/20 absolute top-8 left-8" />
          <p className="text-[#0A2161] text-xl md:text-2xl font-medium leading-relaxed text-center relative z-10 mt-4">
            "At PBI, we are not just processing claims — we are protecting
            revenue, enabling growth, and building lasting partnerships. As the
            industry evolves, we are committed to evolving with it — and always
            staying one step ahead for our clients."
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-primary/40" />
            <span className="text-primary font-bold text-sm tracking-widest uppercase">
              Leadership Team, PBI
            </span>
            <div className="h-px w-12 bg-primary/40" />
          </div>
        </motion.div>
      </div>
    </section>

    <Footer />
  </main>
);

export default AboutUs;
