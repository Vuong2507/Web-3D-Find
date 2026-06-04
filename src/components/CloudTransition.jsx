import { motion, useTransform } from 'framer-motion';

export default function CloudTransition({ progress }) {
  // Cloud appears at 0.13, fully covers at 0.16, disappears at 0.19
  const opacity = useTransform(progress, [0.13, 0.16, 0.19], [0, 1, 0]);
  const scale = useTransform(progress, [0.13, 0.16, 0.19], [0.5, 1.2, 1.8]);

  return (
    <motion.div 
      className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center mix-blend-screen"
      style={{ opacity, scale }}
    >
      <div className="relative w-[150vw] h-[150vh] flex items-center justify-center filter blur-[100px] md:blur-[150px]">
        {/* Cloud blobs */}
        <div className="absolute w-[80vw] h-[80vw] bg-white rounded-full -translate-x-[20%] -translate-y-[10%]" />
        <div className="absolute w-[90vw] h-[90vw] bg-gray-200 rounded-full translate-x-[20%] translate-y-[20%]" />
        <div className="absolute w-[100vw] h-[100vw] bg-white rounded-full" />
      </div>
    </motion.div>
  );
}
