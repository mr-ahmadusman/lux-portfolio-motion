import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Calendar, Camera } from 'lucide-react';

const WildlifeStories = () => {
  const [activeStory, setActiveStory] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const stories = [
    {
      id: 1,
      title: "The Last Giants",
      location: "Amboseli National Park, Kenya",
      date: "March 2024",
      description: "Following the ancient migration routes of the last elephant herds, capturing their majesty against the backdrop of Mount Kilimanjaro. This project took 6 months of patient observation to document their family bonds and survival instincts.",
      image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      stats: {
        days: 180,
        shots: 2847,
        species: 12
      }
    },
    {
      id: 2,
      title: "Arctic Predators",
      location: "Svalbard, Norway",
      date: "January 2024",
      description: "In the extreme conditions of the Arctic, I documented the hunting strategies of polar bears during the harsh winter months. Each photograph tells a story of adaptation and survival in one of Earth's most challenging environments.",
      image: "https://images.unsplash.com/photo-1551201983-5e2e2e7e0598?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      stats: {
        days: 45,
        shots: 1230,
        species: 8
      }
    },
    {
      id: 3,
      title: "Rainforest Secrets",
      location: "Amazon Basin, Brazil",
      date: "August 2023",
      description: "Deep in the Amazon rainforest, I spent weeks in the canopy documenting the hidden world of arboreal species. From jaguars to poison dart frogs, each creature plays a vital role in this complex ecosystem.",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      stats: {
        days: 120,
        shots: 3456,
        species: 87
      }
    }
  ];

  const nextStory = () => {
    setActiveStory((prev) => (prev + 1) % stories.length);
  };

  const prevStory = () => {
    setActiveStory((prev) => (prev - 1 + stories.length) % stories.length);
  };

  return (
    <section ref={containerRef} className="relative py-32 overflow-hidden bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="font-playfair text-5xl md:text-7xl font-bold text-gradient mb-6"
            style={{ y }}
          >
            Wildlife Stories
          </motion.h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Every photograph has a story. Dive deep into the adventures, challenges, and magical moments that define each expedition.
          </p>
        </motion.div>

        {/* Story Showcase */}
        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[600px]">
            {/* Story Image */}
            <motion.div 
              className="relative"
              key={`image-${activeStory}`}
              initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8, type: "spring" }}
            >
              <div className="relative overflow-hidden rounded-3xl aspect-[4/3] shadow-2xl">
                <img
                  src={stories[activeStory].image}
                  alt={stories[activeStory].title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Image Overlay Info */}
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      <span>{stories[activeStory].location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{stories[activeStory].date}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Stats */}
              <motion.div 
                className="absolute -bottom-8 -right-8 bg-primary text-primary-foreground rounded-2xl p-6 shadow-xl"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
              >
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold">{stories[activeStory].stats.days}</div>
                    <div className="text-xs opacity-80">Days</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{stories[activeStory].stats.shots}</div>
                    <div className="text-xs opacity-80">Shots</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{stories[activeStory].stats.species}</div>
                    <div className="text-xs opacity-80">Species</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Story Content */}
            <motion.div 
              className="space-y-8"
              key={`content-${activeStory}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div>
                <motion.h3 
                  className="font-playfair text-4xl lg:text-5xl font-bold text-foreground mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {stories[activeStory].title}
                </motion.h3>
                
                <motion.div 
                  className="flex items-center space-x-6 text-muted-foreground mb-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span>{stories[activeStory].location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    <span>{stories[activeStory].date}</span>
                  </div>
                </motion.div>

                <motion.p 
                  className="text-lg text-muted-foreground leading-relaxed mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  {stories[activeStory].description}
                </motion.p>
              </div>

              {/* Navigation */}
              <motion.div 
                className="flex items-center justify-between"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <div className="flex space-x-4">
                  <motion.button
                    onClick={prevStory}
                    className="flex items-center justify-center w-12 h-12 bg-secondary hover:bg-primary text-secondary-foreground hover:text-primary-foreground rounded-full transition-all duration-300 shadow-lg"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    data-cursor="hover"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </motion.button>
                  
                  <motion.button
                    onClick={nextStory}
                    className="flex items-center justify-center w-12 h-12 bg-secondary hover:bg-primary text-secondary-foreground hover:text-primary-foreground rounded-full transition-all duration-300 shadow-lg"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    data-cursor="hover"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </motion.button>
                </div>

                {/* Story Indicators */}
                <div className="flex space-x-2">
                  {stories.map((_, index) => (
                    <motion.button
                      key={index}
                      onClick={() => setActiveStory(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === activeStory ? 'bg-primary' : 'bg-muted'
                      }`}
                      whileHover={{ scale: 1.2 }}
                      data-cursor="hover"
                    />
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Background Elements */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-gradient-to-br from-accent/10 to-primary/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.2, 0.4],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </section>
  );
};

export default WildlifeStories;