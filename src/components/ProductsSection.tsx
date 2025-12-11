import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import heroBottle from "@/assets/hero-bottle.png";
import waterCan from "@/assets/water-can.png";

const products = [
  {
    id: 1,
    name: "Classic Pure",
    description: "Our signature 750ml bottle, perfect for everyday hydration.",
    price: "$49",
    image: heroBottle,
    color: "from-primary/20 to-accent/20",
  },
  {
    id: 2,
    name: "Sparkling Wave",
    description: "Premium sparkling water in recyclable aluminum cans.",
    price: "$24/12pk",
    image: waterCan,
    color: "from-accent/20 to-ocean-light/20",
  },
  {
    id: 3,
    name: "Active Sport",
    description: "Lightweight 500ml design for the active lifestyle.",
    price: "$39",
    image: heroBottle,
    color: "from-ocean-mid/20 to-primary/20",
  },
];

const ProductsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Animated background */}
      <motion.div
        className="absolute inset-0 bg-gradient-ocean opacity-5"
        style={{ y: backgroundY }}
      />

      <div className="container relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Our Products
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Choose Your
            <span className="text-gradient-ocean"> Hydration</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From reusable bottles to premium canned water, find your perfect match.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              className="group relative"
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
            >
              <div className="relative rounded-3xl overflow-hidden bg-card border border-border/50 hover:border-primary/30 transition-all duration-500">
                {/* Product image container */}
                <div className={`relative h-80 bg-gradient-to-br ${product.color} flex items-center justify-center overflow-hidden`}>
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-40 h-auto object-contain z-10"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.5 }}
                    animate={{
                      y: [0, -10, 0],
                    }}
                    style={{
                      animationDuration: "4s",
                    }}
                  />
                  
                  {/* Ripple effect */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full bg-primary/10 animate-ripple" />
                  </div>
                </div>

                {/* Product info */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-display font-semibold text-foreground">
                      {product.name}
                    </h3>
                    <span className="text-lg font-bold text-primary">
                      {product.price}
                    </span>
                  </div>
                  
                  <p className="text-muted-foreground text-sm mb-6">
                    {product.description}
                  </p>

                  <Button variant="outline" className="w-full group-hover:variant-hero transition-all duration-300">
                    Add to Cart
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Button variant="hero" size="xl">
            View All Products
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;
