import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { Trash2, Plus, Minus, ArrowRight, ArrowLeft, Tag, Percent, ShoppingBag } from 'lucide-react';
import PremiumImage from '../components/PremiumImage';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();
  const { language, t } = useLanguage();
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  // Shipping logic
  const shippingThreshold = 150;
  const shippingCost = cartTotal >= shippingThreshold || cartTotal === 0 ? 0 : 15.00;
  
  const handleApplyPromo = (e) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');
    
    if (promoCode.trim().toUpperCase() === 'SLOWDESIGN') {
      setDiscountPercent(15);
      setPromoSuccess(
        language === 'ar' 
          ? 'تم تطبيق خصم الكود SLOWDESIGN بنجاح بقيمة ١٥٪.' 
          : '15% SLOWDESIGN discount has been registered.'
      );
    } else {
      setPromoError(
        language === 'ar'
          ? 'كود الخصم المدخل غير صالح أو انتهت صلاحيته.'
          : 'The discount key entered is invalid or expired.'
      );
    }
  };

  const discountAmount = cartTotal * (discountPercent / 100);
  const grandTotal = cartTotal - discountAmount + shippingCost;

  if (cart.length === 0) {
    return (
      <div className="page-transition py-24 text-center space-y-6 flex flex-col items-center justify-center">
        <ShoppingBag className="h-16 w-16 text-brand-gold stroke-[1] mb-2" />
        <h2 className="font-serif text-2xl text-brand-obsidian">{t('emptyBag')}</h2>
        <p className="text-xs text-brand-muted max-w-sm mx-auto leading-relaxed">
          {t('emptyBagDesc')}
        </p>
        <Link 
          to="/products"
          className="inline-flex items-center gap-2 bg-brand-obsidian text-white text-xs font-semibold uppercase tracking-widest py-3.5 px-8 hover:bg-brand-clay transition-all duration-300 cursor-pointer"
        >
          <ArrowLeft className={`h-4 w-4 ${language === 'ar' ? 'rotate-180' : ''}`} />
          <span>{t('browseCollections')}</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="page-transition py-6 space-y-8">
      
      {/* Title */}
      <div className="border-b border-brand-border pb-4">
        <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">{t('shoppingBag')}</span>
        <h1 className="font-serif text-3xl font-light text-brand-obsidian mt-2 sm:text-4xl">
          {language === 'ar' ? (
            <>
              حقيبتك الفنية <span className="editorial-title text-brand-clay">المختارة</span>
            </>
          ) : (
            <>
              Your selected <span className="editorial-title text-brand-clay">items</span>
            </>
          )}
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        
        {/* Left Side: Items List */}
        <div className="lg:col-span-8 space-y-6">
          <div className="border border-brand-border bg-white divide-y divide-brand-border">
            {cart.map(({ product, quantity }) => (
              <div key={product.id} className="flex flex-col sm:flex-row gap-6 p-6 items-start sm:items-center justify-between">
                
                {/* Product Image & Details */}
                <div className="flex gap-4 items-center">
                  <div className="h-20 w-16 flex-shrink-0 overflow-hidden border border-brand-border bg-brand-sand">
                    <PremiumImage src={product.image} alt="" className="h-full w-full object-cover" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-semibold uppercase tracking-wider text-brand-gold block">
                      {t(product.category)}
                    </span>
                    <h3 className="font-serif text-sm font-semibold text-brand-obsidian hover:text-brand-clay transition-colors duration-300">
                      <Link to={`/product/${product.id}`}>
                        {language === 'ar' ? product.nameAr || product.name : product.name}
                      </Link>
                    </h3>
                    <span className="text-xs text-brand-muted block sm:hidden">${product.price.toFixed(2)}</span>
                  </div>
                </div>

                {/* Interactive Controls */}
                <div className={`flex w-full sm:w-auto items-center justify-between gap-8 ${
                  language === 'ar' ? 'sm:justify-start' : 'sm:justify-end'
                }`}>
                  {/* Quantity controls */}
                  <div className="flex items-center border border-brand-border bg-brand-cream">
                    <button 
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="p-2 text-brand-muted hover:text-brand-obsidian cursor-pointer"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-6 text-center text-xs font-semibold">{quantity}</span>
                    <button 
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="p-2 text-brand-muted hover:text-brand-obsidian cursor-pointer"
                      disabled={quantity >= product.stock}
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>

                  {/* Pricing Details */}
                  <div className={`${language === 'ar' ? 'text-left' : 'text-right'} min-w-[80px]`}>
                    <span className="text-xs text-brand-muted block line-through hidden sm:block">
                      {quantity > 1 ? `$${product.price.toFixed(2)}` : ''}
                    </span>
                    <span className="text-xs font-semibold text-brand-obsidian block mt-0.5">
                      ${(product.price * quantity).toFixed(2)}
                    </span>
                  </div>

                  {/* Remove Button */}
                  <button 
                    onClick={() => removeFromCart(product.id)}
                    className="p-2 border border-brand-border text-brand-muted hover:text-red-600 hover:border-red-200 transition-colors duration-300 cursor-pointer"
                    aria-label="Remove Item"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>

                </div>

              </div>
            ))}
          </div>

          {/* Continue Shopping Link */}
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-brand-muted hover:text-brand-obsidian transition-colors duration-300"
          >
            <ArrowLeft className={`h-4 w-4 ${language === 'ar' ? 'rotate-180' : ''}`} />
            <span>{t('continueDiscovering')}</span>
          </Link>
        </div>

        {/* Right Side: Order Summary Panel */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-white border border-brand-border p-6 space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-obsidian">{t('orderSummary')}</h3>
            
            <div className="space-y-3 text-xs text-brand-muted">
              <div className="flex justify-between">
                <span>{t('itemsSubtotal')} ({cartCount})</span>
                <span className="font-semibold text-brand-obsidian">${cartTotal.toFixed(2)}</span>
              </div>

              {/* Promo discount */}
              {discountPercent > 0 && (
                <div className="flex justify-between text-brand-clay">
                  <span className="flex items-center gap-1">
                    <Percent className="h-3 w-3" />
                    <span>{language === 'ar' ? `كود خصم (${discountPercent}%)` : `Promo Discount (${discountPercent}%)`}</span>
                  </span>
                  <span className="font-semibold">&minus;${discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>{t('atelierShipping')}</span>
                {shippingCost === 0 ? (
                  <span className="font-semibold text-green-600 uppercase tracking-wider text-[10px]">{t('complimentary')}</span>
                ) : (
                  <span className="font-semibold text-brand-obsidian">${shippingCost.toFixed(2)}</span>
                )}
              </div>
              
              {/* Shipping progress bar */}
              {shippingCost > 0 && (
                <div className="bg-brand-sand p-2.5 space-y-1.5 border border-brand-border">
                  <div className="flex justify-between text-[9px] uppercase tracking-wider text-brand-clay">
                    <span>{t('freeShippingTarget')}</span>
                    <span>${cartTotal.toFixed(0)} / $150</span>
                  </div>
                  <div className="w-full bg-brand-border h-1">
                    <div 
                      className="bg-brand-clay h-1 transition-all duration-500" 
                      style={{ width: `${(cartTotal / shippingThreshold) * 100}%` }}
                    ></div>
                  </div>
                  <p 
                    className="text-[8px] text-brand-muted lowercase"
                    dangerouslySetInnerHTML={{
                      __html: t('addMoreForFree').replace('${amount}', (shippingThreshold - cartTotal).toFixed(2))
                    }}
                  />
                </div>
              )}
            </div>

            {/* Grand Total */}
            <div className="flex justify-between border-t border-brand-border pt-4 text-xs font-bold uppercase tracking-wider text-brand-obsidian">
              <span>{t('estimatedTotal')}</span>
              <span className="text-sm font-bold text-brand-clay">${grandTotal.toFixed(2)}</span>
            </div>

            {/* Checkout Button */}
            <Link
              to="/checkout"
              className="w-full flex items-center justify-center gap-2 py-4 bg-brand-obsidian text-white text-xs font-semibold uppercase tracking-widest hover:bg-brand-clay transition-all duration-300"
            >
              <span>{t('proceedCheckout')}</span>
              <ArrowRight className={`h-4 w-4 ${language === 'ar' ? 'rotate-180' : ''}`} />
            </Link>
          </div>

          {/* Promo code submission panel */}
          <div className="bg-white border border-brand-border p-6 space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-brand-obsidian flex items-center gap-1.5">
              <Tag className="h-3.5 w-3.5 text-brand-gold" />
              <span>{t('registerPromoKey')}</span>
            </h4>
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                placeholder="SLOWDESIGN..."
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="flex-1 border border-brand-border bg-brand-cream px-3 py-2 text-xs uppercase tracking-wider outline-none focus:border-brand-gold"
              />
              <button
                type="submit"
                className="bg-brand-sand border border-brand-border py-2 px-4 text-[10px] font-semibold uppercase tracking-widest text-brand-obsidian hover:bg-brand-obsidian hover:text-white transition-all duration-300 cursor-pointer"
              >
                {t('applyBtn')}
              </button>
            </form>
            {promoError && <p className="text-[9px] text-red-600">{promoError}</p>}
            {promoSuccess && <p className="text-[9px] text-brand-clay font-medium">{promoSuccess}</p>}
          </div>

        </div>

      </div>

    </div>
  );
}
