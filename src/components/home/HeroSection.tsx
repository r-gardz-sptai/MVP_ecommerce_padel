import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

const stats = [
  { value: '50K+', label: 'Clientes Activos' },
  { value: '4.9', label: 'Rating Promedio' },
  { value: '200+', label: 'Productos Pro' },
];

export const HeroSection = () => {
  const [titleWords] = useState(['DOMINA', 'LA', 'CANCHA']);
  const [currentWord, setCurrentWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev < titleWords.length - 1 ? prev + 1 : prev));
    }, 400);
    return () => clearInterval(interval);
  }, [titleWords.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden bg-foreground text-background">
      {/* Background Video/Image with Gradient Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=1920&q=80"
          alt="Padel court"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-transparent to-foreground/80" />
      </div>

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
                              linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
            backgroundSize: '100px 100px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 py-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 border border-primary/30 rounded-full text-primary font-accent text-sm">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              NUEVA COLECCIÓN PRO 2024
            </span>
          </motion.div>

          {/* Title with letter reveal */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-none mb-8 tracking-tight"
          >
            {titleWords.map((word, index) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 50 }}
                animate={{
                  opacity: index <= currentWord ? 1 : 0.3,
                  y: index <= currentWord ? 0 : 20,
                }}
                transition={{ duration: 0.4, delay: index * 0.15 }}
                className={index === 0 ? 'text-primary' : ''}
              >
                {word}{' '}
              </motion.span>
            ))}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-background/70 max-w-2xl mx-auto mb-12 font-light"
          >
            Ropa deportiva de alto rendimiento diseñada para atletas que exigen 
            lo mejor. Tecnología premium, estilo incomparable.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link to="/categoria/hombre">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px hsla(24, 100%, 62%, 0.4)' }}
                whileTap={{ scale: 0.98 }}
                className="group flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-sm"
              >
                COMPRAR HOMBRE
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
            <Link to="/categoria/mujer">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="group flex items-center gap-3 px-8 py-4 border-2 border-background text-background font-semibold rounded-sm hover:bg-background hover:text-foreground transition-colors"
              >
                COMPRAR MUJER
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-8 md:gap-16"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5 + index * 0.2 }}
                className="text-center"
              >
                <div className="font-display text-4xl md:text-5xl text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-background/60 font-accent uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2 text-background/50"
          >
            <span className="text-xs font-accent uppercase tracking-widest">Scroll</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
