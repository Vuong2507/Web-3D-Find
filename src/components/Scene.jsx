import { motion, useTransform, useReducedMotion } from 'framer-motion';
import FloatingLabel from './FloatingLabel';

export default function Scene({ bgImage, title, subtitle, labels, start, end, progress, index }) {
  const shouldReduceMotion = useReducedMotion();

  const scaleOutput = index === 0 ? [1, 1.8] : [1, 1.5];
  const scale = useTransform(progress, [start, end], shouldReduceMotion ? [1, 1] : scaleOutput);

  const x = useTransform(progress, [start, end], (index === 0 && !shouldReduceMotion) ? ["0%", "-25%"] : ["0%", "0%"]);
  const y = useTransform(progress, [start, end], (index === 0 && !shouldReduceMotion) ? ["0%", "25%"] : ["0%", "0%"]);

  const fadeInStart = Math.max(0, start - 0.03);
  const fadeOutStart = end - 0.03;

  let opacityInput, opacityOutput, pointerEventsOutput;
  if (index === 0) {
    opacityInput = [0, fadeOutStart, end];
    opacityOutput = [1, 1, 0];
    pointerEventsOutput = ["auto", "auto", "none"];
  } else {
    opacityInput = [fadeInStart, start, fadeOutStart, end];
    opacityOutput = [0, 1, 1, 0];
    pointerEventsOutput = ["none", "auto", "auto", "none"];
  }

  const opacity = useTransform(progress, opacityInput, opacityOutput);
  const pointerEvents = useTransform(progress, opacityInput, pointerEventsOutput);
  const zIndex = index * 10;

  let textOpacityInput, textOpacityOutput;
  if (index === 0) {
    textOpacityInput = [0, fadeOutStart - 0.03, fadeOutStart];
    textOpacityOutput = [1, 1, 0];
  } else {
    textOpacityInput = [start + 0.01, start + 0.03, fadeOutStart - 0.03, fadeOutStart];
    textOpacityOutput = [0, 1, 1, 0];
  }
  const textOpacity = useTransform(progress, textOpacityInput, textOpacityOutput);

  return (
    <motion.div
      className="absolute inset-0 w-full h-full flex items-center justify-center"
      style={{ opacity, zIndex, pointerEvents }}
    >
      <div className="absolute inset-0 overflow-hidden">
        <picture className="absolute inset-0 w-full h-full">
          <source srcSet={bgImage.replace('.png', '.webp')} type="image/webp" />
          <motion.img
            src={bgImage}
            alt={title}
            loading={index === 0 ? "eager" : "lazy"}
            className="absolute inset-0 w-full h-full object-cover origin-center"
            style={{ scale, x, y }}
          />
        </picture>
        <div className="absolute inset-0 bg-brand-dark/20 pointer-events-none" />

        <motion.div
          className="absolute inset-x-0 top-[15%] md:top-[10%] flex flex-col items-center justify-center pointer-events-none z-10"
          style={{ opacity: textOpacity }}
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-2 md:mb-4 drop-shadow-xl px-4 text-center">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg md:text-xl text-brand-accent font-light drop-shadow-lg px-4 text-center max-w-2xl">
              {subtitle}
            </p>
          )}
        </motion.div>

        <motion.div
          className="absolute inset-0 z-30"
          style={{ opacity: textOpacity }}
        >
          {labels && labels.map((label, i) => (
            <div
              key={i}
              className="absolute"
              style={{ left: `${label.x}%`, top: `${label.y}%` }}
            >
              <FloatingLabel {...label} />
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
