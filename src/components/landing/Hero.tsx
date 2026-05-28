import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
// import herobg from "@/assets/camouflage_texture.png";
import herobg from "@/assets/herobggradient.webp";

gsap.registerPlugin(ScrollTrigger);

const slides = [
  {
    title: "The Future-Ready Healthcare RCM Partner",
    subtitle:
      "Empowering healthcare organizations with intelligent medical billing, coding, revenue cycle management, and AI-driven operational excellence.",
  },
  {
    title: "Redefining Revenue Cycle Management with Intelligence",
    subtitle:
      "Leveraging advanced AI, automation, analytics, and global healthcare expertise to streamline operations, accelerate reimbursements, and maximize financial performance.",
  },
  {
    title: "Operational Excellence That Delivers Results",
    subtitle:
      "From onboarding to full-scale delivery, our process-driven execution model ensures accuracy, compliance, transparency, and consistent financial impact across every stage of the revenue cycle.",
  },

  {
    title: "Trusted Professionals. Global Standards.",
    subtitle:
      "Our certified coders, billing specialists, AR analysts, and healthcare support teams operate with deep domain expertise, accountability, and a commitment to delivering exceptional outcomes for every client.",
  },

  {
    title: "Smart Healthcare Operations for the Modern Era",
    subtitle:
      "By combining AI, intelligent automation, workflow optimization, and scalable delivery models, PBIS Global helps healthcare providers adapt faster, reduce operational burden, and focus on patient care.",
  },
];

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const slidesRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=400%", // Longer scroll to handle all 3 slides
          pin: true,
          scrub: 0.8, // Reduced scrub delay from 1.5 to 0.8 for tighter, snappier scroll tracking
        },
      });

      const s0 = slidesRef.current[0];
      const s1 = slidesRef.current[1];
      const s2 = slidesRef.current[2];
      const s3 = slidesRef.current[3];
      const s4 = slidesRef.current[4];

      // 1. Initial letter parallax/reveal
      const letters = textRef.current?.querySelectorAll(".char");
      if (letters) {
        tl.to(
          letters,
          {
            y: (i) => (i % 2 === 0 ? -120 : 120),
            opacity: 0,
            scale: 1.5,
            rotate: (i) => (i % 2 === 0 ? -10 : 10),
            stagger: 0.02,
            duration: 1,
            ease: "none", // Removed ease for smooth scrub mapping
          },
          0,
        ).to(
          ".subtitle",
          {
            opacity: 0,
            y: 50,
            duration: 0.8,
            ease: "none",
          },
          0,
        );
      }

      // 2. Zoom the mask and show slide 0
      tl.to(
        maskRef.current,
        { scale: 100, duration: 2, ease: "power1.inOut" },
        0.2,
      )
        .fromTo(s0, { opacity: 0 }, { opacity: 1, duration: 0.1 }, 0.8)
        .from(
          s0?.querySelectorAll(".slide-title-line") || [],
          {
            y: 80,
            opacity: 0,
            rotateX: -60,
            stagger: 0.15,
            duration: 1.2,
            ease: "power1.out", // Replaced back.out to fix stickiness when scrolling back/forth
          },
          0.8,
        )
        .from(
          s0?.querySelectorAll(".slide-subtitle") || [],
          {
            y: 40,
            opacity: 0,
            duration: 1,
            ease: "power1.out",
          },
          1.2,
        );

      // 3. Transition to slide 1
      tl.to(
        s0?.querySelectorAll(".slide-title-line, .slide-subtitle") || [],
        {
          y: -80,
          opacity: 0,
          rotateX: 60,
          stagger: 0.05,
          duration: 0.8,
          ease: "power1.in",
        },
        "+=0.5",
      )
        .fromTo(s1, { opacity: 0 }, { opacity: 1, duration: 0.1 }, "<")
        .fromTo(
          s1?.querySelectorAll(".slide-title-line") || [],
          { y: 80, opacity: 0, rotateX: -60 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            stagger: 0.15,
            duration: 1.2,
            ease: "power1.out",
          },
          "<0.2",
        )
        .fromTo(
          s1?.querySelectorAll(".slide-subtitle") || [],
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "power1.out" },
          "-=0.8",
        );

      // 4. Transition to slide 2
      tl.to(
        s1?.querySelectorAll(".slide-title-line, .slide-subtitle") || [],
        {
          y: -80,
          opacity: 0,
          rotateX: 60,
          stagger: 0.05,
          duration: 0.8,
          ease: "power1.in",
        },
        "+=0.5",
      )
        .fromTo(s2, { opacity: 0 }, { opacity: 1, duration: 0.1 }, "<")
        .fromTo(
          s2?.querySelectorAll(".slide-title-line") || [],
          { y: 80, opacity: 0, rotateX: -60 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            stagger: 0.15,
            duration: 1.2,
            ease: "power1.out",
          },
          "<0.2",
        )
        .fromTo(
          s2?.querySelectorAll(".slide-subtitle") || [],
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "power1.out" },
          "-=0.8",
        );

      // 5. Transition to slide 3
      tl.to(
        s2?.querySelectorAll(".slide-title-line, .slide-subtitle") || [],
        {
          y: -80,
          opacity: 0,
          rotateX: 60,
          stagger: 0.05,
          duration: 0.8,
          ease: "power1.in",
        },
        "+=0.5",
      )
        .fromTo(s3, { opacity: 0 }, { opacity: 1, duration: 0.1 }, "<")
        .fromTo(
          s3?.querySelectorAll(".slide-title-line") || [],
          { y: 80, opacity: 0, rotateX: -60 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            stagger: 0.15,
            duration: 1.2,
            ease: "power1.out",
          },
          "<0.2",
        )
        .fromTo(
          s3?.querySelectorAll(".slide-subtitle") || [],
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "power1.out" },
          "-=0.8",
        );

      // 6. Transition to slide 4
      tl.to(
        s3?.querySelectorAll(".slide-title-line, .slide-subtitle") || [],
        {
          y: -80,
          opacity: 0,
          rotateX: 60,
          stagger: 0.05,
          duration: 0.8,
          ease: "power1.in",
        },
        "+=0.5",
      )
        .fromTo(s4, { opacity: 0 }, { opacity: 1, duration: 0.1 }, "<")
        .fromTo(
          s4?.querySelectorAll(".slide-title-line") || [],
          { y: 80, opacity: 0, rotateX: -60 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            stagger: 0.15,
            duration: 1.2,
            ease: "power1.out",
          },
          "<0.2",
        )
        .fromTo(
          s4?.querySelectorAll(".slide-subtitle") || [],
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "power1.out" },
          "-=0.8",
        );

      // Hold the last slide
      tl.to({}, { duration: 0.5 });
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-[#f5f5f5] flex items-center justify-center"
    >
      {/* Global Texture Background */}
      {/* <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[#f5f5f5]" />
        <img 
          src={herobg} 
          alt="" 
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-multiply"
        />
      </div> */}

      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={herobg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Dynamic Background (Revealed) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Content to be revealed */}
        {slides.map((slide, i) => (
          <div
            key={`slide-${i}`}
            ref={(el) => (slidesRef.current[i] = el)}
            className="absolute inset-0 z-10 flex items-center justify-center text-center px-6 pointer-events-none"
            style={{ opacity: i === 0 ? 1 : 0 }}
          >
            <div className="max-w-4xl [perspective:1000px]">
              <h2
                className={`font-black mb-4 ${i % 2 === 0 ? "text-primary" : "text-[#0A3161]"} ${i === 0 ? "text-4xl md:text-7xl" : "text-4xl md:text-6xl lg:text-7xl leading-tight"}`}
              >
                {slide.title.split("\n").map((line, idx) => (
                  <div key={idx} className="overflow-visible">
                    <div className="slide-title-line inline-block origin-bottom">
                      {line}
                    </div>
                  </div>
                ))}
              </h2>
              <p
                className={`slide-subtitle text-xl md:text-2xl ${i % 2 === 0 ? "text-[#0A3161]" : "text-primary"} max-w-2xl mx-auto leading-tight font-medium whitespace-pre-line origin-bottom`}
              >
                {slide.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* The Masking Layer (Initial) */}
      <div
        ref={maskRef}
        className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
      >
        <div className="w-full h-full flex flex-col items-center justify-center overflow-hidden">
          <div className="flex flex-col items-end">
            <h1
              ref={textRef}
              className="flex whitespace-nowrap justify-center text-[8vw] font-black leading-none tracking-tighter select-none perspective-1000"
            >
              {"PBIS GLOBAL".split("").map((char, i) => (
                <span
                  key={i}
                  className={`char inline-block ${char === " " ? "" : "text-[#0A3161]"}`}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </h1>
            <p className="subtitle mt-6 text-sm md:text-2xl text-primary font-bold tracking-[0.5em] select-none mr-2">
              Dream Place to Work
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
