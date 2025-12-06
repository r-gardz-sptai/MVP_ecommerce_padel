import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Shield, Truck, RefreshCw } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { WhatsAppWidget } from '@/components/common/WhatsAppWidget';
import { useCartStore } from '@/store/cartStore';
import { products } from '@/data/products';
import { ProductCard } from '@/components/product/ProductCard';

const CartPage = () => {
  const { items, removeItem, updateQuantity, getTotalPrice } = useCartStore();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const subtotal = getTotalPrice();
  const shipping = subtotal >= 1500 ? 0 : 199;
  const total = subtotal + shipping;

  const upsellProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pb-20 lg:pb-0">
        <div className="container mx-auto px-4 py-8 lg:py-16">
          <h1 className="font-display text-4xl lg:text-5xl mb-8">TU CARRITO</h1>

          {items.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag className="w-20 h-20 mx-auto text-muted-foreground mb-6" />
              <h2 className="text-2xl font-display mb-4">Tu carrito está vacío</h2>
              <p className="text-muted-foreground mb-8">
                Descubre nuestra colección y encuentra tu próximo favorito.
              </p>
              <Link to="/colecciones" className="btn-primary inline-flex items-center gap-2">
                EXPLORAR TIENDA
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-6">
                {items.map((item, index) => (
                  <motion.div
                    key={`${item.id}-${item.size}-${item.color}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4 lg:gap-6 p-4 bg-muted/30 rounded-lg"
                  >
                    <Link
                      to={`/producto/${item.id}`}
                      className="w-24 h-32 lg:w-32 lg:h-40 bg-muted rounded-lg overflow-hidden shrink-0"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform"
                      />
                    </Link>
                    <div className="flex-1 min-w-0 flex flex-col">
                      <Link
                        to={`/producto/${item.id}`}
                        className="font-medium hover:text-primary transition-colors"
                      >
                        {item.name}
                      </Link>
                      <p className="text-sm text-muted-foreground mt-1">
                        {item.size} / {item.color}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="font-semibold">{formatPrice(item.price)}</span>
                        {item.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            {formatPrice(item.originalPrice)}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between mt-auto pt-4">
                        <div className="flex items-center border border-border rounded-sm">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.size, item.color, item.quantity - 1)
                            }
                            className="p-2 hover:bg-muted transition-colors"
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-10 text-center font-medium">{item.quantity}</span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.size, item.color, item.quantity + 1)
                            }
                            className="p-2 hover:bg-muted transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.id, item.size, item.color)}
                          className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:sticky lg:top-24 h-fit">
                <div className="bg-muted/30 rounded-lg p-6 space-y-6">
                  <h2 className="font-display text-2xl">RESUMEN DEL PEDIDO</h2>

                  {/* Promo Code */}
                  <div>
                    <label className="text-sm font-medium block mb-2">
                      Código de descuento
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Ingresa tu código"
                        className="flex-1 px-4 py-2 bg-background border border-border rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <button className="px-4 py-2 bg-foreground text-background font-medium rounded-sm text-sm hover:bg-foreground/90 transition-colors">
                        Aplicar
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Envío</span>
                      <span>{shipping === 0 ? 'GRATIS' : formatPrice(shipping)}</span>
                    </div>
                    {subtotal < 1500 && (
                      <p className="text-xs text-primary">
                        ¡Agrega {formatPrice(1500 - subtotal)} más para envío gratis!
                      </p>
                    )}
                    <div className="border-t border-border pt-3 flex justify-between text-lg font-semibold">
                      <span>Total</span>
                      <span>{formatPrice(total)}</span>
                    </div>
                  </div>

                  <Link
                    to="/checkout"
                    className="block w-full btn-primary text-center"
                  >
                    FINALIZAR COMPRA
                  </Link>

                  <Link
                    to="/colecciones"
                    className="block w-full text-center text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Continuar comprando
                  </Link>

                  {/* Trust Badges */}
                  <div className="pt-4 border-t border-border grid grid-cols-3 gap-2 text-center">
                    <div>
                      <Shield className="w-5 h-5 mx-auto mb-1 text-primary" />
                      <p className="text-[10px] text-muted-foreground">Pago seguro</p>
                    </div>
                    <div>
                      <Truck className="w-5 h-5 mx-auto mb-1 text-primary" />
                      <p className="text-[10px] text-muted-foreground">Envío rápido</p>
                    </div>
                    <div>
                      <RefreshCw className="w-5 h-5 mx-auto mb-1 text-primary" />
                      <p className="text-[10px] text-muted-foreground">30 días</p>
                    </div>
                  </div>

                  {/* Payment Methods */}
                  <div className="pt-4 border-t border-border">
                    <p className="text-xs text-muted-foreground text-center mb-2">
                      Aceptamos
                    </p>
                    <div className="flex justify-center gap-2">
                      <img
                        src="https://cdn-icons-png.flaticon.com/128/349/349221.png"
                        alt="Visa"
                        className="h-6"
                      />
                      <img
                        src="https://cdn-icons-png.flaticon.com/128/349/349228.png"
                        alt="Mastercard"
                        className="h-6"
                      />
                      <img
                        src="https://cdn-icons-png.flaticon.com/128/349/349230.png"
                        alt="Amex"
                        className="h-6"
                      />
                      <img
                        src="https://cdn-icons-png.flaticon.com/128/349/349241.png"
                        alt="PayPal"
                        className="h-6"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Upsell Section */}
          {items.length > 0 && (
            <section className="mt-16">
              <h2 className="font-display text-3xl mb-8">TAMBIÉN TE PUEDE INTERESAR</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                {upsellProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            </section>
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

export default CartPage;
