import { useState } from 'react';
import { motion, useTransform, useReducedMotion } from 'framer-motion';

export default function GallerySection({ start, end, progress, index }) {
  const shouldReduceMotion = useReducedMotion();
  const [isPaused, setIsPaused] = useState(false);

  const fadeInStart = Math.max(0, start - 0.02);
  const opacity = useTransform(progress, [fadeInStart, start, 1], [0, 1, 1]);
  const pointerEvents = useTransform(progress, [fadeInStart, start, 1], ["none", "auto", "auto"]);
  const zIndex = index * 10;

  const images = [
    "/ngoai-that.webp",
    "/phong-khach.webp",
    "/bep.webp",
    "/phong-ngu.webp",
    "/phong-tam.webp",
    "/ngoai-that.png",
    "/phong-khach.png",
    "/bep.png",
    "/phong-ngu.png",
    "/phong-tam.png"
  ];

  const imageLabels = ["Exterior", "Living Room", "Kitchen", "Master Bedroom", "Bathroom"];

  return (
    <motion.div
      className="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-brand-dark overflow-hidden"
      style={{ opacity, zIndex, pointerEvents }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-accent/5 via-brand-dark to-brand-dark pointer-events-none" />

      <div className="absolute top-[15%] text-center z-20 w-full">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-2 drop-shadow-lg">
          Discover Our Portfolio
        </h2>
        <p className="text-xl text-brand-accent font-light drop-shadow-md">
          A Journey Through Elegance
        </p>
      </div>

      <div
        className="relative w-full flex items-center overflow-hidden mt-20"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        aria-label="Portfolio gallery"
        role="region"
      >
        <motion.div
          className="flex gap-6 md:gap-10 px-6"
          animate={shouldReduceMotion ? { x: "0%" } : { x: ["0%", "-50%"] }}
          transition={shouldReduceMotion ? {} : {
            ease: "linear",
            duration: 35,
            repeat: Infinity,
            repeatType: "loop",
          }}
          style={isPaused && !shouldReduceMotion ? { animationPlayState: 'paused' } : {}}
        >
          {images.map((src, i) => (
            <div
              key={i}
              className="relative shrink-0 w-[280px] h-[180px] md:w-[480px] md:h-[320px] rounded-xl overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.5)] border border-white/10"
            >
              <img
                src={src}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                alt={imageLabels[i % imageLabels.length]}
              />
              <div className="absolute inset-0 bg-black/40 hover:bg-transparent transition-colors duration-500" />
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
