import { Activity, Mail, Phone, MapPin } from "lucide-react";
import logoImg from "@/assets/logo.webp";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export const Footer = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <>
      <footer className="bg-[#f5f5f5] text-primary-foreground relative mt-16 md:mt-24">
        {/* Animated Wave Divider */}
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-none -translate-y-[99%] h-[50px] md:h-[90px] pointer-events-none">
          {/* Background Blue Wave */}
          <motion.div
            animate={{ x: [0, -1200] }}
            transition={{ duration: 25, ease: "linear", repeat: Infinity }}
            className="absolute bottom-0 flex w-[4800px] h-full opacity-40"
          >
            {[0, 1, 2, 3].map((i) => (
              <svg
                key={i}
                className="w-[1200px] h-full"
                viewBox="0 0 1200 120"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 70 C 200 120, 400 20, 600 70 C 800 120, 1000 20, 1200 70 L 1200 120 L 0 120 Z"
                  className="fill-[#f5f5f5]"
                />
              </svg>
            ))}
          </motion.div>
          {/* Foreground Blue Wave */}
          <motion.div
            animate={{ x: [-1200, 0] }}
            transition={{ duration: 20, ease: "linear", repeat: Infinity }}
            className="absolute bottom-0 flex w-[4800px] h-full"
          >
            {[0, 1, 2, 3].map((i) => (
              <svg
                key={i}
                className="w-[1200px] h-full"
                viewBox="0 0 1200 120"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 50 C 150 0, 450 100, 600 50 C 750 0, 1050 100, 1200 50 L 1200 120 L 0 120 Z"
                  className="fill-[#f5f5f5]"
                />
              </svg>
            ))}
          </motion.div>
        </div>

        <div className="container mx-auto px-6 py-14 grid md:grid-cols-4 gap-10">
          <div>
            <a
              href="#"
              className="inline-flex items-center mb-4"
            >
              <img
                src={logoImg}
                alt="Phoenix Business Initiatives"
                className="h-18 w-auto object-contain"
              />
            </a>
            <p className="text-md text-[#0A3161] leading-relaxed font-medium">
              AI-powered healthcare revenue intelligence for the modern provider.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-lg text-primary">Quick Links</h4>
            <ul className="space-y-2 text-md text-[#0A3161] leading-relaxed">
              <li>
                <a href="#about" className="hover:text-[#0A2161] transition-colors font-medium">
                  About
                </a>
              </li>
              <li>
                <a href="#careers" className="hover:text-[#0A2161] transition-colors font-medium">
                  Careers
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#0A2161] transition-colors font-medium">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-lg text-primary">Services</h4>
            <ul className="space-y-2 text-md text-[#0A3161] leading-relaxed font-medium">
              <li>Revenue Cycle Management</li>
              <li>Medical Coding</li>
              <li>Claims Management</li>
              <li>Data Entry & Conversion</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-lg text-primary">Contact</h4>
            <ul className="space-y-3 text-md text-[#0A3161] leading-relaxed font-medium">
              <li className="flex gap-2 items-start">
                <MapPin className="w-4 h-4 text-primary mt-1 shrink-0" />
                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  <div className="flex-1">
                    3rd floor, Vijaya Towers,
                    <br />
                    Kodambakkam High Road, Tirumurthy Nagar,
                    <br />
                    Nungambakkam, Chennai 600034
                    <br />
                    Landmark : Next to capital towers
                  </div>
                  <a
                    href="https://maps.app.goo.gl/D4BR4NU1sKUiGP4X7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-20 h-20 shrink-0 rounded-lg overflow-hidden border border-white/20 hover:border-white/60 transition-all shadow-lg group relative"
                  >
                    <iframe
                      title="PBIS Map Thumbnail"
                      width="100%"
                      height="100%"
                      frameBorder="0"
                      scrolling="no"
                      src="https://maps.google.com/maps?q=Vijaya%20Towers%20Nungambakkam%20Chennai&t=&z=16&ie=UTF8&iwloc=&output=embed"
                      className="group-hover:opacity-100 transition-opacity pointer-events-none"
                      style={{ filter: "grayscale(1) invert(90%)" }}
                    ></iframe>
                    <div className="absolute inset-0 transition-colors" />
                  </a>
                </div>
              </li>
              <li className="flex gap-2">
                <Mail className="w-4 h-4 text-primary shrink-0" />{" "}
                info@pbisglobal.com
              </li>
              <li className="flex gap-2">
                <Phone className="w-4 h-4 text-primary shrink-0" /> +91-99626 56400
              </li>
              <li className="flex gap-2">
                <Activity className="w-4 h-4 text-primary shrink-0" /> Fax:
                352-353-0923
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 py-5 text-center text-xs text-[#0A3161]">
          © {new Date().getFullYear()} PBIS Global · Phoenix Business Initiatives.
          All rights reserved.
        </div>
      </footer>

      <div className="py-2 text-center bg-white border-t border-gray-50">
        <div className="flex items-center justify-center gap-2 overflow-hidden">
          <span className="text-[10px] tracking-[0.2em] text-gray-400 font-bold whitespace-nowrap">
            Developed & Designed by
          </span>
          <a
            href="https://solara.com/"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="text-[#faaf37] font-black text-lg tracking-widest relative flex items-center group"
          >
            <motion.span
              layout
              transition={{ duration: 0.4, ease: "circOut" }}
              className="inline-block"
            >
              Solara
            </motion.span>
            <AnimatePresence>
              {isHovered && (
                <motion.span
                  initial={{ width: 0, opacity: 0, x: -10 }}
                  animate={{ width: "auto", opacity: 1, x: 0 }}
                  exit={{ width: 0, opacity: 0, x: -10 }}
                  transition={{ duration: 0.4, ease: "circOut" }}
                  className="whitespace-nowrap overflow-hidden inline-block ml-2 text-sm"
                >
                  Innovative Solutions
                </motion.span>
              )}
            </AnimatePresence>
          </a>
        </div>
      </div>
    </>
  );
};
