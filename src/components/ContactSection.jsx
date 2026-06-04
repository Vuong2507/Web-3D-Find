import { motion, useTransform } from 'framer-motion';

export default function ContactSection({ start, end, progress, index }) {
  const fadeInStart = Math.max(0, start - 0.02);
  const opacity = useTransform(progress, [fadeInStart, start, 1], [0, 1, 1]);
  const pointerEvents = useTransform(progress, [fadeInStart, start, 1], ["none", "auto", "auto"]);
  const zIndex = index * 10;

  return (
    <motion.div 
      className="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-brand-dark"
      style={{ opacity, zIndex, pointerEvents }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-accent/10 via-brand-dark to-brand-dark pointer-events-none" />
      
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-4xl mx-auto px-6 pointer-events-auto"
      >
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4">
            Ready to Move In?
          </h2>
          <p className="text-gray-400 text-lg md:text-xl">
            Experience true luxury living. Schedule your private tour today.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm text-gray-300 ml-1">Full Name</label>
              <input type="text" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors" placeholder="John Doe" />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-300 ml-1">Phone Number</label>
              <input type="tel" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors" placeholder="+1 (555) 000-0000" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm text-gray-300 ml-1">Preferred Tour Date</label>
              <input type="date" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors" />
            </div>
            <div className="md:col-span-2 pt-4">
              <button type="button" className="w-full bg-brand-accent text-brand-dark font-bold text-lg py-4 rounded-xl hover:bg-brand-accent/90 transition-colors shadow-[0_0_20px_rgba(222,255,154,0.3)] hover:shadow-[0_0_30px_rgba(222,255,154,0.5)]">
                BOOK VIP TOUR
              </button>
            </div>
          </form>
        </div>

        <div className="mt-16 text-center text-gray-500 flex flex-col md:flex-row items-center justify-between border-t border-white/10 pt-8">
          <div>© 2026 FIND Real Estate. All rights reserved.</div>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-accent transition-colors">Facebook</a>
            <a href="#" className="hover:text-brand-accent transition-colors">Instagram</a>
            <a href="#" className="hover:text-brand-accent transition-colors">YouTube</a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
