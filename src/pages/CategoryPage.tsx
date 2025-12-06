import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, X, ChevronDown, Grid3X3, LayoutGrid, SlidersHorizontal } from 'lucide-react';
import { products, categories } from '@/data/products';
import { ProductCard } from '@/components/product/ProductCard';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { WhatsAppWidget } from '@/components/common/WhatsAppWidget';

const sortOptions = [
  { value: 'featured', label: 'Destacados' },
  { value: 'newest', label: 'Más nuevos' },
  { value: 'price-asc', label: 'Precio: Menor a Mayor' },
  { value: 'price-desc', label: 'Precio: Mayor a Menor' },
  { value: 'rating', label: 'Mejor valorados' },
];

const sizeOptions = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const colorOptions = [
  { name: 'Negro', hex: '#0A0A0A' },
  { name: 'Blanco', hex: '#FFFFFF' },
  { name: 'Naranja', hex: '#FF8B3D' },
  { name: 'Azul', hex: '#4DA8FF' },
  { name: 'Rosa', hex: '#FF69B4' },
];
const priceRanges = [
  { label: 'Menos de $1,000', min: 0, max: 999 },
  { label: '$1,000 - $1,500', min: 1000, max: 1500 },
  { label: '$1,500 - $2,000', min: 1500, max: 2000 },
  { label: 'Más de $2,000', min: 2000, max: Infinity },
];

const CategoryPage = () => {
  const { slug } = useParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [gridCols, setGridCols] = useState<2 | 3 | 4>(3);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<number | null>(null);

  const category = categories.find((c) => c.id === slug);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by category
    if (slug && slug !== 'nuevos' && slug !== 'sale') {
      result = result.filter((p) => p.category === slug);
    }
    if (slug === 'nuevos') {
      result = result.filter((p) => p.badge === 'NEW');
    }
    if (slug === 'sale') {
      result = result.filter((p) => p.badge === 'SALE');
    }

    // Filter by size
    if (selectedSizes.length > 0) {
      result = result.filter((p) =>
        p.sizes.some((s) => selectedSizes.includes(s))
      );
    }

    // Filter by color
    if (selectedColors.length > 0) {
      result = result.filter((p) =>
        p.colors.some((c) => selectedColors.includes(c.name))
      );
    }

    // Filter by price
    if (selectedPriceRange !== null) {
      const range = priceRanges[selectedPriceRange];
      result = result.filter((p) => p.price >= range.min && p.price <= range.max);
    }

    // Sort
    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => (a.badge === 'NEW' ? -1 : 1));
        break;
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [slug, selectedSizes, selectedColors, selectedPriceRange, sortBy]);

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (color: string) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const clearFilters = () => {
    setSelectedSizes([]);
    setSelectedColors([]);
    setSelectedPriceRange(null);
  };

  const hasActiveFilters =
    selectedSizes.length > 0 || selectedColors.length > 0 || selectedPriceRange !== null;

  const getCategoryTitle = () => {
    if (slug === 'nuevos') return 'Nuevos Lanzamientos';
    if (slug === 'sale') return 'Ofertas Especiales';
    return category?.name || 'Todos los Productos';
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pb-20 lg:pb-0">
        {/* Hero Banner */}
        <section className="relative h-64 lg:h-80 overflow-hidden">
          <img
            src={category?.image || 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1920'}
            alt={getCategoryTitle()}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-overlay" />
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-background"
            >
              <h1 className="font-display text-5xl lg:text-7xl mb-4">{getCategoryTitle()}</h1>
              <p className="text-background/70">{filteredProducts.length} productos</p>
            </motion.div>
          </div>
        </section>

        {/* Toolbar */}
        <div className="sticky top-16 lg:top-20 z-30 bg-background border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-14">
              {/* Filter Toggle (Mobile) */}
              <button
                onClick={() => setIsFilterOpen(true)}
                className="lg:hidden flex items-center gap-2 text-sm font-medium"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filtros
                {hasActiveFilters && (
                  <span className="w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                    {selectedSizes.length + selectedColors.length + (selectedPriceRange !== null ? 1 : 0)}
                  </span>
                )}
              </button>

              {/* Sort */}
              <div className="relative group">
                <button className="flex items-center gap-2 text-sm font-medium">
                  Ordenar: {sortOptions.find((o) => o.value === sortBy)?.label}
                  <ChevronDown className="w-4 h-4" />
                </button>
                <div className="absolute top-full left-0 mt-2 w-48 bg-background border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  {sortOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setSortBy(option.value)}
                      className={`block w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors ${
                        sortBy === option.value ? 'text-primary font-medium' : ''
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid Toggle */}
              <div className="hidden lg:flex items-center gap-1">
                <button
                  onClick={() => setGridCols(2)}
                  className={`p-2 rounded ${gridCols === 2 ? 'bg-muted' : ''}`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setGridCols(3)}
                  className={`p-2 rounded ${gridCols === 3 ? 'bg-muted' : ''}`}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setGridCols(4)}
                  className={`p-2 rounded ${gridCols === 4 ? 'bg-muted' : ''}`}
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="2" y="2" width="4" height="4" rx="1" />
                    <rect x="8" y="2" width="4" height="4" rx="1" />
                    <rect x="14" y="2" width="4" height="4" rx="1" />
                    <rect x="20" y="2" width="2" height="4" rx="1" />
                    <rect x="2" y="8" width="4" height="4" rx="1" />
                    <rect x="8" y="8" width="4" height="4" rx="1" />
                    <rect x="14" y="8" width="4" height="4" rx="1" />
                    <rect x="20" y="8" width="2" height="4" rx="1" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="flex gap-8">
            {/* Sidebar Filters (Desktop) */}
            <aside className="hidden lg:block w-64 shrink-0">
              <div className="sticky top-36 space-y-8">
                {/* Categories */}
                <div>
                  <h3 className="font-semibold mb-4">Categorías</h3>
                  <ul className="space-y-2">
                    {categories.map((cat) => (
                      <li key={cat.id}>
                        <Link
                          to={`/categoria/${cat.id}`}
                          className={`block py-1 text-sm hover:text-primary transition-colors ${
                            slug === cat.id ? 'text-primary font-medium' : 'text-muted-foreground'
                          }`}
                        >
                          {cat.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Sizes */}
                <div>
                  <h3 className="font-semibold mb-4">Tallas</h3>
                  <div className="flex flex-wrap gap-2">
                    {sizeOptions.map((size) => (
                      <button
                        key={size}
                        onClick={() => toggleSize(size)}
                        className={`px-3 py-1.5 border rounded text-sm font-medium transition-colors ${
                          selectedSizes.includes(size)
                            ? 'bg-primary text-primary-foreground border-primary'
                            : 'border-border hover:border-foreground'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Colors */}
                <div>
                  <h3 className="font-semibold mb-4">Colores</h3>
                  <div className="flex flex-wrap gap-2">
                    {colorOptions.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => toggleColor(color.name)}
                        className={`w-8 h-8 rounded-full border-2 transition-all ${
                          selectedColors.includes(color.name)
                            ? 'border-primary scale-110'
                            : 'border-transparent hover:scale-105'
                        }`}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div>
                  <h3 className="font-semibold mb-4">Precio</h3>
                  <div className="space-y-2">
                    {priceRanges.map((range, index) => (
                      <button
                        key={range.label}
                        onClick={() =>
                          setSelectedPriceRange(selectedPriceRange === index ? null : index)
                        }
                        className={`block w-full text-left py-1 text-sm transition-colors ${
                          selectedPriceRange === index
                            ? 'text-primary font-medium'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-primary hover:underline"
                  >
                    Limpiar filtros
                  </button>
                )}
              </div>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              {filteredProducts.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-muted-foreground mb-4">No se encontraron productos</p>
                  <button onClick={clearFilters} className="btn-primary">
                    Limpiar filtros
                  </button>
                </div>
              ) : (
                <div
                  className={`grid gap-4 lg:gap-6 ${
                    gridCols === 2
                      ? 'grid-cols-2'
                      : gridCols === 3
                      ? 'grid-cols-2 lg:grid-cols-3'
                      : 'grid-cols-2 lg:grid-cols-4'
                  }`}
                >
                  {filteredProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Filter Drawer */}
        <AnimatePresence>
          {isFilterOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsFilterOpen(false)}
                className="fixed inset-0 bg-foreground/50 z-50 lg:hidden"
              />
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="fixed top-0 left-0 h-full w-80 bg-background z-50 lg:hidden overflow-y-auto"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="font-display text-2xl">FILTROS</h2>
                    <button
                      onClick={() => setIsFilterOpen(false)}
                      className="p-2 hover:bg-muted rounded-full"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  {/* Same filter content as desktop */}
                  <div className="space-y-8">
                    {/* Sizes */}
                    <div>
                      <h3 className="font-semibold mb-4">Tallas</h3>
                      <div className="flex flex-wrap gap-2">
                        {sizeOptions.map((size) => (
                          <button
                            key={size}
                            onClick={() => toggleSize(size)}
                            className={`px-3 py-1.5 border rounded text-sm font-medium transition-colors ${
                              selectedSizes.includes(size)
                                ? 'bg-primary text-primary-foreground border-primary'
                                : 'border-border hover:border-foreground'
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Colors */}
                    <div>
                      <h3 className="font-semibold mb-4">Colores</h3>
                      <div className="flex flex-wrap gap-2">
                        {colorOptions.map((color) => (
                          <button
                            key={color.name}
                            onClick={() => toggleColor(color.name)}
                            className={`w-8 h-8 rounded-full border-2 transition-all ${
                              selectedColors.includes(color.name)
                                ? 'border-primary scale-110'
                                : 'border-transparent hover:scale-105'
                            }`}
                            style={{ backgroundColor: color.hex }}
                            title={color.name}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Price */}
                    <div>
                      <h3 className="font-semibold mb-4">Precio</h3>
                      <div className="space-y-2">
                        {priceRanges.map((range, index) => (
                          <button
                            key={range.label}
                            onClick={() =>
                              setSelectedPriceRange(selectedPriceRange === index ? null : index)
                            }
                            className={`block w-full text-left py-1 text-sm transition-colors ${
                              selectedPriceRange === index
                                ? 'text-primary font-medium'
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            {range.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 space-y-4">
                    {hasActiveFilters && (
                      <button
                        onClick={clearFilters}
                        className="w-full btn-outline text-center"
                      >
                        Limpiar filtros
                      </button>
                    )}
                    <button
                      onClick={() => setIsFilterOpen(false)}
                      className="w-full btn-primary text-center"
                    >
                      Ver {filteredProducts.length} productos
                    </button>
                  </div>
                </div>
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

export default CategoryPage;
