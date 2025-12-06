import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { Product } from '@/data/products';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  
  const addToCart = useCartStore((state) => state.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const isWishlisted = isInWishlist(product.id);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsAddingToCart(true);
    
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

    setTimeout(() => setIsAddingToCart(false), 1500);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleItem({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.images[0],
    });
  };

  return (
    <motion.div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setCurrentImage(0);
      }}
    >
      <Link to={`/producto/${product.id}`}>
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
          {/* Badge */}
          {product.badge && (
            <div
              className={cn(
                'absolute top-3 left-3 z-10 px-3 py-1 text-xs font-bold uppercase rounded-sm',
                product.badge === 'NEW' && 'bg-foreground text-background',
                product.badge === 'SALE' && 'bg-primary text-primary-foreground',
                product.badge === 'LIMITED' && 'bg-accent text-accent-foreground'
              )}
            >
              {product.badge}
            </div>
          )}

          {/* Wishlist Button */}
          <motion.button
            onClick={handleWishlist}
            whileTap={{ scale: 0.9 }}
            className={cn(
              'absolute top-3 right-3 z-10 p-2 rounded-full transition-all',
              isWishlisted
                ? 'bg-primary text-primary-foreground'
                : 'bg-background/80 text-foreground hover:bg-primary hover:text-primary-foreground'
            )}
          >
            <Heart className={cn('w-4 h-4', isWishlisted && 'fill-current')} />
          </motion.button>

          {/* Images */}
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImage}
              src={product.images[currentImage]}
              alt={product.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>

          {/* Image dots for multiple images */}
          {product.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
              {product.images.slice(0, 3).map((_, idx) => (
                <button
                  key={idx}
                  onMouseEnter={() => setCurrentImage(idx)}
                  className={cn(
                    'w-2 h-2 rounded-full transition-all',
                    currentImage === idx ? 'bg-primary w-4' : 'bg-background/60'
                  )}
                />
              ))}
            </div>
          )}

          {/* Hover Actions */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-foreground/80 to-transparent"
              >
                <div className="flex gap-2">
                  <motion.button
                    onClick={handleQuickAdd}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={isAddingToCart}
                    className={cn(
                      'flex-1 flex items-center justify-center gap-2 py-3 rounded-sm font-medium text-sm transition-all',
                      isAddingToCart
                        ? 'bg-green-500 text-white'
                        : 'bg-background text-foreground hover:bg-primary hover:text-primary-foreground'
                    )}
                  >
                    {isAddingToCart ? (
                      <>
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                        >
                          ✓
                        </motion.span>
                        Añadido
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        Añadir
                      </>
                    )}
                  </motion.button>
                  <Link
                    to={`/producto/${product.id}`}
                    className="p-3 bg-background text-foreground rounded-sm hover:bg-muted transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Product Info */}
        <div className="mt-4 space-y-2">
          {/* Color Options */}
          <div className="flex gap-1">
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={color.name}
                className="w-4 h-4 rounded-full border border-border"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-xs text-muted-foreground">+{product.colors.length - 4}</span>
            )}
          </div>

          {/* Name */}
          <h3 className="font-medium text-sm leading-tight group-hover:text-primary transition-colors">
            {product.name}
          </h3>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="font-semibold">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
