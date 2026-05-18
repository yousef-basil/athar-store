import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { ArrowLeft, CreditCard, Lock, ShieldCheck, RefreshCw } from 'lucide-react';
import PremiumImage from '../components/PremiumImage';

export default function Checkout() {
  const { cart, cartTotal, cartCount, clearCart } = useCart();
  const { language, t } = useLanguage();
  const navigate = useNavigate();

  // Redirect if cart is empty
  useEffect(() => {
    if (cart.length === 0) {
      navigate('/cart');
    }
  }, [cart, navigate]);

  // Form Fields State
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [country, setCountry] = useState(language === 'ar' ? 'DK' : 'US');
  
  // Fake Credit Card State
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // UI state
  const [isProcessing, setIsProcessing] = useState(false);

  // Dynamic calculations
  const shippingThreshold = 150;
  const shippingCost = cartTotal >= shippingThreshold ? 0 : 15.00;
  const grandTotal = cartTotal + shippingCost;

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      
      const mockOrder = {
        orderId: `KL-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        }),
        customer: {
          name: `${firstName} ${lastName}`,
          email,
          address,
          city,
          zipCode,
          country
        },
        items: cart.map(item => ({
          name: item.product.name,
          nameAr: item.product.nameAr,
          quantity: item.quantity,
          price: item.product.price,
          category: item.product.category
        })),
        totals: {
          subtotal: cartTotal,
          shipping: shippingCost,
          grandTotal: grandTotal
        }
      };
      
      localStorage.setItem('kalla_last_order', JSON.stringify(mockOrder));
      clearCart();
      navigate('/order-confirmation');
    }, 2000);
  };

  if (cart.length === 0) return null;

  return (
    <div className="page-transition py-6 space-y-8">
      
      {/* Title & Back Link */}
      <div className="flex flex-col gap-4 border-b border-brand-border pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">{t('secureGateway')}</span>
          <h1 className="font-serif text-3xl font-light text-brand-obsidian mt-1 sm:text-4xl">
            {language === 'ar' ? (
              <>
                إجراءات <span className="editorial-title text-brand-clay">اقتناء المقتنيات</span>
              </>
            ) : (
              <>
                Atelier <span className="editorial-title text-brand-clay">Checkout</span>
              </>
            )}
          </h1>
        </div>
        <Link 
          to="/cart"
          className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-brand-muted hover:text-brand-obsidian transition-colors duration-300 self-start sm:self-center"
        >
          <ArrowLeft className={`h-4 w-4 ${language === 'ar' ? 'rotate-180' : ''}`} />
          <span>{t('returnBag')}</span>
        </Link>
      </div>

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        
        {/* Left Side: Checkout Form Panel */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* 1. Contact Information */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-obsidian pb-2 border-b border-brand-border">
              {t('contactRegister')}
            </h3>
            <div className="space-y-1">
              <label className="text-[9px] font-bold uppercase tracking-wider text-brand-muted block">{t('emailAddress')}</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. collector@design.com"
                className="editorial-input placeholder-brand-muted/40"
              />
            </div>
          </div>

          {/* 2. Shipping Destination */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-obsidian pb-2 border-b border-brand-border">
              {t('shippingDestination')}
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-brand-muted block">{t('firstName')}</label>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder={language === 'ar' ? 'أحمد' : 'Nils'}
                  className="editorial-input placeholder-brand-muted/40"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-brand-muted block">{t('lastName')}</label>
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder={language === 'ar' ? 'العربي' : 'Lindqvist'}
                  className="editorial-input placeholder-brand-muted/40"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-bold uppercase tracking-wider text-brand-muted block">{t('streetAddress')}</label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder={language === 'ar' ? 'شارع التخصصي، حي المحمدية، مبنى ١٢' : 'Nørrebrogade 44, Apt 3B'}
                className="editorial-input placeholder-brand-muted/40"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-brand-muted block">{t('city')}</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder={language === 'ar' ? 'الرياض' : 'Copenhagen'}
                  className="editorial-input placeholder-brand-muted/40"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-brand-muted block">{t('postalCode')}</label>
                <input
                  type="text"
                  required
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  placeholder="12345"
                  className="editorial-input placeholder-brand-muted/40"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-brand-muted block">{t('country')}</label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="editorial-input cursor-pointer bg-transparent"
                >
                  <option value="SA" className="text-brand-obsidian">{language === 'ar' ? 'المملكة العربية السعودية' : 'Saudi Arabia'}</option>
                  <option value="AE" className="text-brand-obsidian">{language === 'ar' ? 'الإمارات العربية المتحدة' : 'United Arab Emirates'}</option>
                  <option value="DK" className="text-brand-obsidian">{language === 'ar' ? 'الدانمارك' : 'Denmark'}</option>
                  <option value="SE" className="text-brand-obsidian">{language === 'ar' ? 'السويد' : 'Sweden'}</option>
                  <option value="US" className="text-brand-obsidian">{language === 'ar' ? 'الولايات المتحدة' : 'United States'}</option>
                </select>
              </div>
            </div>
          </div>

          {/* 3. Secure payment methods */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-obsidian pb-2 border-b border-brand-border">
              {t('securityPayment')}
            </h3>
            
            <div className="bg-brand-sand/35 border border-brand-border p-5 space-y-4">
              <div className="flex items-center justify-between text-[10px] text-brand-muted uppercase tracking-wider">
                <span className="flex items-center gap-1.5 text-brand-clay font-semibold">
                  <CreditCard className="h-4 w-4" />
                  <span>{t('creditCard')}</span>
                </span>
                <span className="flex items-center gap-1">
                  <Lock className="h-3 w-3" />
                  <span>{t('encryption256')}</span>
                </span>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-brand-muted block">{t('cardNumber')}</label>
                <input
                  type="text"
                  required
                  pattern="[0-9\s]{13,19}"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                  placeholder="4000 1234 5678 9010"
                  className="editorial-input placeholder-brand-muted/40"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-brand-muted block">{t('expiryDate')}</label>
                  <input
                    type="text"
                    required
                    maxLength="5"
                    value={cardExpiry}
                    onChange={(e) => {
                      let val = e.target.value.replace(/\D/g, '');
                      if (val.length > 2) {
                        val = val.substring(0, 2) + '/' + val.substring(2, 4);
                      }
                      setCardExpiry(val);
                    }}
                    placeholder="MM/YY"
                    className="editorial-input text-center placeholder-brand-muted/40"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-brand-muted block">{t('cvvCode')}</label>
                  <input
                    type="password"
                    required
                    maxLength="3"
                    pattern="[0-9]{3}"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                    placeholder="123"
                    className="editorial-input text-center placeholder-brand-muted/40"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Sticky Order Summary */}
        <div className="lg:col-span-5 space-y-6">
          <div className="sticky top-28 bg-white border border-brand-border p-6 space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-obsidian">{t('batchReview')}</h3>

            <div className="divide-y divide-brand-border max-h-[220px] overflow-y-auto pr-2 space-y-3">
              {cart.map(({ product, quantity }) => (
                <div key={product.id} className="flex gap-4 pt-3 items-center justify-between text-xs">
                  <div className="flex gap-3 items-center">
                    <div className="h-12 w-10 overflow-hidden bg-brand-sand border border-brand-border flex-shrink-0">
                      <PremiumImage src={product.image} alt="" className="h-full w-full object-cover" />
                    </div>
                    <div className="space-y-0.5">
                      <span className="font-semibold text-brand-obsidian block max-w-[150px] truncate">
                        {language === 'ar' ? product.nameAr || product.name : product.name}
                      </span>
                      <span className="text-[10px] text-brand-muted block">{t('qty')}: {quantity}</span>
                    </div>
                  </div>
                  <span className="font-semibold text-brand-charcoal">${(product.price * quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Cost breakdown */}
            <div className="space-y-3 text-xs text-brand-muted border-t border-brand-border pt-4">
              <div className="flex justify-between">
                <span>{t('itemsSubtotal')} ({cartCount})</span>
                <span className="font-semibold text-brand-obsidian">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>{t('atelierCourier')}</span>
                {shippingCost === 0 ? (
                  <span className="font-semibold text-green-600 uppercase tracking-widest text-[9px]">{t('complimentary')}</span>
                ) : (
                  <span className="font-semibold text-brand-obsidian">${shippingCost.toFixed(2)}</span>
                )}
              </div>
            </div>

            {/* Grand Total */}
            <div className="flex justify-between border-t border-brand-border pt-4 text-xs font-bold uppercase tracking-wider text-brand-obsidian">
              <span>{t('totalBill')}</span>
              <span className="text-sm text-brand-clay font-bold">${grandTotal.toFixed(2)}</span>
            </div>

            {/* Secure Action button */}
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full flex items-center justify-center gap-2 py-4 bg-brand-obsidian text-white text-xs font-semibold uppercase tracking-widest hover:bg-brand-clay transition-all duration-300 disabled:bg-brand-muted cursor-pointer"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>{t('securingPayment')}</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  <span>{t('completePayment')}</span>
                </>
              )}
            </button>

            {/* Security Footer Badge */}
            <div className="flex items-center justify-center gap-1.5 text-[9px] text-brand-muted uppercase tracking-wider text-center">
              <ShieldCheck className="h-4 w-4 text-brand-gold" />
              <span>{t('vaultProtection')}</span>
            </div>

          </div>
        </div>

      </form>

    </div>
  );
}
