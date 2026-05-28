import { motion } from "framer-motion";
import { Phone, Mail, ArrowRight } from "lucide-react";

export const FooterCTA = () => {
  return (
    <section className="py-16 bg-[#F8F9FA] border-t border-border/50">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 bg-white p-12 md:p-16 rounded-[40px] shadow-2xl shadow-primary/5 border border-primary/5">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-black text-[#0A2161] mb-6 leading-tight">
                Ready to Eliminate <br />
                <span className="text-primary">Revenue Leakage?</span>
              </h2>
              <p className="text-muted-foreground text-xl mb-8">
                Let's build a smarter, faster revenue cycle together.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                    <Phone className="w-5 h-5 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">USA</p>
                    <p className="text-lg font-bold text-[#0A2161]">866-418-9017</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                    <Phone className="w-5 h-5 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">UK</p>
                    <p className="text-lg font-bold text-[#0A2161]">7940-300403</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group sm:col-span-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                    <Mail className="w-5 h-5 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Email Us</p>
                    <p className="text-lg font-bold text-[#0A2161]">info@pbisglobal.com</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:w-1/3 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex flex-col gap-4"
            >
              <button className="w-full py-6 rounded-full bg-primary text-white font-bold text-xl hover:bg-[#1A4B9F] transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3 group">
                Get a Free Audit
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full py-6 rounded-full border-2 border-[#0A2161]/10 text-[#0A2161] font-bold text-xl hover:bg-[#0A2161] hover:text-white transition-all">
                Schedule a Demo
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
