import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Thumbs, FreeMode } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { Heart, Minus, Plus, ChevronDown, ChevronUp, Truck, RefreshCw, Shield, Check, Share2, Ruler } from 'lucide-react';
import { products } from '@/data/products';
import { ProductCard } from '@/components/product/ProductCard';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { WhatsAppWidget } from '@/components/common/WhatsAppWidget';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { cn } from '@/lib/utils';

import 'swiper/css';
import 'swiper/css/thumbs';
import 'swiper/css/free-mode';

const accordionItems = [
  { key: 'description', label: 'Descripción' },
  { key: 'materials', label: 'Materiales y cuidados' },
  { key: 'shipping', label: 'Envío y devoluciones' },
];

const ProductPage = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0].name || '');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>('description');
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isAddedToCart, setIsAddedToCart] = useState(false);

  const addToCart = useCartStore((state) => state.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Producto no encontrado</p>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      // Highlight size selection
      return;
    }

    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.images[0],
      size: selectedSize,
      color: selectedColor,
      quantity,
    });

    setIsAddedToCart(true);
    setTimeout(() => setIsAddedToCart(false), 2000);
  };

  const handleWishlist = () => {
    toggleItem({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.images[0],
    });
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pb-20 lg:pb-0">
        {/* Breadcrumbs */}
        <div className="container mx-auto px-4 py-4">
          <nav className="text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground">Inicio</Link>
            <span className="mx-2">/</span>
            <Link to={`/categoria/${product.category}`} className="hover:text-foreground capitalize">
              {product.category}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>
        </div>

        {/* Product Section */}
        <div className="container mx-auto px-4 pb-16">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Gallery */}
            <div className="space-y-4">
              {/* Main Image */}
              <Swiper
                spaceBetween={10}
                thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                modules={[Thumbs]}
                className="aspect-[3/4] rounded-lg overflow-hidden bg-muted"
              >
                {product.images.map((image, index) => (
                  <SwiperSlide key={index}>
                    <motion.img
                      src={image}
                      alt={`${product.name} - ${index + 1}`}
                      className="w-full h-full object-cover"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Thumbnails */}
              <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={10}
                slidesPerView={4}
                freeMode={true}
                watchSlidesProgress={true}
                modules={[FreeMode, Thumbs]}
                className="thumbs-swiper"
              >
                {product.images.map((image, index) => (
                  <SwiperSlide key={index} className="cursor-pointer">
                    <div className="aspect-square rounded-lg overflow-hidden bg-muted">
                      <img
                        src={image}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* Product Info */}
            <div className="lg:py-8">
              {/* Badge */}
              {product.badge && (
                <span
                  className={cn(
                    'inline-block px-3 py-1 text-xs font-bold uppercase rounded-sm mb-4',
                    product.badge === 'NEW' && 'bg-foreground text-background',
                    product.badge === 'SALE' && 'bg-primary text-primary-foreground',
                    product.badge === 'LIMITED' && 'bg-accent text-accent-foreground'
                  )}
                >
                  {product.badge}
                </span>
              )}

              {/* Title & Price */}
              <h1 className="font-display text-3xl lg:text-4xl mb-2">{product.name}</h1>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-2xl font-semibold">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <span className="text-lg text-muted-foreground line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {product.originalPrice && (
                  <span className="text-sm text-primary font-medium">
                    -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </span>
                )}
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={i < Math.floor(product.rating) ? 'text-primary' : 'text-muted'}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} ({product.reviews} reseñas)
                </span>
              </div>

              {/* Colors */}
              <div className="mb-6">
                <h3 className="font-medium mb-3">
                  Color: <span className="font-normal">{selectedColor}</span>
                </h3>
                <div className="flex gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={cn(
                        'w-10 h-10 rounded-full border-2 transition-all',
                        selectedColor === color.name
                          ? 'border-primary scale-110'
                          : 'border-transparent hover:scale-105'
                      )}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium">Talla</h3>
                  <button
                    onClick={() => setIsSizeGuideOpen(true)}
                    className="text-sm text-primary flex items-center gap-1 hover:underline"
                  >
                    <Ruler className="w-4 h-4" />
                    Guía de tallas
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <motion.button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      whileTap={{ scale: 0.95 }}
                      className={cn(
                        'min-w-[48px] px-4 py-2 border rounded-sm font-medium text-sm transition-all',
                        selectedSize === size
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'border-border hover:border-foreground'
                      )}
                    >
                      {size}
                    </motion.button>
                  ))}
                </div>
                {!selectedSize && (
                  <p className="text-sm text-destructive mt-2">Selecciona una talla</p>
                )}
              </div>

              {/* Quantity */}
              <div className="mb-8">
                <h3 className="font-medium mb-3">Cantidad</h3>
                <div className="flex items-center border border-border rounded-sm w-fit">
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-muted transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </motion.button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-muted transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>

              {/* Add to Cart & Wishlist */}
              <div className="flex gap-4 mb-8">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToCart}
                  disabled={!selectedSize}
                  className={cn(
                    'flex-1 py-4 font-semibold rounded-sm transition-all flex items-center justify-center gap-2',
                    isAddedToCart
                      ? 'bg-green-500 text-white'
                      : 'bg-primary text-primary-foreground hover:shadow-glow disabled:opacity-50 disabled:cursor-not-allowed'
                  )}
                >
                  {isAddedToCart ? (
                    <>
                      <Check className="w-5 h-5" />
                      AÑADIDO AL CARRITO
                    </>
                  ) : (
                    'AÑADIR AL CARRITO'
                  )}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleWishlist}
                  className={cn(
                    'p-4 border rounded-sm transition-colors',
                    isWishlisted
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'border-border hover:border-foreground'
                  )}
                >
                  <Heart className={cn('w-5 h-5', isWishlisted && 'fill-current')} />
                </motion.button>
                <button className="p-4 border border-border rounded-sm hover:border-foreground transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 mb-8 p-4 bg-muted rounded-lg">
                <div className="text-center">
                  <Truck className="w-5 h-5 mx-auto mb-2 text-primary" />
                  <p className="text-xs">Envío gratis +$1,500</p>
                </div>
                <div className="text-center">
                  <RefreshCw className="w-5 h-5 mx-auto mb-2 text-primary" />
                  <p className="text-xs">30 días devolución</p>
                </div>
                <div className="text-center">
                  <Shield className="w-5 h-5 mx-auto mb-2 text-primary" />
                  <p className="text-xs">Pago seguro</p>
                </div>
              </div>

              {/* Accordions */}
              <div className="space-y-0 border-t border-border">
                {accordionItems.map((item) => (
                  <div key={item.key} className="border-b border-border">
                    <button
                      onClick={() =>
                        setOpenAccordion(openAccordion === item.key ? null : item.key)
                      }
                      className="flex items-center justify-between w-full py-4 font-medium"
                    >
                      {item.label}
                      {openAccordion === item.key ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </button>
                    <AnimatePresence>
                      {openAccordion === item.key && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pb-4 text-sm text-muted-foreground">
                            {item.key === 'description' && (
                              <>
                                <p className="mb-4">{product.description}</p>
                                <ul className="list-disc list-inside space-y-1">
                                  {product.features.map((feature) => (
                                    <li key={feature}>{feature}</li>
                                  ))}
                                </ul>
                              </>
                            )}
                            {item.key === 'materials' && (
                              <>
                                <p className="mb-2">
                                  <strong>Materiales:</strong> {product.materials}
                                </p>
                                <p>
                                  <strong>Cuidados:</strong> {product.care}
                                </p>
                              </>
                            )}
                            {item.key === 'shipping' && (
                              <>
                                <p className="mb-2">
                                  • Envío gratis en pedidos superiores a $1,500 MXN
                                </p>
                                <p className="mb-2">
                                  • Entrega en 3-5 días hábiles
                                </p>
                                <p>
                                  • Devoluciones gratuitas en 30 días
                                </p>
                              </>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="bg-muted/50 py-16">
            <div className="container mx-auto px-4">
              <h2 className="font-display text-3xl mb-8">TAMBIÉN TE PUEDE INTERESAR</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                {relatedProducts.map((product, index) => (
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
            </div>
          </section>
        )}

        {/* Size Guide Modal */}
        <AnimatePresence>
          {isSizeGuideOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsSizeGuideOpen(false)}
                className="fixed inset-0 bg-foreground/50 z-50"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-background rounded-lg p-6 z-50 max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-display text-2xl">GUÍA DE TALLAS</h3>
                  <button
                    onClick={() => setIsSizeGuideOpen(false)}
                    className="p-2 hover:bg-muted rounded-full"
                  >
                    ✕
                  </button>
                </div>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="py-2 text-left">Talla</th>
                      <th className="py-2 text-center">Pecho (cm)</th>
                      <th className="py-2 text-center">Cintura (cm)</th>
                      <th className="py-2 text-center">Cadera (cm)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { size: 'XS', chest: '84-88', waist: '68-72', hip: '88-92' },
                      { size: 'S', chest: '88-92', waist: '72-76', hip: '92-96' },
                      { size: 'M', chest: '92-96', waist: '76-80', hip: '96-100' },
                      { size: 'L', chest: '96-100', waist: '80-84', hip: '100-104' },
                      { size: 'XL', chest: '100-104', waist: '84-88', hip: '104-108' },
                      { size: 'XXL', chest: '104-108', waist: '88-92', hip: '108-112' },
                    ].map((row) => (
                      <tr key={row.size} className="border-b border-border">
                        <td className="py-2 font-medium">{row.size}</td>
                        <td className="py-2 text-center text-muted-foreground">{row.chest}</td>
                        <td className="py-2 text-center text-muted-foreground">{row.waist}</td>
                        <td className="py-2 text-center text-muted-foreground">{row.hip}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </main>
      <Footer />
      <MobileNav />
      <CartDrawer />
      <WhatsAppWidget />
    </div>
  );
};

export default ProductPage;
