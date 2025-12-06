import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { collections } from '@/data/products';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { WhatsAppWidget } from '@/components/common/WhatsAppWidget';

const CollectionsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pb-20 lg:pb-0">
        {/* Hero */}
        <section className="relative h-64 lg:h-80 flex items-center justify-center overflow-hidden bg-foreground">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-background px-4"
          >
            <h1 className="font-display text-5xl lg:text-7xl mb-4">COLECCIONES</h1>
            <p className="text-background/70 text-lg">
              Explora nuestras colecciones diseñadas para cada momento
            </p>
          </motion.div>
        </section>

        {/* Collections Grid */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {collections.map((collection, index) => (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={`/coleccion/${collection.id}`}
                  className="group block relative overflow-hidden rounded-xl aspect-[4/3]"
                >
                  <motion.img
                    src={collection.image}
                    alt={collection.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <span className="text-primary font-accent text-sm mb-2 uppercase tracking-wider">
                      {collection.productCount} productos
                    </span>
                    <h2 className="font-display text-3xl lg:text-4xl text-background mb-2">
                      {collection.name}
                    </h2>
                    <p className="text-background/70 mb-4">{collection.description}</p>
                    <span className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                      Explorar colección
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <section className="bg-primary py-20">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-4xl lg:text-6xl text-primary-foreground mb-4">
                ¿NO ENCUENTRAS LO QUE BUSCAS?
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
                Explora todos nuestros productos o contáctanos para ayudarte a encontrar la prenda perfecta.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/categoria/hombre"
                  className="px-8 py-4 bg-primary-foreground text-primary font-semibold rounded-sm hover:bg-primary-foreground/90 transition-colors"
                >
                  VER TODOS LOS PRODUCTOS
                </Link>
                <Link
                  to="/contacto"
                  className="px-8 py-4 border-2 border-primary-foreground text-primary-foreground font-semibold rounded-sm hover:bg-primary-foreground/10 transition-colors"
                >
                  CONTACTAR
                </Link>
              </div>
            </motion.div>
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

export default CollectionsPage;
