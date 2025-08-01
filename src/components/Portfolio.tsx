import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { X, ZoomIn } from 'lucide-react';
import portfolio1 from '../assets/portfolio-1.jpg';
import portfolio2 from '../assets/portfolio-2.jpg';
import portfolio3 from '../assets/portfolio-3.jpg';
import portfolio4 from '../assets/portfolio-4.jpg';

const Portfolio = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const portfolioItems = [
    {
      id: 1,
      image: portfolio1,
      title: 'Bengal Tiger',
      category: 'safari',
      description: 'Majestic predator in natural habitat, India',
      location: 'Bandhavgarh National Park',
    },
    {
      id: 2,
      image: portfolio2,
      title: 'Arctic Polar Bear',
      category: 'polar',
      description: 'Surviving climate change in the Arctic',
      location: 'Svalbard, Norway',
    },
    {
      id: 3,
      image: portfolio3,
      title: 'Elephant Migration',
      category: 'safari',
      description: 'Annual river crossing expedition',
      location: 'Masai Mara, Kenya',
    },
    {
      id: 4,
      image: portfolio4,
      title: 'Tropical Bird',
      category: 'jungle',
      description: 'Rare species in rainforest canopy',
      location: 'Amazon Rainforest',
    },
    {
      id: 5,
      image: portfolio1,
      title: 'Big Cat Hunt',
      category: 'safari',
      description: 'Capturing the essence of wild predators',
      location: 'Serengeti, Tanzania',
    },
    {
      id: 6,
      image: portfolio2,
      title: 'Ice Kingdom',
      category: 'polar',
      description: 'Life at the edge of the world',
      location: 'Antarctica',
    },
  ];

  const filters = [
    { id: 'all', label: 'All Expeditions' },
    { id: 'safari', label: 'African Safari' },
    { id: 'polar', label: 'Polar Regions' },
    { id: 'jungle', label: 'Rainforest' },
    { id: 'marine', label: 'Marine Life' },
  ];

  const filteredItems = activeFilter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6">
            Wildlife
            <span className="text-gradient block">Expeditions</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Journey through diverse ecosystems and witness the raw beauty of wildlife
            in their natural habitats across the globe.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {filters.map((filter) => (
            <motion.button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-primary text-primary-foreground shadow-luxury'
                  : 'bg-card border border-border hover:border-primary text-foreground'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-cursor="hover"
            >
              {filter.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
        >
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                className="group relative overflow-hidden rounded-2xl shadow-soft hover:shadow-elegant transition-all duration-500"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                layout
                whileHover={{ y: -10 }}
              >
                <div className="relative overflow-hidden aspect-[4/5]">
                  <motion.img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="font-playfair text-xl font-semibold mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/80 mb-2">
                      {item.description}
                    </p>
                    <p className="text-xs text-white/60 mb-4">
                      📍 {item.location}
                    </p>
                    
                    <motion.button
                      onClick={() => setSelectedImage(item.image)}
                      className="flex items-center space-x-2 text-primary hover:text-primary-glow transition-colors duration-300"
                      whileHover={{ scale: 1.05 }}
                      data-cursor="hover"
                    >
                      <ZoomIn className="w-4 h-4" />
                      <span className="text-sm font-medium">View Full Size</span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="relative max-w-4xl max-h-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Portfolio Image"
                className="w-full h-full object-contain rounded-lg"
              />
              <motion.button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className="w-6 h-6" />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;