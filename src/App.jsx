import { useRef, useEffect } from 'react';
import { useScroll, useTransform, motion, useReducedMotion } from 'framer-motion';
import Scene from './components/Scene';
import GallerySection from './components/GallerySection';

export default function App() {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  const scenes = [
    {
      id: "exterior",
      bgImage: "/ngoai-that.png",
      title: "FIND Real Estate",
      subtitle: "Virtual Home Tour",
      labels: [],
      start: 0,
      end: 0.16
    },
    {
      id: "living-room",
      bgImage: "/phong-khach.png",
      title: "Living Room",
      subtitle: "Elegant Open Space",
      labels: [
        { label: "Sofa", material: "Natural Cowhide", color: "Nero Black", brand: "Minotti", x: 25, y: 45, lineDirection: 'right' },
        { label: "Coffee Table", material: "Tempered Glass", color: "Transparent", brand: "B&B Italia", x: 65, y: 65, lineDirection: 'left' },
        { label: "Ceiling", material: "Solid Oak", color: "Dark Brown", brand: "Custom Crafted", x: 50, y: 25, lineDirection: 'bottom' }
      ],
      start: 0.16,
      end: 0.32
    },
    {
      id: "kitchen",
      bgImage: "/bep.png",
      title: "Kitchen Area",
      subtitle: "Where Inspiration Flows",
      labels: [
        { label: "Island", material: "Nero Marquina", color: "Black & White", brand: "Antolini", x: 40, y: 70, lineDirection: 'top' },
        { label: "Appliances", material: "Stainless Steel", color: "Titanium", brand: "Gaggenau", x: 75, y: 45, lineDirection: 'left' },
        { label: "Pendant Light", material: "Solid Brass", color: "Rose Gold", brand: "Flos", x: 20, y: 30, lineDirection: 'right' }
      ],
      start: 0.32,
      end: 0.48
    },
    {
      id: "master",
      bgImage: "/phong-ngu.png",
      title: "Master Bedroom",
      subtitle: "A Regal Sanctuary",
      labels: [
        { label: "Window", material: "3-Layer Low-E Glass", color: "Transparent", brand: "Schüco", x: 20, y: 55, lineDirection: 'right' },
        { label: "Acoustic Panel", material: "Acoustic Wood", color: "Walnut Brown", brand: "Woodnotes", x: 80, y: 40, lineDirection: 'left' },
        { label: "Bed", material: "Premium Linen", color: "Silver Gray", brand: "Poliform", x: 50, y: 75, lineDirection: 'top' }
      ],
      start: 0.48,
      end: 0.64
    },
    {
      id: "bathroom",
      bgImage: "/phong-tam.png",
      title: "Wellness Bathroom",
      subtitle: "Private Home Spa",
      labels: [
        { label: "Bathtub", material: "Monolithic Stone", color: "Matte Black", brand: "Agape", x: 60, y: 80, lineDirection: 'top' },
        { label: "Shower", material: "Chrome Plated Brass", color: "Silver", brand: "Dornbracht", x: 35, y: 25, lineDirection: 'bottom' },
        { label: "Floor", material: "Heated Natural Stone", color: "Ash Gray", brand: "Porcelanosa", x: 80, y: 90, lineDirection: 'left' }
      ],
      start: 0.64,
      end: 0.80
    }
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main ref={containerRef} className="relative h-[600vh] w-full bg-brand-dark">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        {scenes.map((scene, index) => (
          <Scene 
            key={scene.id} 
            {...scene} 
            progress={scrollYProgress}
            index={index}
          />
        ))}
        <GallerySection
          start={0.80}
          end={1.0}
          progress={scrollYProgress}
          index={5}
        />

        {/* Scroll hint — fades out after first scroll */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-50 pointer-events-none"
          style={{ opacity: scrollHintOpacity }}
          aria-hidden="true"
        >
          <span className="text-xs text-brand-accent uppercase tracking-widest font-medium">Scroll to explore</span>
          <motion.div
            className="w-px h-10 bg-brand-accent/60"
            animate={shouldReduceMotion ? {} : { scaleY: [0, 1, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            style={{ originY: 0 }}
          />
        </motion.div>
      </div>
    </main>
  );
}
