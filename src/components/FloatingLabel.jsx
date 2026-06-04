import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export default function FloatingLabel({ label, material, color, brand, lineDirection = 'right' }) {
  const [isActive, setIsActive] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const lineVariants = {
    hidden: { scaleX: 0, scaleY: 0, opacity: 0 },
    visible: {
      scaleX: 1, scaleY: 1, opacity: 1,
      transition: { duration: shouldReduceMotion ? 0 : 0.3, ease: "easeOut" }
    }
  };

  const lineClass = {
    left: "right-0 top-1/2 w-16 md:w-32 h-px origin-right -translate-y-1/2",
    right: "left-0 top-1/2 w-16 md:w-32 h-px origin-left -translate-y-1/2",
    top: "bottom-0 left-1/2 w-px h-16 md:h-32 origin-bottom -translate-x-1/2",
    bottom: "top-0 left-1/2 w-px h-16 md:h-32 origin-top -translate-x-1/2",
  }[lineDirection];

  const cardPos = {
    left: "right-16 md:right-32 top-1/2 -translate-y-1/2",
    right: "left-16 md:left-32 top-1/2 -translate-y-1/2",
    top: "bottom-16 md:bottom-32 left-1/2 -translate-x-1/2",
    bottom: "top-16 md:top-32 left-1/2 -translate-x-1/2",
  }[lineDirection];

  return (
    <motion.div
      className="relative z-50 flex items-center justify-center w-16 h-16 -translate-x-1/2 -translate-y-1/2 cursor-crosshair pointer-events-auto"
      tabIndex={0}
      role="button"
      aria-label={`${label} — ${material}, ${color}, ${brand}`}
      aria-expanded={isActive}
      onHoverStart={() => setIsActive(true)}
      onHoverEnd={() => setIsActive(false)}
      onFocus={() => setIsActive(true)}
      onBlur={() => setIsActive(false)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIsActive(v => !v);
        }
        if (e.key === 'Escape') setIsActive(false);
      }}
    >
      {/* Anchor Dot */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
        className="w-4 h-4 bg-brand-accent/20 rounded-full flex items-center justify-center"
      >
        <div className="w-2.5 h-2.5 bg-brand-accent rounded-full shadow-[0_0_15px_#deff9a]" />
      </motion.div>

      <AnimatePresence>
        {isActive && (
          <>
            {/* Connecting Line */}
            <motion.div
              variants={lineVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className={`absolute bg-brand-accent/80 shadow-[0_0_8px_#deff9a] ${lineClass}`}
            />

            {/* Label Card */}
            <motion.div
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.8 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
              className={`absolute ${cardPos}`}
            >
              <div className="bg-brand-dark/80 backdrop-blur-md border border-white/10 rounded-lg p-3 shadow-2xl min-w-[180px] md:min-w-[220px] border-brand-accent/30 pointer-events-none">
                <div className="flex items-center gap-2 mb-2 border-b border-white/10 pb-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
                  <div className="text-[10px] md:text-xs text-brand-accent uppercase tracking-widest font-bold">
                    {label}
                  </div>
                </div>
                <div className="flex flex-col gap-1 mt-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Material:</span>
                    <span className="text-white font-medium text-right ml-2">{material}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Color:</span>
                    <span className="text-white font-medium text-right ml-2">{color}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Brand:</span>
                    <span className="text-brand-accent font-medium text-right ml-2">{brand}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
