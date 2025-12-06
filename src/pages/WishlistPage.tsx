import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { WhatsAppWidget } from '@/components/common/WhatsAppWidget';
import { useWishlistStore } from '@/store/wishlistStore';
import { useCartStore } from '@/store/cartStore';
import { products } from '@/data/products';

const WishlistPage = () => {
  const { items, removeItem, clearWishlist } = useWishlistStore();
  const addToCart = useCartStore((state) => state.addItem);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = (item: typeof items[0]) => {
    const product = products.find((p) => p.id === item.id);
    if (product) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.images[0],
        size: product.sizes[Math.floor(product.sizes.length / 2)],
        color: product.colors[0].name,
        quantity: 1,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pb-20 lg:pb-0">
        <div className="container mx-auto px-4 py-8 lg:py-16">
          <div className="flex items-center justify-between mb-8">
            <h1 className="font-display text-4xl lg:text-5xl">TU WISHLIST</h1>
            {items.length > 0 && (
              <button
                onClick={clearWishlist}
                className="text-sm text-muted-foreground hover:text-destructive transition-colors"
              >
                Limpiar todo
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag className="w-20 h-20 mx-auto text-muted-foreground mb-6" />
              <h2 className="text-2xl font-display mb-4">Tu wishlist está vacía</h2>
              <p className="text-muted-foreground mb-8">
                Guarda tus productos favoritos para comprarlos más tarde.
              </p>
              <Link to="/colecciones" className="btn-primary inline-flex items-center gap-2">
                EXPLORAR TIENDA
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
              {items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted mb-4">
                    <Link to={`/producto/${item.id}`}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="absolute top-3 right-3 p-2 bg-background rounded-full shadow-md hover:bg-destructive hover:text-destructive-foreground transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="space-y-2">
                    <Link
                      to={`/producto/${item.id}`}
                      className="block font-medium text-sm hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{formatPrice(item.price)}</span>
                      {item.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          {formatPrice(item.originalPrice)}
                        </span>
                      )}
                    </div>
                    <motion.button
                      onClick={() => handleAddToCart(item)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-2 bg-primary text-primary-foreground font-medium text-sm rounded-sm hover:shadow-md transition-shadow"
                    >
                      AÑADIR AL CARRITO
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
      <MobileNav />
      <CartDrawer />
      <WhatsAppWidget />
    </div>
  );
};

export default WishlistPage;
