import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Quote, Camera, Award, Globe } from 'lucide-react';
import aboutPortrait from '../assets/about-portrait.jpg';

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const achievements = [
    { icon: Award, number: '25+', label: 'Conservation Awards' },
    { icon: Camera, number: '150+', label: 'Species Documented' },
    { icon: Globe, number: '30+', label: 'Countries Explored' },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          className="grid lg:grid-cols-2 gap-16 items-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Image Side */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative overflow-hidden rounded-2xl shadow-elegant">
              <motion.img
                src={aboutPortrait}
                alt="Marcus Wildhart"
                className="w-full h-[600px] object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            {/* Floating Quote */}
            <motion.div
              className="absolute -bottom-6 -right-6 glass-effect rounded-2xl p-6 max-w-xs"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Quote className="w-8 h-8 text-primary mb-3" />
              <p className="text-sm italic text-foreground/80">
                "Every species has a story. My mission is to tell it before it's too late."
              </p>
              <div className="mt-3 text-right">
                <span className="text-primary font-playfair font-medium">
                  - Marcus Wildhart
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div>
              <motion.h2
                className="font-playfair text-4xl md:text-5xl font-bold mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                Conservation Through
                <span className="text-gradient block">Photography</span>
              </motion.h2>

              <motion.p
                className="text-lg text-muted-foreground leading-relaxed mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                With over 15 years documenting wildlife across six continents, I specialize in capturing 
                the raw beauty and urgent stories of our planet's most endangered species.
              </motion.p>

              <motion.p
                className="text-lg text-muted-foreground leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                From the Amazon rainforest to the Arctic tundra, my work has been featured in 
                National Geographic, BBC Wildlife, and leading conservation publications worldwide.
              </motion.p>
            </div>

            {/* Achievements Grid */}
            <motion.div
              className="grid grid-cols-3 gap-6"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.label}
                  className="text-center group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.9 + index * 0.1 }}
                >
                  <div className="flex justify-center mb-3">
                    <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <achievement.icon className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="font-playfair text-2xl font-bold text-foreground mb-1">
                    {achievement.number}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {achievement.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Signature */}
            <motion.div
              className="pt-8 border-t border-border"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.1 }}
            >
              <div className="font-playfair text-2xl text-primary mb-2">
                Marcus Wildhart
              </div>
              <div className="text-muted-foreground">
                Wildlife Photographer & Conservation Advocate
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;