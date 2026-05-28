import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import v1 from "@/assets/14999564_1920_1080_25fps.mp4";
import v2 from "@/assets/174086-850404739.mp4";
import v3 from "@/assets/8348320-uhd_3840_2160_25fps.mp4";

const steps = [
  {
    title: "Healthcare Workflow Assessment",
    subTitle: "Understanding Operations with Precision",
    desc: "We begin by analyzing your existing workflows, billing processes, coding practices, operational challenges, and revenue cycle gaps to identify improvement opportunities and build a tailored execution strategy.",
    video: v3,
  },
  {
    title: "Strategic Integration & Process Alignment",
    subTitle: "Customized Solutions Built Around Your Practice",
    desc: "Our team designs scalable workflows and integrates the right processes, technologies, and automation strategies to align with your operational goals, compliance standards, and business requirements.",
    video: v2,
  },
  {
    title: "Intelligent Execution & Continuous Optimization",
    subTitle: "Driving Performance Through Data and Innovation",
    desc: "From implementation to ongoing operations, we continuously monitor performance, optimize workflows, improve turnaround time, and enhance financial efficiency using analytics-driven insights and process excellence.",
    video: v1,
  },
];

function StepRow({
  step,
  index,
}: {
  step: (typeof steps)[number];
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "center center"],
  });

  const isEven = index % 2 === 0;

  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch((err) => {
        console.warn("Video playback failed:", err);
      });
    }
  }, [step.video]);

  // Text fades in early
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.95, 1]);

  // Video and dot perfectly sync with the end of the scroll (when line hits dot)
  const videoOpacity = useTransform(scrollYProgress, [0.7, 1], [0, 1]); // Slightly wider range for better reliability
  const dotScale = useTransform(scrollYProgress, [0.95, 1], [0.6, 1]);
  const dotBg = useTransform(
    scrollYProgress,
    [0.99, 1],
    ["hsl(var(--muted))", "hsl(var(--primary))"],
  );

  return (
    <div
      ref={ref}
      className="relative flex flex-col md:flex-row items-center py-6 md:py-10"
    >
      {/* Desktop dot */}
      <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-6 justify-center">
        <motion.div
          style={{
            scale: dotScale,
            backgroundColor: dotBg as unknown as string,
          }}
          className="h-5 w-5 rounded-full ring-4 ring-background shadow-sm"
        />
      </div>

      {/* Mobile dot */}
      <div className="md:hidden absolute left-0 top-16 z-20 w-6 flex center justify-center">
        <motion.div
          style={{
            scale: dotScale,
            backgroundColor: dotBg as unknown as string,
          }}
          className="h-5 w-5 rounded-full ring-4 ring-background"
        />
      </div>

      {/* Content Layout */}
      <div className="w-full flex flex-col md:flex-row pl-12 md:pl-0">
        {isEven ? (
          <>
            <div className="md:w-1/2 flex md:justify-end md:pr-16 w-full">
              <motion.div
                style={{ opacity, scale }}
                className="w-full max-w-md rounded-2xl border border-border/60 bg-card p-6 shadow-elegant md:p-8 relative z-10"
              >
                <h3 className="mt-2 text-xl font-semibold text-foreground md:text-2xl">
                  {step.title}
                </h3>
                {step.subTitle && (
                  <p className="mt-2 text-primary font-medium text-sm md:text-base">
                    {step.subTitle}
                  </p>
                )}
                <p className="mt-2 text-sm text-muted-foreground md:text-base leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            </div>
            <div className="md:w-1/2 hidden md:flex md:justify-start md:pl-16 w-full">
              <motion.div
                style={{ opacity: videoOpacity, scale }}
                className="w-full max-w-md rounded-2xl overflow-hidden shadow-elegant border border-border/60 aspect-[16/10] relative z-10 bg-muted"
              >
                <video
                  ref={videoRef}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="absolute inset-0 w-full h-full object-cover"
                >
                  <source src={step.video} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-primary/5 mix-blend-overlay pointer-events-none" />
              </motion.div>
            </div>
          </>
        ) : (
          <>
            <div className="md:w-1/2 hidden md:flex md:justify-end md:pr-16 w-full">
              <motion.div
                style={{ opacity: videoOpacity, scale }}
                className="w-full max-w-md rounded-2xl overflow-hidden shadow-elegant border border-border/60 aspect-[16/10] relative z-10 bg-muted"
              >
                <video
                  ref={videoRef}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="absolute inset-0 w-full h-full object-cover"
                >
                  <source src={step.video} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-primary/5 mix-blend-overlay pointer-events-none" />
              </motion.div>
            </div>
            <div className="md:w-1/2 flex md:justify-start md:pl-16 w-full">
              <motion.div
                style={{ opacity, scale }}
                className="w-full max-w-md rounded-2xl border border-border/60 bg-card p-6 shadow-elegant md:p-8 relative z-10"
              >
                <h3 className="mt-2 text-xl font-semibold text-foreground md:text-2xl">
                  {step.title}
                </h3>
                {step.subTitle && (
                  <p className="mt-2 text-primary font-medium text-sm md:text-base">
                    {step.subTitle}
                  </p>
                )}
                <p className="mt-2 text-sm text-muted-foreground md:text-base leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="how-it-works"
      className="relative bg-background py-16"
    >
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex flex-col items-center text-center mb-10 md:mb-16">
          <span className="text-primary text-2xl font-bold tracking-[0.2em]">
            How It Works
          </span>
          <div className="h-1 w-24 bg-primary mb-8 rounded-full mx-auto mt-2"></div>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-foreground">
            A Proven Path to Smarter Healthcare
            Revenue Operations
          </h2>
          <p className="mt-4 mx-auto max-w-xl text-muted-foreground">
            Built around your providers, staff, and patients, our healthcare solutions integrate seamlessly into your existing workflows — combining domain expertise, intelligent automation, and operational excellence to improve efficiency, accuracy, and financial outcomes.
          </p>
        </div>

        <div ref={ref} className="relative mx-auto">
          {/* Vertical Lines */}
          <span className="pointer-events-none absolute left-[10.5px] md:left-1/2 top-0 h-full w-[3px] md:-translate-x-1/2 bg-border" />
          <motion.span
            style={{ height: lineHeight }}
            className="pointer-events-none absolute left-[10.5px] md:left-1/2 top-0 w-[3px] md:-translate-x-1/2 origin-top bg-primary"
          />

          {/* Timeline Steps */}
          {steps.map((s, i) => (
            <StepRow step={s} index={i} total={steps.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
