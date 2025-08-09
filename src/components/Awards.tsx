import { motion } from 'framer-motion';
import { Award, Trophy, Camera, Globe } from 'lucide-react';

const Awards = () => {
  const awards = [
    {
      icon: <Trophy className="w-8 h-8" />,
      title: "Wildlife Photographer of the Year",
      organization: "Natural History Museum London",
      year: "2023",
      category: "Grand Prize Winner"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Conservation Photography Award",
      organization: "International League of Conservation Photographers",
      year: "2022",
      category: "Outstanding Achievement"
    },
    {
      icon: <Camera className="w-8 h-8" />,
      title: "National Geographic Explorer",
      organization: "National Geographic Society",
      year: "2021",
      category: "Photography Grant Recipient"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Environmental Photographer",
      organization: "World Wildlife Fund",
      year: "2020",
      category: "Ambassador Program"
    }
  ];

  const recognitions = [
    { outlet: "BBC Wildlife Magazine", feature: "Photographer of the Month" },
    { outlet: "National Geographic", feature: "Featured Story: Arctic Expedition" },
    { outlet: "Smithsonian Magazine", feature: "Conservation Through Lens" },
    { outlet: "Discovery Channel", feature: "Wild Chronicles Documentary" }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-secondary/20 overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gradient mb-6">
            Awards & Recognition
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Honored to receive recognition for conservation photography and wildlife documentation 
            from leading organizations worldwide.
          </p>
        </motion.div>

        {/* Awards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {awards.map((award, index) => (
            <motion.div
              key={index}
              className="bg-card border border-border rounded-xl p-6 text-center group hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-primary mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">
                {award.icon}
              </div>
              <h3 className="font-semibold text-lg mb-2 text-foreground">
                {award.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-2">
                {award.organization}
              </p>
              <div className="text-primary font-medium text-sm">
                {award.year} • {award.category}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Press Recognition */}
        <motion.div
          className="bg-secondary/30 rounded-2xl p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="font-playfair text-2xl font-bold text-center mb-8 text-gradient">
            Featured In
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {recognitions.map((item, index) => (
              <motion.div
                key={index}
                className="flex items-center space-x-4 p-4 bg-background rounded-lg border border-border"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <div>
                  <p className="font-semibold text-foreground">{item.outlet}</p>
                  <p className="text-sm text-muted-foreground">{item.feature}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Awards;