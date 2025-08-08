import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Camera, Zap, Aperture, Focus, Layers, Settings } from 'lucide-react';
import gearShowcaseBg from '../assets/gear-showcase.jpg';

const GearShowcase = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const x = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);

  const gearItems = [
    {
      icon: Camera,
      name: "Canon EOS R5",
      description: "Professional mirrorless camera for wildlife photography",
      specs: "45MP • 20fps • Weather Sealed",
      position: { x: 20, y: 30 }
    },
    {
      icon: Focus,
      name: "600mm f/4L",
      description: "Super telephoto lens for distant wildlife subjects",
      specs: "Image Stabilization • Weather Resistant",
      position: { x: 70, y: 20 }
    },
    {
      icon: Zap,
      name: "Battery Grip",
      description: "Extended power for long expedition shoots",
      specs: "Dual Battery • Weather Sealed",
      position: { x: 15, y: 70 }
    },
    {
      icon: Layers,
      name: "Tripod System",
      description: "Carbon fiber support for stable shots",
      specs: "Lightweight • Quick Release",
      position: { x: 65, y: 75 }
    },
    {
      icon: Aperture,
      name: "Filters",
      description: "Polarizing and ND filters for perfect exposure",
      specs: "UV Protection • Anti-Reflective",
      position: { x: 40, y: 60 }
    },
    {
      icon: Settings,
      name: "Remote Control",
      description: "Wireless camera triggering for wildlife shots",
      specs: "200m Range • Silent Operation",
      position: { x: 85, y: 45 }
    }
  ];

  const titleLetters = "Professional Gear".split('');

  return (
    <section ref={containerRef} className="relative py-32 overflow-hidden bg-secondary">
      {/* Background Image */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ x, rotate }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{ backgroundImage: `url(${gearShowcaseBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/95" />
      </motion.div>

      <div className="relative z-10 container mx-auto px-6">
        {/* Animated Title */}
        <motion.div 
          className="text-center mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="font-playfair text-5xl md:text-7xl font-bold mb-6 overflow-hidden">
            {titleLetters.map((letter, i) => (
              <motion.span
                key={i}
                className="inline-block text-foreground"
                initial={{ y: 100, rotateX: -90 }}
                whileInView={{ 
                  y: 0, 
                  rotateX: 0,
                  transition: { 
                    delay: i * 0.1,
                    duration: 0.8,
                    type: "spring",
                    stiffness: 100
                  }
                }}
                viewport={{ once: true }}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </motion.span>
            ))}
          </div>
          
          <motion.p
            className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            Behind every stunning wildlife photograph lies precision equipment, 
            carefully chosen for the demands of nature photography
          </motion.p>
        </motion.div>

        {/* Interactive Gear Layout */}
        <div className="relative max-w-6xl mx-auto">
          {/* Central Hub */}
          <motion.div 
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20"
            initial={{ scale: 0, rotate: 180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="w-32 h-32 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-2xl">
              <Camera className="w-16 h-16 text-white" />
            </div>
            
            {/* Pulsing Ring */}
            <motion.div
              className="absolute inset-0 rounded-full border-4 border-primary/30"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.2, 0.5]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>

          {/* Gear Items Container */}
          <div className="relative w-full h-[600px]">
            {gearItems.map((item, index) => (
              <motion.div
                key={index}
                className="absolute group cursor-pointer"
                style={{
                  left: `${item.position.x}%`,
                  top: `${item.position.y}%`,
                  transform: 'translate(-50%, -50%)'
                }}
                initial={{ 
                  opacity: 0, 
                  scale: 0,
                  rotate: -180
                }}
                whileInView={{ 
                  opacity: 1, 
                  scale: 1,
                  rotate: 0,
                  transition: { 
                    delay: index * 0.2 + 0.5,
                    duration: 0.8,
                    type: "spring",
                    stiffness: 100
                  }
                }}
                whileHover={{ 
                  scale: 1.1,
                  z: 10
                }}
                viewport={{ once: true }}
                data-cursor="hover"
              >
                {/* Connection Line */}
                <motion.svg
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                  width="200"
                  height="200"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ delay: index * 0.2 + 0.8, duration: 1 }}
                  viewport={{ once: true }}
                >
                  <line
                    x1="100"
                    y1="100"
                    x2={100 + (50 - item.position.x) * 2}
                    y2={100 + (50 - item.position.y) * 2}
                    stroke="hsl(var(--primary))"
                    strokeWidth="2"
                    strokeOpacity="0.3"
                    strokeDasharray="4 4"
                  />
                </motion.svg>

                {/* Gear Card */}
                <div className="glass-effect rounded-2xl p-6 w-64 text-center relative overflow-hidden">
                  {/* Background Animation */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100"
                    transition={{ duration: 0.3 }}
                  />

                  {/* Icon */}
                  <motion.div 
                    className="relative z-10 mb-4"
                    whileHover={{ 
                      rotate: [0, -10, 10, 0],
                      scale: 1.1
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-primary to-accent p-3">
                      <item.icon className="w-full h-full text-white" />
                    </div>
                  </motion.div>

                  {/* Content */}
                  <h3 className="relative z-10 font-bold text-lg text-foreground mb-2">
                    {item.name}
                  </h3>
                  
                  <p className="relative z-10 text-muted-foreground text-sm mb-3 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="relative z-10 text-xs text-primary font-medium bg-primary/10 rounded-lg px-3 py-2">
                    {item.specs}
                  </div>

                  {/* Floating Indicator */}
                  <motion.div
                    className="absolute top-2 right-2 w-3 h-3 bg-accent rounded-full"
                    animate={{ 
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.3
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="btn-expedition group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-cursor="hover"
          >
            <span className="relative z-10">Explore Full Equipment List</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default GearShowcase;