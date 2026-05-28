import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.webp";

const links = [
  { label: "About Us", href: "/about", isRoute: true },
  { label: "Our Solutions", href: "#services" },
  { label: "Who we serve", href: "#partner-logos" },
  { label: "Why PBIS", href: "#why-pbis" },
  { label: "Insights", href: "#news" },
  { label: "Trust Center", href: "#about" },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#contact" },
];

const serviceCategories = [
  {
    title: "Front-End Functions",
    items: [
      "Eligibility & Verification",
      "Prior Authorization",
      "Patient Demographics Entry",
      "Medical Billing Services"
    ]
  },
  {
    title: "Mid & Back-End Functions",
    items: [
      "Medical Coding Services",
      "Charge Entry & Charge Audit",
      "Revenue Integrity",
      "Payment Posting & Remittance Processing",
      "Accounts Receivable (AR) Management",
      "Denial Management",
      "Credit Balance Management"
    ]
  },
  {
    title: "Consultative & Value-Added Services",
    items: [
      "RCM Analytics & Reporting",
      "Practice Management",
      "Compliance & Audit Services",
      "Credentialing Services"
    ]
  }
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [activeSubCategory, setActiveSubCategory] = useState(1); // Default to Mid & Back-End

  useEffect(() => {
    const handleScroll = () => {
      const whySection = document.getElementById("why-pbis");
      if (whySection) {
        const rect = whySection.getBoundingClientRect();
        setShowLogo(rect.top <= 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  return (
    <>
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ 
          opacity: 1,
          x: 0
        }}
        className="fixed top-8 left-10 z-50 pointer-events-none md:pointer-events-auto rounded-2xl p-2 px-4 flex items-center justify-center transition-all duration-500 bg-transparent"
      >
        <a href="/">
          <img src={logo} alt="PHOENIX" className="h-14 md:h-16 w-auto object-contain" />
        </a>
      </motion.div>

      <header className="fixed top-8 right-8 z-50">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-start justify-end gap-4 relative"
        >
          {/* Main Pill Menu */}
          <motion.div 
            animate={{ 
              width: open ? "auto" : 0,
              opacity: open ? 1 : 0,
              marginRight: open ? 16 : 0
            }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:flex items-center gap-1 px-3 h-12 rounded-full shadow-2xl overflow-hidden whitespace-nowrap transition-colors duration-500 bg-[#0A3161] text-white"
          >
            {links.map((l) => (
              <div 
                key={l.label} 
                className="relative h-full flex items-center"
                onMouseEnter={() => l.label === "Our Solutions" && setActiveMenu("SERVICES")}
                onMouseLeave={() => l.label === "Our Solutions" && setActiveMenu(null)}
              >
                {l.isRoute ? (
                  <Link
                    to={l.href}
                    className={`relative flex items-center h-full group text-[12px] font-black px-3 tracking-widest transition-all text-white/70 hover:text-white`}
                  >
                    {l.label}
                    <span className="absolute bottom-3 left-3 w-0 h-[2px] bg-current group-hover:w-[calc(100%-1.5rem)] transition-all duration-300" />
                  </Link>
                ) : (
                  <a 
                    href={l.href} 
                    className={`relative flex items-center h-full group text-[12px] font-black px-3 tracking-widest transition-all text-white/70 hover:text-white ${activeMenu === "SERVICES" && l.label === "Our Solutions" ? "!text-white" : ""}`}
                  >
                    {l.label}
                    <span className={`absolute bottom-3 left-3 w-0 h-[2px] transition-all duration-300 ${
                      activeMenu === "SERVICES" && l.label === "Our Solutions" ? "w-[calc(100%-1.5rem)] bg-white" : "bg-current group-hover:w-[calc(100%-1.5rem)]"
                    }`} />
                  </a>
                )}
              </div>
            ))}
          </motion.div>
          
          {/* Toggle Button */}
          <button 
            onClick={() => setOpen(!open)}
            className="w-12 h-12 shrink-0 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-500 bg-primary text-white"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Desktop Mega Menu Dropdown */}
          <AnimatePresence>
            {activeMenu === "SERVICES" && open && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                onMouseEnter={() => setActiveMenu("SERVICES")}
                onMouseLeave={() => setActiveMenu(null)}
                className="absolute top-[50px] right-16 w-[750px] pt-6"
              >
                <div className="bg-white rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.15)] flex overflow-hidden border border-border/50">
                  {/* Left Side: Categories */}
                  <div className="w-[35%] bg-[#F8F9FA] p-4 flex flex-col gap-1 border-r border-border/50">
                    {serviceCategories.map((cat, i) => (
                      <button 
                        key={cat.title}
                        onMouseEnter={() => setActiveSubCategory(i)}
                        className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all flex justify-between items-center group ${
                          activeSubCategory === i 
                            ? 'bg-white text-primary shadow-sm ring-1 ring-border/50' 
                            : 'text-gray-600 hover:bg-gray-200/50 hover:text-gray-900'
                        }`}
                      >
                        {cat.title}
                        <ChevronRight className={`w-4 h-4 transition-transform ${activeSubCategory === i ? 'text-primary translate-x-0' : 'text-gray-400 -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'}`} />
                      </button>
                    ))}
                  </div>

                  {/* Right Side: Items */}
                  <div className="w-[65%] p-8 bg-white">
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">
                      {serviceCategories[activeSubCategory].title}
                    </h4>
                    <div className="flex flex-col gap-3">
                      {serviceCategories[activeSubCategory].items.map(item => (
                        <a 
                          key={item} 
                          href="#services" 
                          className="text-[15px] font-medium text-gray-700 hover:text-primary hover:translate-x-1 transition-all flex items-center py-1"
                        >
                          {item}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {open && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute top-16 right-0 w-72 bg-[#0A3161] rounded-3xl p-8 shadow-2xl md:hidden overflow-y-auto max-h-[80vh]"
            >
              <div className="flex flex-col gap-6">
                {links.map((l) => (
                  <div key={l.label} className="flex flex-col gap-3">
                    <a 
                      href={l.href} 
                      onClick={() => setOpen(false)}
                      className="text-lg font-black text-white tracking-widest"
                    >
                      {l.label}
                    </a>
                    {/* Mobile Services Dropdown */}
                    {l.label === "Our Solutions" && (
                      <div className="pl-4 flex flex-col gap-4 mt-2 border-l-2 border-white/20">
                        {serviceCategories.map((cat) => (
                          <div key={cat.title} className="flex flex-col gap-2">
                            <span className="text-sm font-bold text-white/60 uppercase">{cat.title}</span>
                            <div className="flex flex-col gap-2 pl-2">
                              {cat.items.map(item => (
                                <a 
                                  key={item} 
                                  href="#services"
                                  onClick={() => setOpen(false)}
                                  className="text-sm text-white/80 hover:text-white"
                                >
                                  {item}
                                </a>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
