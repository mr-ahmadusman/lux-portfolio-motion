import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { TrendingUp, Heart, Globe, TreePine, Users, Award } from 'lucide-react';
import conservationImpactBg from '../assets/conservation-impact.jpg';

const ConservationImpact = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleProgress = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.2]);
  const scale = useSpring(scaleProgress, { stiffness: 100, damping: 30 });

  const impactStats = [
    {
      icon: TreePine,
      value: 25000,
      suffix: '+',
      label: 'Trees Planted',
      description: 'Through conservation photography projects',
      color: 'text-green-400'
    },
    {
      icon: Globe,
      value: 150,
      suffix: '+',
      label: 'Species Protected',
      description: 'Documented for conservation efforts',
      color: 'text-blue-400'
    },
    {
      icon: Users,
      value: 50000,
      suffix: '+',
      label: 'People Educated',
      description: 'About wildlife conservation',
      color: 'text-purple-400'
    },
    {
      icon: Heart,
      value: 2.5,
      suffix: 'M',
      label: 'Funds Raised',
      description: 'For conservation organizations',
      color: 'text-red-400'
    }
  ];

  const AnimatedCounter = ({ value, suffix }: { value: number; suffix: string }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!hasAnimated) return;

      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }, [hasAnimated, value]);

    return (
      <span className="font-bold">
        {value < 1000 ? count : (count / 1000).toFixed(1)}
        {suffix}
      </span>
    );
  };

  return (
    <section ref={containerRef} className="relative py-32 overflow-hidden">
      {/* Split Background Effect */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ scale }}
      >
        <div className="relative w-full h-full">
          {/* Before/After Split */}
          <div className="absolute inset-0 flex">
            {/* Before - Left Side */}
            <motion.div 
              className="w-1/2 relative overflow-hidden"
              initial={{ x: '-100%' }}
              whileInView={{ x: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center grayscale"
                style={{ backgroundImage: `url(${conservationImpactBg})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-red-900/60 to-red-600/40" />
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-2xl font-bold mb-2">Before</h3>
                <p className="text-red-200">Threatened Ecosystems</p>
              </div>
            </motion.div>

            {/* After - Right Side */}
            <motion.div 
              className="w-1/2 relative overflow-hidden"
              initial={{ x: '100%' }}
              whileInView={{ x: 0 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${conservationImpactBg})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-l from-green-900/60 to-green-600/40" />
              <div className="absolute bottom-8 right-8 text-white text-right">
                <h3 className="text-2xl font-bold mb-2">After</h3>
                <p className="text-green-200">Protected & Thriving</p>
              </div>
            </motion.div>
          </div>

          {/* Center Divider */}
          <motion.div 
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20"
            initial={{ scale: 0, rotate: 180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-4 border-white/30">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Content Overlay */}
      <div className="relative z-10 container mx-auto px-6">
        {/* Title Section */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.8 }
          }}
          viewport={{ once: true }}
          onViewportEnter={() => setHasAnimated(true)}
        >
          <motion.h2 
            className="font-playfair text-5xl md:text-6xl font-bold text-white mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            Conservation
            <span className="block text-gradient">Impact</span>
          </motion.h2>
          
          <motion.p
            className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Through the lens of conservation photography, we document change, inspire action, 
            and create lasting impact for wildlife and their habitats
          </motion.p>
        </motion.div>

        {/* Impact Stats Grid */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          {impactStats.map((stat, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ opacity: 0, y: 80, rotateX: -30 }}
              whileInView={{ 
                opacity: 1, 
                y: 0, 
                rotateX: 0,
                transition: { 
                  delay: index * 0.15,
                  duration: 0.8,
                  type: "spring",
                  stiffness: 100
                }
              }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              viewport={{ once: true }}
            >
              {/* Card */}
              <div className="glass-effect rounded-2xl p-8 h-full text-center relative overflow-hidden">
                {/* Background Animation */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />

                {/* Icon */}
                <motion.div 
                  className="relative z-10 mb-6"
                  whileHover={{ 
                    rotate: 360,
                    scale: 1.1
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary to-accent p-4 ${stat.color}`}>
                    <stat.icon className="w-full h-full text-white" />
                  </div>
                </motion.div>

                {/* Number */}
                <motion.div 
                  className="relative z-10 text-4xl font-bold text-white mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ 
                    delay: index * 0.15 + 0.5,
                    type: "spring",
                    stiffness: 200
                  }}
                  viewport={{ once: true }}
                >
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </motion.div>

                {/* Label */}
                <h3 className="relative z-10 font-semibold text-lg text-white mb-3">
                  {stat.label}
                </h3>

                {/* Description */}
                <p className="relative z-10 text-white/70 text-sm leading-relaxed">
                  {stat.description}
                </p>

                {/* Decorative Elements */}
                <motion.div
                  className="absolute top-4 right-4 w-2 h-2 bg-primary rounded-full opacity-60"
                  animate={{ 
                    scale: [1, 1.5, 1],
                    opacity: [0.6, 1, 0.6]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.4
                  }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quote Section */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="glass-effect rounded-3xl p-12 max-w-4xl mx-auto">
            <motion.blockquote 
              className="text-2xl md:text-3xl font-light text-white/90 mb-6 leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              "Every photograph tells a story of hope, resilience, and the urgent need 
              to protect our planet's incredible biodiversity."
            </motion.blockquote>
            
            <motion.div 
              className="flex items-center justify-center space-x-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Award className="w-6 h-6 text-primary" />
              <span className="text-white/80 font-medium">Marcus Wildhart</span>
              <span className="text-white/60">Conservation Photographer</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ConservationImpact;