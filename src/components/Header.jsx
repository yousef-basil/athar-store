import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { ShoppingBag, Search, Menu, X, Globe } from 'lucide-react';

export default function Header() {
  const { cartCount, cartTotal, setCartOpen } = useCart();
  const { language, toggleLanguage, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const categories = [
    { id: "minimalist-wear", name: t("minimalist-wear") },
    { id: "home-object", name: t("home-object") },
    { id: "analog-tech", name: t("analog-tech") },
    { id: "editorial-print", name: t("editorial-print") }
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-brand-border bg-brand-cream/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          
          {/* Logo & Toggle - Handcrafted Serif Style */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 text-brand-obsidian md:hidden"
              aria-label="Toggle Menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link to="/" className="flex items-baseline gap-1">
              <span className="font-serif text-2xl font-semibold tracking-tight text-brand-obsidian">{t('brandName')}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-brand-gold"></span>
            </Link>
          </div>

          {/* Desktop Categories Menu */}
          <nav className="hidden md:flex gap-8">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category=${cat.id}`}
                className="text-xs font-medium uppercase tracking-wider text-brand-muted transition-colors duration-300 hover:text-brand-obsidian"
              >
                {cat.name}
              </Link>
            ))}
            <Link
              to="/products"
              className="text-xs font-medium uppercase tracking-wider text-brand-muted transition-colors duration-300 hover:text-brand-obsidian"
            >
              {t('allDesigns')}
            </Link>
          </nav>

          {/* Search & Actions */}
          <div className="flex items-center justify-end gap-2 sm:gap-4 md:w-1/3">
            {/* Search Input Box */}
            <form onSubmit={handleSearchSubmit} className="relative hidden w-full max-w-[180px] sm:block">
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full border-b border-brand-border bg-transparent py-1.5 pr-8 pl-1 text-xs text-brand-obsidian outline-none transition-all duration-300 focus:border-brand-gold ${
                  language === 'ar' ? 'text-right pr-2 pl-8' : 'text-left pl-2 pr-8'
                }`}
              />
              <button 
                type="submit" 
                className={`absolute top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-obsidian ${
                  language === 'ar' ? 'left-2' : 'right-2'
                }`}
              >
                <Search className="h-4 w-4" />
              </button>
            </form>

            {/* Language Toggle Button */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 border border-brand-border bg-white px-2.5 py-2 text-[10px] font-bold uppercase tracking-wider text-brand-muted transition-all duration-300 hover:border-brand-gold hover:text-brand-obsidian"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{language === 'ar' ? 'English' : 'العربية'}</span>
            </button>

            {/* Cart Icon trigger */}
            <button 
              onClick={(e) => {
                e.preventDefault();
                setCartOpen(true);
              }}
              className="group relative flex items-center gap-2 border border-brand-border bg-white px-3 py-2 transition-all duration-300 hover:border-brand-gold cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 text-brand-obsidian transition-transform duration-300 group-hover:scale-105" />
              <span className="hidden text-[10px] font-semibold uppercase tracking-wider text-brand-muted md:inline">
                {t('bagBadge')}
              </span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-obsidian text-[10px] font-bold text-white">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sliding Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex bg-brand-obsidian/60 backdrop-blur-sm md:hidden">
          <div className="w-4/5 max-w-sm bg-brand-cream p-6 shadow-2xl transition-transform duration-300">
            <div className="flex items-center justify-between pb-6 border-b border-brand-border">
              <span className="font-serif text-xl font-semibold tracking-tight text-brand-obsidian">{t('brandName')}</span>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 border border-brand-border"
              >
                <X className="h-5 w-5 text-brand-obsidian" />
              </button>
            </div>
            
            {/* Mobile Search */}
            <form onSubmit={handleSearchSubmit} className="my-6 relative">
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full border border-brand-border bg-white py-2.5 pr-10 pl-3 text-xs outline-none focus:border-brand-gold"
              />
              <button type="submit" className="absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                <Search className="h-4 w-4" />
              </button>
            </form>

            <nav className="flex flex-col gap-4">
              <Link
                to="/products"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium tracking-wide text-brand-obsidian uppercase hover:text-brand-gold"
              >
                {t('allDesigns')}
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/products?category=${cat.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm font-medium tracking-wide text-brand-obsidian uppercase hover:text-brand-gold pl-2 ${
                    language === 'ar' ? 'pr-2 border-r' : 'pl-2 border-l'
                  } border-brand-border`}
                >
                  {cat.name}
                </Link>
              ))}

              {/* Mobile Language Toggle */}
              <button
                onClick={() => { toggleLanguage(); setMobileMenuOpen(false); }}
                className="flex items-center justify-between border border-brand-border bg-white px-3 py-3 text-xs font-semibold text-brand-obsidian uppercase hover:border-brand-gold mt-4"
              >
                <span>{language === 'ar' ? 'English' : 'العربية'}</span>
                <Globe className="h-4 w-4 text-brand-muted" />
              </button>

              <div className="mt-8 pt-6 border-t border-brand-border">
                <button 
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setCartOpen(true);
                  }}
                  className="w-full flex items-center justify-between bg-brand-obsidian text-brand-cream py-3 px-4 text-xs font-semibold uppercase tracking-wider hover:bg-brand-clay transition-all duration-300 cursor-pointer"
                >
                  <span>{t('shoppingBag')} ({cartCount})</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </button>
              </div>
            </nav>
          </div>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)}></div>
        </div>
      )}
    </header>
  );
}
