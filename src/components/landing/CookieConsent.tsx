import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Cookie } from "lucide-react";

export const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-6 left-6 z-[9999] w-[calc(100vw-3rem)] max-w-2xl"
        >
          <div className="bg-white/95 backdrop-blur-xl border border-primary/10 shadow-[0_20px_50px_rgba(0,0,0,0.15)] rounded-[32px] p-6 md:p-8 relative overflow-hidden group">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-700" />
            
            <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
              {/* Icon */}
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-primary/20 animate-pulse-slow">
                <Cookie className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-foreground font-black text-xl mb-2 tracking-tight">Cookie Settings</h3>
                <p className="text-slate-500 text-sm leading-relaxed max-w-md">
                  We use cookies to enhance your experience and analyze our traffic. By clicking "Accept", you consent to our use of cookies.
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
                <button
                  onClick={handleAccept}
                  className="flex-1 md:flex-none px-8 py-4 bg-primary text-white rounded-2xl font-bold text-sm hover:bg-primary/90 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-primary/20 whitespace-nowrap"
                >
                  Accept
                </button>
                <button
                  onClick={handleDecline}
                  className="flex-1 md:flex-none px-8 py-4 bg-slate-100 text-foreground rounded-2xl font-bold text-sm hover:bg-slate-200 transition-all hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
                >
                  Decline
                </button>
              </div>
            </div>

            <button
              onClick={() => setIsVisible(false)}
              className="absolute top-6 right-6 p-1 text-slate-300 hover:text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

