import { motion } from "framer-motion";
import { MessageSquare, Sparkles } from "lucide-react";
import Lottie from "lottie-react";
import chatbotAnimation from "@/assets/chatbot 1.json";

export const AIChatbotCTA = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-primary text-2xl font-bold tracking-[0.2em] mb-4">
            AI Chatbot Banner
          </h2>
          <div className="h-1 w-24 bg-primary mx-auto mb-8 rounded-full"></div>
        </div>
        <div className="relative rounded-[40px] overflow-hidden bg-gradient-to-br from-primary via-[#1A4B9F] to-[#0A2161] p-8 md:p-16">
          {/* Abstract Decorations */}
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
            <svg
              viewBox="0 0 400 400"
              className="w-full h-full text-white fill-current"
            >
              <path d="M0,400 Q200,200 400,400 Z" />
            </svg>
          </div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-white/10 rounded-full blur-3xl" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12">
            {/* Icon/Visual Side */}
            <div className="lg:w-1/3 flex justify-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                animate={{
                  y: [0, -15, 0],
                }}
                transition={{ 
                  duration: 0.8, 
                  type: "spring",
                  y: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Glowing Aura */}
                <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full animate-pulse" />

                <motion.div 
                  animate={{
                    boxShadow: [
                      "0 0 20px rgba(255,255,255,0.1)",
                      "0 0 40px rgba(255,255,255,0.3)",
                      "0 0 20px rgba(255,255,255,0.1)"
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="w-56 h-56 md:w-80 md:h-80 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center border border-white/20 shadow-2xl relative overflow-hidden"
                >
                  {/* Subtle Rotating Ring */}
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-2 rounded-full border border-dashed border-white/10"
                  />

                  <div className="w-full h-full p-8 relative z-10">
                    <Lottie 
                      animationData={chatbotAnimation} 
                      loop={true} 
                      className="w-full h-full"
                    />
                  </div>

                  {/* Floating sparkles */}
                  <motion.div
                    animate={{ 
                      y: [0, -15, 0],
                      opacity: [0.3, 0.6, 0.3]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute top-12 right-12"
                  >
                    <Sparkles className="w-12 h-12 text-white/50" />
                  </motion.div>
                </motion.div>

              </motion.div>
            </div>

            {/* Content Side */}
            <div className="lg:w-2/3 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                  Meet Our AI Assistant — <br />
                  <span className="text-primary-foreground/80">
                    Available 24*7
                  </span>
                </h2>
                <p className="text-white/80 text-lg md:text-xl mb-10 max-w-2xl leading-relaxed">
                  Have a question about your claims, coding query, or billing
                  status? Our intelligent AI chatbot is always on — giving you
                  instant answers, real-time updates, and seamless support
                  without the wait.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <button className="group px-10 py-5 rounded-full bg-white text-[#0A2161] font-bold text-lg hover:scale-105 transition-all shadow-xl flex items-center gap-2">
                    Chat with Us Now
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </button>
                  <span className="text-white/60 text-sm font-medium uppercase tracking-widest">
                    No login required
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

