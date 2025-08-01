import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import { Star, Quote } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const Testimonials = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const testimonials = [
    {
      id: 1,
      name: 'Dr. Jane Goodall',
      role: 'Primatologist & Conservationist',
      image: '/api/placeholder/80/80',
      rating: 5,
      quote: 'Marcus captures the soul of wildlife in a way that inspires real conservation action. His images tell stories that desperately need to be heard.',
    },
    {
      id: 2,
      name: 'David Attenborough',
      role: 'BBC Natural History',
      image: '/api/placeholder/80/80',
      rating: 5,
      quote: 'Wildhart\'s expedition photography brings viewers face-to-face with nature\'s most incredible moments. His work is essential for wildlife conservation.',
    },
    {
      id: 3,
      name: 'Sarah Mitchell',
      role: 'National Geographic Editor',
      image: '/api/placeholder/80/80',
      rating: 5,
      quote: 'Marcus has that rare ability to be in exactly the right place at the perfect moment. His wildlife photography is both technically excellent and emotionally powerful.',
    },
    {
      id: 4,
      name: 'Dr. Mark Thompson',
      role: 'WWF Conservation Director',
      image: '/api/placeholder/80/80',
      rating: 5,
      quote: 'The impact of Marcus\'s work on our conservation efforts cannot be overstated. His images have helped us protect countless species and habitats worldwide.',
    },
  ];

  const awards = [
    { year: '2023', title: 'Wildlife Photographer of the Year - Overall Winner' },
    { year: '2022', title: 'BBC Wildlife Photography Awards - Mammals Category' },
    { year: '2021', title: 'Conservation Photography Awards - Impact Award' },
    { year: '2020', title: 'International Nature Photography - Gold Medal' },
  ];

  return (
    <section id="testimonials" className="py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6">
            Conservation
            <span className="text-gradient block">Impact</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Voices from the conservation community on the power of wildlife photography
          </p>
        </motion.div>

        {/* Testimonials Slider */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Swiper
            modules={[Autoplay, Pagination, EffectFade]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              bulletClass: 'swiper-pagination-bullet',
              bulletActiveClass: 'swiper-pagination-bullet-active',
            }}
            effect="fade"
            fadeEffect={{
              crossFade: true,
            }}
            className="testimonials-swiper"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="max-w-4xl mx-auto text-center px-8">
                  <motion.div
                    className="mb-8"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Quote className="w-16 h-16 text-primary/30 mx-auto mb-6" />
                    <blockquote className="font-playfair text-2xl md:text-3xl italic text-foreground leading-relaxed mb-8">
                      "{testimonial.quote}"
                    </blockquote>
                  </motion.div>

                  <div className="flex items-center justify-center space-x-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-luxury flex items-center justify-center text-white font-semibold text-lg">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-foreground text-lg">
                        {testimonial.name}
                      </div>
                      <div className="text-muted-foreground">
                        {testimonial.role}
                      </div>
                      <div className="flex space-x-1 mt-2">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* Awards Section */}
        <motion.div
          className="grid md:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div>
            <h3 className="font-playfair text-3xl font-bold mb-6">
              Awards &
              <span className="text-gradient block">Recognition</span>
            </h3>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              My work has been recognized by prestigious photography organizations and 
              featured in leading luxury publications worldwide.
            </p>
            <div className="space-y-4">
              {awards.map((award, index) => (
                <motion.div
                  key={award.year}
                  className="flex items-center space-x-4 p-4 bg-card rounded-lg border border-border hover:border-primary/50 transition-colors duration-300"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                >
                  <div className="text-primary font-bold text-lg min-w-[60px]">
                    {award.year}
                  </div>
                  <div className="text-foreground font-medium">
                    {award.title}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative">
            <motion.div
              className="relative overflow-hidden rounded-2xl"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.6 }}
            >
              <div className="aspect-square bg-gradient-luxury rounded-2xl flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="font-playfair text-4xl font-bold mb-4">15+</div>
                  <div className="text-xl">International Awards</div>
                  <div className="text-white/80 mt-2">Since 2018</div>
                </div>
              </div>
            </motion.div>
            
            {/* Floating Elements */}
            <motion.div
              className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-xl"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary-glow/20 rounded-full blur-xl"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>

      {/* Custom Swiper Styles - will be added to index.css */}
    </section>
  );
};

export default Testimonials;