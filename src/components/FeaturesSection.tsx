import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroBottle from "@/assets/hero-bottle.png";

const features = [
  {
    title: "Triple Insulation",
    description: "Keeps drinks cold for 24 hours or hot for 12 hours with our proprietary vacuum technology.",
    icon: "🧊",
  },
  {
    title: "Eco-Friendly",
    description: "Made from 100% recycled stainless steel. One bottle saves 1,500 plastic bottles annually.",
    icon: "🌱",
  },
  {
    title: "Leak-Proof Design",
    description: "Advanced seal technology ensures zero drops escape, even when turned upside down.",
    icon: "💧",
  },
  {
    title: "Ergonomic Grip",
    description: "Designed to fit perfectly in your hand with a soft-touch coating for maximum comfort.",
    icon: "✋",
  },
];

const FeaturesSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bottleScale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.6, 1.2, 1.2, 0.8]);
  const bottleRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-20, 0, 20]);
  const bottleX = useTransform(scrollYProgress, [0, 0.5, 1], ["-50%", "0%", "50%"]);

  return (
    <section ref={ref} className="relative py-32 overflow-hidden bg-background">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-ocean-foam/50 to-background" />

      {/* Central floating bottle */}
      <div className="sticky top-1/2 -translate-y-1/2 h-0 z-0 pointer-events-none">
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            scale: bottleScale,
            rotate: bottleRotate,
            x: bottleX,
          }}
        >
          <img
            src={heroBottle}
            alt="Zero Drop Bottle"
            className="w-64 md:w-96 h-auto opacity-10 blur-sm"
          />
        </motion.div>
      </div>

      <div className="container relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Why Zero Drop?
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Engineered for
            <span className="text-gradient-ocean"> Perfection</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every detail meticulously crafted to deliver the ultimate hydration experience.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group relative p-8 rounded-3xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-500"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <motion.div
                className="text-5xl mb-6"
                whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
              >
                {feature.icon}
              </motion.div>
              
              <h3 className="text-2xl font-display font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              {/* Corner accent */}
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
