import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Camera, Users, Heart, Briefcase, Film, Star } from 'lucide-react';

const Services = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const services = [
    {
      icon: Camera,
      title: 'Portrait Photography',
      description: 'Luxury portrait sessions for executives, celebrities, and VIPs',
      features: ['Studio & Location', 'Professional Styling', 'Retouching Included'],
      price: 'From $2,500',
    },
    {
      icon: Heart,
      title: 'Wedding Photography',
      description: 'Capturing your most precious moments with cinematic elegance',
      features: ['Full Day Coverage', 'Engagement Session', 'Premium Album'],
      price: 'From $8,000',
    },
    {
      icon: Briefcase,
      title: 'Corporate Events',
      description: 'Professional event coverage for galas, conferences, and launches',
      features: ['Multi-photographer', 'Same-day Editing', 'Brand Compliance'],
      price: 'From $3,500',
    },
    {
      icon: Users,
      title: 'Fashion Shoots',
      description: 'High-end fashion photography for brands and publications',
      features: ['Creative Direction', 'Team Coordination', 'Rights Management'],
      price: 'From $5,000',
    },
    {
      icon: Film,
      title: 'Video Production',
      description: 'Cinematic video content and behind-the-scenes documentation',
      features: ['4K Recording', 'Professional Edit', 'Color Grading'],
      price: 'From $4,000',
    },
    {
      icon: Star,
      title: 'VIP Packages',
      description: 'Comprehensive photography services for exclusive clientele',
      features: ['24/7 Availability', 'Global Travel', 'Complete Discretion'],
      price: 'Custom Quote',
    },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6">
            Luxury
            <span className="text-gradient block">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Bespoke photography services tailored to your unique vision and requirements
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="group relative"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="relative h-full p-8 bg-card rounded-2xl border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-elegant group-hover:-translate-y-2">
                {/* Icon */}
                <motion.div
                  className="flex justify-center mb-6"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="p-4 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <service.icon className="w-8 h-8" />
                  </div>
                </motion.div>

                {/* Content */}
                <div className="text-center mb-6">
                  <h3 className="font-playfair text-2xl font-semibold mb-4 text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <motion.li
                        key={feature}
                        className="text-sm text-muted-foreground flex items-center justify-center"
                        initial={{ opacity: 0, x: -10 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.4, delay: index * 0.1 + featureIndex * 0.1 }}
                      >
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Price */}
                <div className="text-center">
                  <div className="font-playfair text-xl font-semibold text-primary mb-4">
                    {service.price}
                  </div>
                  <motion.button
                    className="w-full py-3 px-6 border border-primary text-primary rounded-lg font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    data-cursor="hover"
                  >
                    Learn More
                  </motion.button>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-primary-glow/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="max-w-2xl mx-auto">
            <h3 className="font-playfair text-3xl font-semibold mb-4">
              Ready to Create Something Extraordinary?
            </h3>
            <p className="text-muted-foreground mb-8">
              Let's discuss your vision and create a bespoke photography experience that exceeds expectations.
            </p>
            <motion.button
              className="btn-luxury"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-cursor="hover"
            >
              <span className="relative z-10">Schedule Consultation</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;