import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { MapPin, Calendar, Camera, Award, Mountain, Waves, TreePine, Sun } from 'lucide-react';
import expeditionTimelineBg from '../assets/expedition-timeline.jpg';

const ExpeditionTimeline = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeExpedition, setActiveExpedition] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });
  
  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 100]);

  const expeditions = [
    {
      year: "2019",
      title: "African Safari",
      location: "Serengeti, Tanzania",
      icon: Sun,
      description: "Documented the Great Migration and captured intimate portraits of the Big Five",
      achievements: ["Wildlife Photographer of the Year Finalist", "50+ Species Documented"],
      color: "from-orange-500 to-red-500",
      coordinates: { x: 15, y: 25 }
    },
    {
      year: "2020",
      title: "Arctic Expedition",
      location: "Svalbard, Norway",
      icon: Mountain,
      description: "Chronicled polar bear behavior and the effects of climate change on Arctic wildlife",
      achievements: ["National Geographic Feature", "Climate Change Documentation"],
      color: "from-blue-500 to-cyan-500",
      coordinates: { x: 75, y: 15 }
    },
    {
      year: "2021",
      title: "Amazon Rainforest",
      location: "Peru & Brazil",
      icon: TreePine,
      description: "Explored biodiversity hotspots and indigenous wildlife conservation efforts",
      achievements: ["Conservation Impact Award", "100+ Species Catalogued"],
      color: "from-green-500 to-emerald-500",
      coordinates: { x: 25, y: 70 }
    },
    {
      year: "2022",
      title: "Marine Life",
      location: "Great Barrier Reef",
      icon: Waves,
      description: "Underwater photography showcasing coral ecosystems and marine biodiversity",
      achievements: ["Ocean Photography Prize", "Reef Conservation Partnership"],
      color: "from-teal-500 to-blue-600",
      coordinates: { x: 85, y: 60 }
    },
    {
      year: "2023",
      title: "Himalayan Wildlife",
      location: "Nepal & Bhutan",
      icon: Mountain,
      description: "High-altitude wildlife documentation in extreme mountain conditions",
      achievements: ["Altitude Record Holder", "Snow Leopard Documentation"],
      color: "from-purple-500 to-indigo-500",
      coordinates: { x: 60, y: 35 }
    },
    {
      year: "2024",
      title: "Conservation Stories",
      location: "Global Project",
      icon: Camera,
      description: "Ongoing worldwide documentation of conservation success stories",
      achievements: ["In Progress", "15 Countries Visited"],
      color: "from-primary to-accent",
      coordinates: { x: 45, y: 80 }
    }
  ];

  // Remove the complex pathVariants as it's causing TypeScript issues

  return (
    <section ref={containerRef} className="relative py-32 overflow-hidden">
      {/* Animated Background */}
      <motion.div 
        className="absolute inset-0 z-0"
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 2 }}
        viewport={{ once: true }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${expeditionTimelineBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      </motion.div>

      <div className="relative z-10 container mx-auto px-6">
        {/* Title */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="font-playfair text-5xl md:text-7xl font-bold text-white mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Expedition
            <span className="block text-gradient">Timeline</span>
          </motion.h2>
          
          <motion.p
            className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Journey through time and explore the expeditions that shaped my wildlife photography career
          </motion.p>
        </motion.div>

        {/* Interactive Timeline Map */}
        <div className="relative max-w-6xl mx-auto">
          <div className="relative w-full h-[700px] bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl overflow-hidden">
            {/* World Map Visualization */}
            <motion.svg
              className="absolute inset-0 w-full h-full opacity-20"
              viewBox="0 0 1000 500"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.2 }}
              transition={{ duration: 2 }}
              viewport={{ once: true }}
            >
              {/* Connecting Lines */}
              {expeditions.map((expedition, index) => (
                index < expeditions.length - 1 && (
                  <motion.line
                    key={`line-${index}`}
                    x1={expedition.coordinates.x * 10}
                    y1={expedition.coordinates.y * 5}
                    x2={expeditions[index + 1].coordinates.x * 10}
                    y2={expeditions[index + 1].coordinates.y * 5}
                    stroke="url(#gradient)"
                    strokeWidth="3"
                    strokeDasharray="10 5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ 
                      pathLength: 1, 
                      opacity: 1,
                      transition: { 
                        delay: index * 0.2,
                        duration: 1
                      }
                    }}
                    viewport={{ once: true }}
                  />
                )
              ))}
              
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="hsl(var(--primary))" />
                  <stop offset="100%" stopColor="hsl(var(--accent))" />
                </linearGradient>
              </defs>
            </motion.svg>

            {/* Expedition Points */}
            {expeditions.map((expedition, index) => (
              <motion.div
                key={index}
                className="absolute group cursor-pointer"
                style={{
                  left: `${expedition.coordinates.x}%`,
                  top: `${expedition.coordinates.y}%`,
                  transform: 'translate(-50%, -50%)'
                }}
                initial={{ 
                  opacity: 0, 
                  scale: 0,
                  y: 100
                }}
                whileInView={{ 
                  opacity: 1, 
                  scale: 1,
                  y: 0,
                  transition: { 
                    delay: index * 0.3,
                    duration: 0.8,
                    type: "spring",
                    stiffness: 100
                  }
                }}
                whileHover={{ scale: 1.1 }}
                onClick={() => setActiveExpedition(index)}
                viewport={{ once: true }}
                data-cursor="hover"
              >
                {/* Year Badge */}
                <motion.div
                  className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white/20 backdrop-blur-sm text-white text-sm font-bold px-3 py-1 rounded-full border border-white/30"
                  initial={{ opacity: 0, y: -10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.3 + 0.5 }}
                  viewport={{ once: true }}
                >
                  {expedition.year}
                </motion.div>

                {/* Expedition Point */}
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${expedition.color} p-4 relative z-10 shadow-2xl`}>
                  <expedition.icon className="w-full h-full text-white" />
                  
                  {/* Pulse Animation */}
                  <motion.div
                    className={`absolute inset-0 rounded-full bg-gradient-to-br ${expedition.color} opacity-75`}
                    animate={{ 
                      scale: [1, 1.5, 1],
                      opacity: [0.75, 0, 0.75]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.4
                    }}
                  />
                </div>

                {/* Expedition Info Card */}
                <motion.div
                  className={`absolute top-20 left-1/2 transform -translate-x-1/2 w-80 glass-effect rounded-2xl p-6 transition-all duration-300 ${
                    activeExpedition === index ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: activeExpedition === index ? 1 : 0,
                    y: activeExpedition === index ? 0 : 20,
                    scale: activeExpedition === index ? 1 : 0.95
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-playfair text-xl font-bold text-white mb-2">
                    {expedition.title}
                  </h3>
                  
                  <div className="flex items-center text-primary mb-3">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span className="text-sm">{expedition.location}</span>
                  </div>
                  
                  <p className="text-white/80 text-sm mb-4 leading-relaxed">
                    {expedition.description}
                  </p>

                  <div className="space-y-2">
                    {expedition.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-center text-xs text-white/70">
                        <Award className="w-3 h-3 mr-2 text-accent" />
                        {achievement}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <motion.div 
          className="flex justify-center mt-12 space-x-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          {expeditions.map((_, index) => (
            <motion.button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeExpedition === index ? 'bg-primary scale-125' : 'bg-white/30'
              }`}
              onClick={() => setActiveExpedition(index)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              data-cursor="hover"
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ExpeditionTimeline;