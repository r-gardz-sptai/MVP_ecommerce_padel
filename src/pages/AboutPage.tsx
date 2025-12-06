import { motion } from 'framer-motion';
import { Target, Eye, Heart, Award, Users, Zap } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { WhatsAppWidget } from '@/components/common/WhatsAppWidget';

const values = [
  {
    icon: Target,
    title: 'Excelencia',
    description: 'Nos comprometemos con la más alta calidad en cada prenda.',
  },
  {
    icon: Heart,
    title: 'Pasión',
    description: 'Amamos el pádel y lo reflejamos en todo lo que hacemos.',
  },
  {
    icon: Users,
    title: 'Comunidad',
    description: 'Creamos conexiones a través del deporte y el estilo.',
  },
  {
    icon: Zap,
    title: 'Innovación',
    description: 'Siempre buscando nuevas tecnologías y materiales.',
  },
];

const timeline = [
  { year: '2019', title: 'El Inicio', description: 'Fundación de Padel Ecommerce en Ciudad de México.' },
  { year: '2020', title: 'Primera Colección', description: 'Lanzamiento de nuestra primera línea de ropa técnica.' },
  { year: '2021', title: 'Expansión', description: 'Apertura de nuestra primera tienda física.' },
  { year: '2022', title: 'Reconocimiento', description: 'Premio a la mejor marca deportiva emergente.' },
  { year: '2023', title: 'Internacional', description: 'Expansión a Latinoamérica y España.' },
  { year: '2024', title: 'Pro Line', description: 'Lanzamiento de la línea profesional con atletas elite.' },
];

const team = [
  {
    name: 'Carlos Mendoza',
    role: 'CEO & Fundador',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
  },
  {
    name: 'María García',
    role: 'Directora Creativa',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
  },
  {
    name: 'Roberto Sánchez',
    role: 'Director de Producto',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
  },
  {
    name: 'Ana Martínez',
    role: 'Head of Marketing',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
  },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pb-20 lg:pb-0">
        {/* Hero */}
        <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=1920"
            alt="About hero"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/70" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative text-center text-background px-4"
          >
            <h1 className="font-display text-5xl lg:text-7xl mb-4">NUESTRA HISTORIA</h1>
            <p className="text-xl text-background/80 max-w-2xl mx-auto">
              Nacimos de la pasión por el pádel y el deseo de crear ropa deportiva premium.
            </p>
          </motion.div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3">
                  <Target className="w-8 h-8 text-primary" />
                  <h2 className="font-display text-4xl">MISIÓN</h2>
                </div>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Empoderar a cada atleta de pádel con ropa deportiva de la más alta calidad, 
                  combinando tecnología de vanguardia, diseño innovador y sostenibilidad para 
                  maximizar su rendimiento y expresar su estilo único en la cancha.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3">
                  <Eye className="w-8 h-8 text-primary" />
                  <h2 className="font-display text-4xl">VISIÓN</h2>
                </div>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Ser la marca de referencia mundial en ropa deportiva para pádel, 
                  reconocida por nuestra excelencia en calidad, innovación constante 
                  y compromiso con la comunidad del pádel en todo el mundo.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 lg:py-32 bg-muted/50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="font-display text-4xl lg:text-6xl mb-4">NUESTROS VALORES</h2>
              <p className="text-muted-foreground text-lg">Lo que nos define y guía cada día</p>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 bg-background rounded-xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                    <value.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="font-display text-4xl lg:text-6xl mb-4">NUESTRA HISTORIA</h2>
              <p className="text-muted-foreground text-lg">El camino hasta hoy</p>
            </motion.div>
            <div className="max-w-4xl mx-auto">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`flex gap-8 mb-12 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                >
                  <div className="w-24 shrink-0 text-right">
                    <span className="font-display text-3xl text-primary">{item.year}</span>
                  </div>
                  <div className="relative flex-1 pb-8 border-l-2 border-border pl-8 lg:border-l-0 lg:pl-0">
                    <div className="absolute left-[-9px] top-2 w-4 h-4 bg-primary rounded-full lg:hidden" />
                    <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 lg:py-32 bg-foreground text-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="font-display text-4xl lg:text-6xl mb-4">NUESTRO EQUIPO</h2>
              <p className="text-background/60 text-lg">Las personas detrás de la marca</p>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center group"
                >
                  <div className="relative mb-4 overflow-hidden rounded-xl aspect-square">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="font-semibold text-lg">{member.name}</h3>
                  <p className="text-background/60">{member.role}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {[
                { value: '50K+', label: 'Clientes Felices' },
                { value: '200+', label: 'Productos' },
                { value: '15+', label: 'Países' },
                { value: '4.9', label: 'Rating Promedio' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="font-display text-5xl lg:text-6xl text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileNav />
      <CartDrawer />
      <WhatsAppWidget />
    </div>
  );
};

export default AboutPage;
