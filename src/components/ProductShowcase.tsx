import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import heroBottle from "@/assets/hero-bottle.png";

const features = [
  {
    id: 1,
    title: "BPA-Free Premium Steel",
    description: "Medical-grade 18/8 stainless steel that keeps your water pure and fresh, free from harmful chemicals.",
    position: { top: "15%", left: "10%" },
    line: "right",
  },
  {
    id: 2,
    title: "Vacuum Insulation",
    description: "Double-wall vacuum technology maintains temperature for up to 24 hours cold, 12 hours hot.",
    position: { top: "35%", right: "8%" },
    line: "left",
  },
  {
    id: 3,
    title: "Leak-Proof Cap",
    description: "Precision-engineered seal with silicone gasket ensures zero leakage in any position.",
    position: { top: "10%", right: "15%" },
    line: "left",
  },
  {
    id: 4,
    title: "Ergonomic Base",
    description: "Weighted base prevents tipping while the curved profile fits perfectly in your hand.",
    position: { bottom: "20%", left: "12%" },
    line: "right",
  },
];

const ProductShowcase = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [activeFeature, setActiveFeature] = useState<number | null>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bottleScale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.5, 1, 1, 0.8]);
  const bottleRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-10, 0, 10]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="relative py-32 min-h-screen overflow-hidden bg-gradient-to-b from-background to-ocean-foam/30">
      <div className="container relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Product Details
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Crafted with
            <span className="text-gradient-ocean"> Precision</span>
          </h2>
        </motion.div>

        <div className="relative h-[600px] md:h-[700px]">
          {/* Central bottle */}
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
            style={{ scale: bottleScale, rotate: bottleRotate, opacity }}
          >
            <motion.img
              src={heroBottle}
              alt="Zero Drop Bottle Showcase"
              className="w-48 md:w-72 lg:w-80 h-auto drop-shadow-2xl"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            
            {/* Glow effect */}
            <div className="absolute inset-0 -z-10 blur-3xl bg-primary/20 rounded-full scale-150" />
          </motion.div>

          {/* Feature hotspots */}
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              className="absolute"
              style={feature.position as React.CSSProperties}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
            >
              <motion.div
                className={`relative max-w-xs p-4 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50 cursor-pointer transition-all duration-300 ${
                  activeFeature === feature.id ? "border-primary shadow-glow" : ""
                }`}
                whileHover={{ scale: 1.05 }}
                onHoverStart={() => setActiveFeature(feature.id)}
                onHoverEnd={() => setActiveFeature(null)}
              >
                {/* Pulse indicator */}
                <div className="absolute -top-2 -right-2">
                  <span className="relative flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-primary" />
                  </span>
                </div>

                <h4 className="font-display font-semibold text-foreground mb-2">
                  {feature.title}
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative circles */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full border border-primary/10"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full border border-accent/10"
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />
    </section>
  );
};

export default ProductShowcase;
