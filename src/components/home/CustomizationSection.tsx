import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Palette, Ruler, Sparkles } from 'lucide-react';

export const CustomizationSection = () => {
  return (
    <section className="py-20 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              PRÓXIMAMENTE
            </span>
            <h2 className="font-display text-4xl lg:text-6xl mb-6">
              PERSONALIZA TU <span className="text-primary">ESTILO</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Crea prendas únicas que reflejen tu personalidad. Elige colores, 
              añade tu nombre, selecciona tu número y diseña el equipamiento 
              perfecto para ti y tu equipo.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { icon: Palette, title: 'Colores Personalizados', desc: 'Más de 50 combinaciones disponibles' },
                { icon: Ruler, title: 'Ajuste Perfecto', desc: 'Medidas personalizadas para ti' },
                { icon: Sparkles, title: 'Tu Nombre', desc: 'Bordado premium incluido' },
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link to="/personalizar">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary"
              >
                COMENZAR A DISEÑAR
              </motion.button>
            </Link>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800"
                alt="Customization"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
            </div>
            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="absolute -top-4 -right-4 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-display text-xl shadow-glow"
            >
              TU ESTILO
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -bottom-4 -left-4 bg-background border border-border px-6 py-3 rounded-lg shadow-lg"
            >
              <span className="font-display text-2xl text-primary">50+</span>
              <span className="text-sm text-muted-foreground ml-2">Colores</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
