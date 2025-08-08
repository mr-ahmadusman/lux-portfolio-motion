import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, X } from 'lucide-react';
import { Dialog, DialogContent, DialogOverlay } from './ui/dialog';
import wildlifeMotionBg from '../assets/wildlife-motion-bg.jpg';

const WildlifeMotion = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentVideo, setCurrentVideo] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const videoCategories = [
    {
      title: "Predators in Action",
      description: "Witness the raw power and grace of nature's apex predators",
      duration: "2:34",
      views: "1.2M",
      videoUrl: "https://www.youtube.com/embed/K0QHw7iy9eY"
    },
    {
      title: "Migration Spectacle", 
      description: "Follow the incredible journey of wildlife migrations",
      duration: "3:45",
      views: "850K",
      videoUrl: "https://www.youtube.com/embed/LmVAhVX5yhk"
    },
    {
      title: "Underwater Wonders",
      description: "Dive deep into marine wildlife behavior",
      duration: "4:12",
      views: "2.1M",
      videoUrl: "https://www.youtube.com/embed/uQITWbAaDx0"
    }
  ];

  const handleVideoClick = (index: number) => {
    setSelectedVideo(index);
    setIsModalOpen(true);
  };

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const letterAnimation = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.6,
        type: "spring" as const,
        stiffness: 120
      }
    }
  };

  const title = "Wildlife in Motion";

  return (
    <section ref={containerRef} className="relative py-32 overflow-hidden">
      {/* Animated Background */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
          style={{ backgroundImage: `url(${wildlifeMotionBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/80" />
      </motion.div>

      <motion.div 
        className="relative z-10 container mx-auto px-6"
        style={{ opacity }}
      >
        {/* Animated Title */}
        <motion.div 
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="font-playfair text-5xl md:text-7xl font-bold text-white mb-6 perspective-1000">
            {title.split('').map((char, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterAnimation}
                className="inline-block"
                style={{ transformOrigin: "bottom" }}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </div>
          
          <motion.p
            variants={textVariants}
            custom={1}
            className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed"
          >
            Experience the raw beauty of wildlife through cinematic motion photography and video
          </motion.p>
        </motion.div>

        {/* Video Grid */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {videoCategories.map((video, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ opacity: 0, y: 100, rotateY: -15 }}
              whileInView={{ 
                opacity: 1, 
                y: 0, 
                rotateY: 0,
                transition: { 
                  delay: index * 0.2,
                  duration: 0.8,
                  type: "spring",
                  stiffness: 80
                }
              }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              onClick={() => handleVideoClick(index)}
              data-cursor="hover"
            >
              {/* Video Preview Card */}
              <div className="glass-effect rounded-2xl p-6 h-full cursor-pointer transition-all duration-500 group-hover:shadow-2xl">
                {/* Fake Video Thumbnail */}
                <div className="relative mb-6 rounded-xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 aspect-video">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  {/* Play Button */}
                  <motion.div 
                    className="absolute inset-0 flex items-center justify-center"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                      <Play className="w-6 h-6 text-white ml-1" />
                    </div>
                  </motion.div>

                  {/* Duration Badge */}
                  <div className="absolute bottom-3 right-3 bg-black/70 text-white text-sm px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>

                {/* Video Info */}
                <motion.h3 
                  className="font-playfair text-xl font-bold text-white mb-3"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                >
                  {video.title}
                </motion.h3>
                
                <motion.p 
                  className="text-white/70 mb-4 leading-relaxed"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.4 }}
                >
                  {video.description}
                </motion.p>

                {/* Stats */}
                <motion.div 
                  className="flex items-center justify-between text-sm text-white/60"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                >
                  <span>{video.views} views</span>
                  <div className="flex items-center space-x-2">
                    <Volume2 className="w-4 h-4" />
                    <span>4K</span>
                  </div>
                </motion.div>
              </div>

              {/* Floating Elements */}
              <motion.div
                className="absolute -top-2 -right-2 w-4 h-4 bg-primary rounded-full opacity-0 group-hover:opacity-100"
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.3
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="btn-expedition group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-cursor="hover"
          >
            <span className="relative z-10">Watch Full Collection</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-accent to-primary rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              initial={{ scale: 0 }}
              whileHover={{ scale: 1 }}
            />
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Video Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl w-full p-0 bg-black border-none">
          <div className="relative aspect-video w-full">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 z-50 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <iframe
              src={videoCategories[selectedVideo]?.videoUrl}
              title={videoCategories[selectedVideo]?.title}
              className="w-full h-full rounded-lg"
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            />
          </div>
          <div className="p-6 bg-background">
            <h3 className="text-2xl font-bold text-foreground mb-2">
              {videoCategories[selectedVideo]?.title}
            </h3>
            <p className="text-muted-foreground mb-4">
              {videoCategories[selectedVideo]?.description}
            </p>
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>{videoCategories[selectedVideo]?.views} views</span>
              <span>Duration: {videoCategories[selectedVideo]?.duration}</span>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default WildlifeMotion;