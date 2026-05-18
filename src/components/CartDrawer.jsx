import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { Link, useNavigate } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShieldCheck, ShoppingBag } from 'lucide-react';
import PremiumImage from './PremiumImage';

export default function CartDrawer() {
  const { cart, isCartOpen, setCartOpen, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();
  const { language, t } = useLanguage();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop with elegant blur */}
      <div 
        className="absolute inset-0 bg-brand-obsidian/45 backdrop-blur-[4px] transition-opacity duration-500 cursor-pointer"
        onClick={() => setCartOpen(false)}
      />

      <div className={`absolute inset-y-0 max-w-md w-full bg-brand-cream border-brand-border shadow-2xl flex flex-col transition-transform duration-500 ease-out ${
        language === 'ar' 
          ? 'left-0 border-r animate-slide-in-left' 
          : 'right-0 border-l animate-slide-in-right'
      }`}>
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-brand-border flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-brand-gold stroke-[1.5]" />
            <span className="font-serif text-lg font-medium text-brand-obsidian">{t('shoppingBag')}</span>
            <span className="bg-brand-obsidian text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              {cartCount}
            </span>
          </div>
          <button 
            onClick={() => setCartOpen(false)}
            className="p-1.5 border border-brand-border hover:border-brand-gold transition-colors duration-300 cursor-pointer"
          >
            <X className="h-4.5 w-4.5 text-brand-obsidian" />
          </button>
        </div>

        {/* Drawer Items (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length > 0 ? (
            cart.map(({ product, quantity }) => (
              <div key={product.id} className="flex gap-4 p-3 border border-brand-border bg-white transition-all duration-300 hover:border-brand-gold relative group">
                {/* Product Image */}
                <div className="h-20 w-16 bg-brand-sand border border-brand-border overflow-hidden flex-shrink-0">
                  <PremiumImage src={product.image} alt={product.name} className="h-full w-full object-cover" />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between py-0.5">
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase tracking-wider text-brand-gold block font-semibold">
                      {t(product.category)}
                    </span>
                    <Link 
                      to={`/product/${product.id}`}
                      onClick={() => setCartOpen(false)}
                      className="font-serif text-sm text-brand-obsidian font-medium block hover:text-brand-clay transition-colors duration-300 max-w-[200px] truncate"
                    >
                      {language === 'ar' ? product.nameAr || product.name : product.name}
                    </Link>
                  </div>

                  {/* Quantity Actions & Price */}
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-brand-border bg-brand-sand/30">
                      <button 
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="p-1 hover:bg-brand-sand transition-colors duration-300 cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5 text-brand-obsidian" />
                      </button>
                      <span className="px-3 text-xs font-semibold text-brand-obsidian">{quantity}</span>
                      <button 
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="p-1 hover:bg-brand-sand transition-colors duration-300 cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5 text-brand-obsidian" />
                      </button>
                    </div>
                    <span className="text-xs font-bold text-brand-charcoal">
                      ${(product.price * quantity).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Trash Icon */}
                <button 
                  onClick={() => removeFromCart(product.id)}
                  className="absolute top-3 right-3 text-brand-muted hover:text-brand-clay transition-colors duration-300 cursor-pointer p-1"
                  aria-label="Remove item"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <ShoppingBag className="h-12 w-12 text-brand-gold stroke-[1] mb-2 animate-pulse" />
              <h4 className="font-serif text-base text-brand-obsidian font-medium">{t('emptyBag')}</h4>
              <p className="text-[11px] text-brand-muted mt-1.5 max-w-[200px] leading-relaxed">
                {t('emptyBagDesc')}
              </p>
              <button 
                onClick={() => setCartOpen(false)}
                className="mt-6 bg-brand-obsidian text-white px-5 py-2.5 text-[10px] font-semibold uppercase tracking-widest hover:bg-brand-clay transition-all duration-300 cursor-pointer"
              >
                {t('browseCollections')}
              </button>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-brand-border bg-white space-y-4">
            <div className="flex justify-between items-baseline text-xs font-bold uppercase tracking-wider text-brand-obsidian">
              <span>{t('estimatedTotal')}</span>
              <span className="text-sm text-brand-clay font-bold">${cartTotal.toFixed(2)}</span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <Link 
                to="/cart"
                onClick={() => setCartOpen(false)}
                className="border border-brand-border text-brand-obsidian py-3 text-[10px] font-semibold uppercase tracking-widest text-center hover:border-brand-gold transition-colors duration-300"
              >
                {t('shoppingBag')}
              </Link>
              <button 
                onClick={() => {
                  setCartOpen(false);
                  navigate('/checkout');
                }}
                className="bg-brand-obsidian text-white py-3 text-[10px] font-semibold uppercase tracking-widest text-center hover:bg-brand-clay transition-colors duration-300 cursor-pointer flex items-center justify-center gap-1.5"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>{t('proceedCheckout')}</span>
              </button>
            </div>

            {/* Micro security note */}
            <div className="text-[9px] text-brand-muted text-center tracking-wide uppercase mt-1">
              🔒 256-bit secure gateway encryption
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
