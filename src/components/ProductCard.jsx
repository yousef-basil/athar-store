import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { ShoppingBag, Star, Check } from 'lucide-react';
import PremiumImage from './PremiumImage';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { language, t } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);
  const [added, setAdded] = useState(false);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div 
      className="group relative flex flex-col justify-between border border-brand-border bg-white p-4 transition-all duration-500 hover:border-brand-gold hover:shadow-2xl hover:shadow-brand-gold/10 hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      
      {/* Product Image Frame */}
      <Link to={`/product/${product.id}`} className="relative block overflow-hidden bg-brand-sand aspect-[3/4]">
        {/* Main Product Image */}
        <PremiumImage
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-105"
        />
        
        {/* Secondary Cross-fade Hover Image */}
        {product.gallery && product.gallery[1] && (
          <PremiumImage
            src={product.gallery[1]}
            alt={product.name}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out opacity-0 group-hover:opacity-100 group-hover:scale-105"
          />
        )}
        
        {/* Out of Stock Ribbon */}
        {product.stock === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-[2px]">
            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-obsidian border border-brand-obsidian px-3 py-1.5">
              {language === 'ar' ? 'نفدت بالكامل' : 'Archive Sold Out'}
            </span>
          </div>
        )}

        {/* Dynamic Quick Add Bar */}
        {product.stock > 0 && (
          <button
            onClick={handleQuickAdd}
            disabled={added}
            className={`absolute right-4 bottom-4 left-4 flex items-center justify-center gap-2 py-3 text-[10px] font-semibold uppercase tracking-wider transition-all duration-500 transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 cursor-pointer ${
              added 
                ? 'bg-brand-clay text-white' 
                : 'bg-brand-obsidian text-white hover:bg-brand-gold'
            }`}
          >
            {added ? (
              <>
                <Check className="h-3 w-3" />
                <span>{t('addedToBag')}</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3 w-3" />
                <span>{language === 'ar' ? 'إضافة سريعة' : 'Quick Add'}</span>
              </>
            )}
          </button>
        )}
      </Link>

      {/* Product Info */}
      <div className="mt-4 flex flex-col">
        {/* Category & Rating */}
        <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-brand-muted">
          <span>{t(product.category)}</span>
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-brand-gold text-brand-gold" />
            <span className="font-semibold text-brand-obsidian">{product.rating}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="mt-2 font-serif text-sm font-medium tracking-tight text-brand-obsidian group-hover:text-brand-clay transition-colors duration-300">
          <Link to={`/product/${product.id}`}>
            {language === 'ar' ? product.nameAr || product.name : product.name}
          </Link>
        </h3>

        {/* Price & Low Stock */}
        <div className="mt-2 flex items-center justify-between">
          <span className="text-sm font-semibold text-brand-charcoal">
            ${product.price.toFixed(2)}
          </span>

          {product.stock > 0 && product.stock <= 5 && (
            <span className="text-[9px] font-medium text-brand-clay lowercase tracking-tight">
              {language === 'ar' 
                ? `متبقي ${product.stock} فقط` 
                : `only ${product.stock} left`}
            </span>
          )}
        </div>
      </div>

    </div>
  );
}
