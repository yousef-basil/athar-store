import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useLanguage } from '../context/LanguageContext';
import { SlidersHorizontal, Search, RotateCcw, ArrowUpDown, Inbox } from 'lucide-react';

export default function Products() {
  const { language, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // Read query params from URL
  const selectedCategory = searchParams.get('category') || 'all';
  const searchQuery = searchParams.get('search') || '';
  const maxPriceParam = searchParams.get('maxPrice') || '';
  const sortBy = searchParams.get('sort') || 'curated';

  // Local state for interactive sliders
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [localMaxPrice, setLocalMaxPrice] = useState(maxPriceParam || '400');

  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    if (maxPriceParam) {
      setLocalMaxPrice(maxPriceParam);
    } else {
      setLocalMaxPrice('400');
    }
  }, [maxPriceParam]);

  const handleCategoryChange = (catId) => {
    const params = new URLSearchParams(searchParams);
    if (catId === 'all') {
      params.delete('category');
    } else {
      params.set('category', catId);
    }
    setSearchParams(params);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (localSearch.trim()) {
      params.set('search', localSearch.trim());
    } else {
      params.delete('search');
    }
    setSearchParams(params);
  };

  const handlePriceChange = (e) => {
    const value = e.target.value;
    setLocalMaxPrice(value);
    const params = new URLSearchParams(searchParams);
    params.set('maxPrice', value);
    setSearchParams(params);
  };

  const handleSortChange = (e) => {
    const value = e.target.value;
    const params = new URLSearchParams(searchParams);
    params.set('sort', value);
    setSearchParams(params);
  };

  const handleResetFilters = () => {
    setSearchParams({});
    setLocalSearch('');
    setLocalMaxPrice('400');
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // 1. Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.nameAr && p.nameAr.toLowerCase().includes(q)) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // 2. Category
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // 3. Max Price
    if (maxPriceParam) {
      const max = parseFloat(maxPriceParam);
      result = result.filter((p) => p.price <= max);
    }

    // 4. Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'newest') {
      result.sort((a, b) => b.id - a.id);
    }

    return result;
  }, [selectedCategory, searchQuery, maxPriceParam, sortBy]);

  return (
    <div className="page-transition py-6 space-y-8">
      
      {/* Editorial Title Banner */}
      <div className="border-b border-brand-border pb-4">
        <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">
          {t('catalogArchive')}
        </span>
        <h1 className="font-serif text-3xl font-light text-brand-obsidian mt-2 sm:text-4xl">
          {language === 'ar' ? (
            <>
              التصاميم المبسطة <span className="editorial-title text-brand-clay">والخامات العضوية</span>
            </>
          ) : (
            <>
              Minimalist <span className="editorial-title text-brand-clay">Creations</span>
            </>
          )}
        </h1>
        <p className="max-w-md text-xs text-brand-muted mt-2 leading-relaxed">
          {t('catalogDesc')}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        
        {/* Left Side: Desktop Filters Panel */}
        <aside className={`hidden lg:block lg:col-span-3 space-y-6 pr-8 ${
          language === 'ar' ? 'border-l border-brand-border pl-8 pr-0' : 'border-r border-brand-border pr-8 pl-0'
        }`}>
          
          {/* Search box */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-brand-obsidian">{t('textSearch')}</h3>
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className={`w-full border border-brand-border bg-white py-2.5 pl-3 text-xs outline-none focus:border-brand-gold transition-colors duration-300 ${
                  language === 'ar' ? 'pr-3 pl-10 text-right' : 'pr-10 pl-3 text-left'
                }`}
              />
              <button 
                type="submit" 
                className={`absolute top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-obsidian ${
                  language === 'ar' ? 'left-3' : 'right-3'
                }`}
              >
                <Search className="h-4 w-4" />
              </button>
            </form>
          </div>

          {/* Categories select */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-brand-obsidian">{t('disciplines')}</h3>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => handleCategoryChange('all')}
                className={`text-xs py-1.5 px-3 transition-all duration-300 ${
                  language === 'ar' ? 'text-right' : 'text-left'
                } ${
                  selectedCategory === 'all'
                    ? `font-semibold text-brand-obsidian ${
                        language === 'ar' ? 'border-r-2 border-brand-gold bg-brand-sand/50' : 'border-l-2 border-brand-gold bg-brand-sand/50'
                      }`
                    : `text-brand-muted hover:text-brand-obsidian ${
                        language === 'ar' ? 'pr-3' : 'pl-3'
                      }`
                }`}
              >
                {t('allCollections')}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`text-xs py-1.5 px-3 transition-all duration-300 ${
                    language === 'ar' ? 'text-right' : 'text-left'
                  } ${
                    selectedCategory === cat.id
                      ? `font-semibold text-brand-obsidian ${
                          language === 'ar' ? 'border-r-2 border-brand-gold bg-brand-sand/50' : 'border-l-2 border-brand-gold bg-brand-sand/50'
                        }`
                      : `text-brand-muted hover:text-brand-obsidian ${
                          language === 'ar' ? 'pr-3' : 'pl-3'
                        }`
                  }`}
                >
                  {t(cat.id)}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[10px] font-bold uppercase tracking-wider text-brand-obsidian">{t('priceCeiling')}</h3>
              <span className="text-xs font-semibold text-brand-clay">${localMaxPrice}</span>
            </div>
            <input
              type="range"
              min="30"
              max="400"
              step="5"
              value={localMaxPrice}
              onChange={handlePriceChange}
              className="w-full accent-brand-gold bg-brand-sand h-1 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex items-center justify-between text-[9px] text-brand-muted uppercase tracking-wider">
              <span>$30</span>
              <span>$400</span>
            </div>
          </div>

          {/* Reset Filters button */}
          <button
            onClick={handleResetFilters}
            className="flex w-full items-center justify-center gap-2 border border-brand-border bg-white py-3 text-[10px] font-semibold uppercase tracking-wider text-brand-muted transition-all duration-300 hover:border-brand-gold hover:text-brand-obsidian cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t('resetFilters')}</span>
          </button>

        </aside>

        {/* Right Side: Product Catalog Grid */}
        <main className="lg:col-span-9 space-y-6">
          
          {/* Top Bar Sort & Mobile Filters Trigger */}
          <div className="flex flex-col gap-4 border-b border-brand-border pb-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs text-brand-muted">
              {t('displaying')}{' '}
              <span className="font-semibold text-brand-obsidian">{filteredProducts.length}</span>{' '}
              {t('creations')}
            </span>

            <div className="flex items-center justify-end gap-3">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setShowFiltersMobile(true)}
                className="flex items-center gap-1 border border-brand-border bg-white px-3 py-2 text-xs text-brand-obsidian lg:hidden cursor-pointer"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>{t('mobileFiltersBtn')}</span>
              </button>

              {/* Sort Selector */}
              <div className="relative flex items-center gap-2 border border-brand-border bg-white px-3 py-2">
                <ArrowUpDown className="h-3.5 w-3.5 text-brand-muted" />
                <span className="text-xs text-brand-muted hidden sm:inline">{t('sortByLabel')}:</span>
                <select
                  value={sortBy}
                  onChange={handleSortChange}
                  className="bg-transparent text-xs text-brand-obsidian outline-none cursor-pointer pr-1"
                >
                  <option value="curated">{t('curatedFavorites')}</option>
                  <option value="price-low">{t('priceLowHigh')}</option>
                  <option value="price-high">{t('priceHighLow')}</option>
                  <option value="rating">{t('highestRated')}</option>
                  <option value="newest">{t('newestArrivals')}</option>
                </select>
              </div>
            </div>
          </div>

          {/* Filter Pills */}
          {(searchQuery || selectedCategory !== 'all' || maxPriceParam) && (
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-[10px] uppercase tracking-wider text-brand-muted mr-1">{t('activeFilters')}</span>
              {selectedCategory !== 'all' && (
                <span 
                  onClick={() => handleCategoryChange('all')}
                  className="cursor-pointer border border-brand-gold bg-brand-sand/30 py-1 px-2.5 text-[9px] uppercase tracking-widest text-brand-clay hover:bg-brand-obsidian hover:text-white transition-colors duration-300"
                >
                  {language === 'ar' ? 'المجموعة' : 'Category'}: {t(selectedCategory)} &times;
                </span>
              )}
              {searchQuery && (
                <span 
                  onClick={() => {
                    const params = new URLSearchParams(searchParams);
                    params.delete('search');
                    setSearchParams(params);
                  }}
                  className="cursor-pointer border border-brand-gold bg-brand-sand/30 py-1 px-2.5 text-[9px] uppercase tracking-widest text-brand-clay hover:bg-brand-obsidian hover:text-white transition-colors duration-300"
                >
                  {language === 'ar' ? 'البحث' : 'Query'}: "{searchQuery}" &times;
                </span>
              )}
              {maxPriceParam && (
                <span 
                  onClick={() => {
                    const params = new URLSearchParams(searchParams);
                    params.delete('maxPrice');
                    setSearchParams(params);
                  }}
                  className="cursor-pointer border border-brand-gold bg-brand-sand/30 py-1 px-2.5 text-[9px] uppercase tracking-widest text-brand-clay hover:bg-brand-obsidian hover:text-white transition-colors duration-300"
                >
                  {language === 'ar' ? 'سعر تحت' : 'Under'}: ${maxPriceParam} &times;
                </span>
              )}
            </div>
          )}

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            /* Empty State Fallback */
            <div className="flex flex-col items-center justify-center border border-dashed border-brand-border bg-white py-20 text-center px-4">
              <Inbox className="h-16 w-16 text-brand-gold stroke-[1] mb-2" />
              <h3 className="mt-4 font-serif text-lg text-brand-obsidian">{t('noCreations')}</h3>
              <p className="mt-2 max-w-sm text-xs text-brand-muted leading-relaxed">
                {t('noCreationsDesc')}
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-6 bg-brand-obsidian px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white hover:bg-brand-clay transition-all duration-300 cursor-pointer"
              >
                {t('clearAllBtn')}
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Sliding Filter Sheet */}
      {showFiltersMobile && (
        <div className="fixed inset-0 z-50 flex bg-brand-obsidian/60 backdrop-blur-sm lg:hidden">
          <div className="w-4/5 max-w-sm bg-brand-cream p-6 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-brand-border">
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-obsidian">{t('mobileFiltersBtn')}</span>
              <button
                onClick={() => setShowFiltersMobile(false)}
                className="border border-brand-border px-2 py-1 text-xs cursor-pointer"
              >
                {t('closeFilters')}
              </button>
            </div>

            <div className="mt-6 space-y-8">
              {/* Mobile Search */}
              <div className="space-y-3">
                <h3 className="text-[10px] font-bold uppercase tracking-wider text-brand-obsidian">{t('textSearch')}</h3>
                <form onSubmit={(e) => { handleSearchSubmit(e); setShowFiltersMobile(false); }} className="relative">
                  <input
                    type="text"
                    placeholder={t('searchPlaceholder')}
                    value={localSearch}
                    onChange={(e) => setLocalSearch(e.target.value)}
                    className="w-full border border-brand-border bg-white py-2.5 pr-10 pl-3 text-xs outline-none"
                  />
                  <button type="submit" className="absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                    <Search className="h-4 w-4" />
                  </button>
                </form>
              </div>

              {/* Mobile Category pills */}
              <div className="space-y-3">
                <h3 className="text-[10px] font-bold uppercase tracking-wider text-brand-obsidian">{t('disciplines')}</h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => { handleCategoryChange('all'); setShowFiltersMobile(false); }}
                    className={`text-xs py-1.5 px-3 border border-brand-border cursor-pointer ${
                      selectedCategory === 'all' ? 'bg-brand-obsidian text-white border-brand-obsidian' : 'bg-white text-brand-muted'
                    }`}
                  >
                    {t('allCollections')}
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => { handleCategoryChange(cat.id); setShowFiltersMobile(false); }}
                      className={`text-xs py-1.5 px-3 border border-brand-border cursor-pointer ${
                        selectedCategory === cat.id ? 'bg-brand-obsidian text-white border-brand-obsidian' : 'bg-white text-brand-muted'
                      }`}
                    >
                      {t(cat.id)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Price Ceiling */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-[10px] font-bold uppercase tracking-wider text-brand-obsidian">{t('priceCeiling')}</h3>
                  <span className="text-xs font-semibold text-brand-clay">${localMaxPrice}</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="400"
                  step="5"
                  value={localMaxPrice}
                  onChange={handlePriceChange}
                  className="w-full accent-brand-gold bg-brand-sand h-1"
                />
              </div>

              {/* Mobile Reset */}
              <button
                onClick={() => { handleResetFilters(); setShowFiltersMobile(false); }}
                className="w-full border border-brand-border bg-white py-3 text-[10px] font-semibold uppercase tracking-wider text-brand-muted cursor-pointer"
              >
                {t('resetFilters')}
              </button>
            </div>
          </div>
          <div className="flex-1" onClick={() => setShowFiltersMobile(false)}></div>
        </div>
      )}

    </div>
  );
}
