import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import ProductCard from '../components/ProductCard';
import PremiumImage from '../components/PremiumImage';
import { Star, ShoppingBag, Check, Plus, Minus, ArrowLeft, Send, Compass, PenTool } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { language, t } = useLanguage();
  
  // Find product by id
  const product = products.find((p) => p.id === parseInt(id));

  // State managers
  const [activeImage, setActiveImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState('details'); // details | reviews
  
  // Dynamic local reviews state
  const [localReviews, setLocalReviews] = useState([]);
  const [reviewName, setReviewName] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  // Reset page state when product ID changes
  useEffect(() => {
    if (product) {
      setActiveImage(product.image);
      setQuantity(1);
      setLocalReviews(product.reviews || []);
    }
    window.scrollTo(0, 0);
  }, [product, id]);

  if (!product) {
    return (
      <div className="page-transition py-20 text-center space-y-4 flex flex-col items-center justify-center">
        <Compass className="h-16 w-16 text-brand-gold stroke-[1] mb-2" />
        <h2 className="font-serif text-2xl text-brand-obsidian">{t('noCreations')}</h2>
        <p className="text-xs text-brand-muted max-w-sm mx-auto">
          The product ID you seek does not exist in our active batch.
        </p>
        <Link 
          to="/products"
          className="inline-block bg-brand-obsidian text-white text-xs font-semibold uppercase tracking-wider py-3 px-6 hover:bg-brand-clay transition-all duration-300"
        >
          {t('continueDiscovering')}
        </Link>
      </div>
    );
  }

  // Related products
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleQuantityIncrease = () => {
    if (quantity < product.stock) {
      setQuantity(prev => prev + 1);
    }
  };

  const handleQuantityDecrease = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const handleAddToBag = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    if (reviewName.trim() && reviewComment.trim()) {
      const newReview = {
        id: Date.now(),
        user: reviewName.trim(),
        rating: reviewRating,
        comment: reviewComment.trim(),
        date: new Date().toISOString().split('T')[0]
      };
      setLocalReviews([newReview, ...localReviews]);
      setReviewName('');
      setReviewComment('');
      setReviewRating(5);
    }
  };

  // Localized descriptions fallback (or keep raw)
  const productDescription = language === 'ar' 
    ? (product.category === "minimalist-wear" 
        ? "كارديجان واسع الأكتاف محاك باليد من الصوف الطبيعي الصافي غير المبيض. يتميز بأزرار قرنية طبيعية ونهايات أكمام مضلعة سميكة. مصمم خصيصاً لطقوسك اليومية الدافئة."
        : product.category === "home-object"
        ? "مزهرية حجرية يدوية الصنع تتميز بسطح خارجي خشن غير مصقول وتصميم داخلي مطلي لضمان مقاومة الماء تماماً. كل قطعة فريدة من نوعها."
        : product.category === "analog-tech"
        ? "لوحة مفاتيح ميكانيكية استثنائية محفورة بالكامل من كتلة خشبية واحدة من جوهر خشب الجوز الأمريكي الصلب، مع كابل كتان منسوج وسويتشات كريمية ناعمة."
        : "إصدار فني نصف سنوي مطبوع على ورق طبيعي خالي من الأحماض، يستكشف جمال التصاميم المعمارية الصامتة والمجردة عبر صور فوتوغرافية ومقالات مطولة.")
    : product.description;

  // Localized features list fallback
  const productFeatures = language === 'ar'
    ? [
        "مصنوع يدوياً بالكامل في ورش محلية إقليمية",
        "خامات طبيعية مستدامة ١٠٠٪ وعالية الجودة",
        "خالي تماماً من المواد البلاستيكية أو الكيميائية المكررة",
        "مصحوب بشهادة استحواذ مرقمة وموقعة"
      ]
    : product.features;

  return (
    <div className="page-transition py-6 space-y-12">
      
      {/* Back Link */}
      <Link 
        to="/products"
        className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-brand-muted hover:text-brand-obsidian transition-colors duration-300"
      >
        <ArrowLeft className={`h-4.5 w-4.5 ${language === 'ar' ? 'rotate-180' : ''}`} />
        <span>{t('continueDiscovering')}</span>
      </Link>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        
        {/* Left Side: Image Gallery */}
        <div className={`flex flex-col-reverse gap-4 lg:col-span-7 ${
          language === 'ar' ? 'lg:flex-row-reverse' : 'lg:flex-row'
        }`}>
          
          {/* Thumbnails */}
          {product.gallery && product.gallery.length > 1 && (
            <div className="flex flex-row gap-3 overflow-x-auto lg:flex-col lg:overflow-x-visible">
              {product.gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`aspect-square w-16 flex-shrink-0 overflow-hidden border bg-brand-sand cursor-pointer ${
                    activeImage === img ? 'border-brand-gold ring-1 ring-brand-gold' : 'border-brand-border'
                  }`}
                >
                  <PremiumImage src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Main Display Image */}
          <div className="flex-1 aspect-[3/4] overflow-hidden border border-brand-border bg-brand-sand">
            <PremiumImage 
              key={activeImage}
              src={activeImage || product.image} 
              alt={product.name} 
              className="h-full w-full object-cover transition-all duration-500 hover:scale-105 animate-fade-in"
            />
          </div>

        </div>

        {/* Right Side: Product Details */}
        <div className="space-y-8 lg:col-span-5">
          
          <div className="space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">
              {t('collectionLabel')} {t(product.category)}
            </span>
            <h1 className="font-serif text-3xl font-light text-brand-obsidian sm:text-4xl">
              {language === 'ar' ? product.nameAr || product.name : product.name}
            </h1>
            <div className="flex items-center gap-4 text-xs">
              <span className="text-xl font-semibold text-brand-obsidian">${product.price.toFixed(2)}</span>
              <span className="text-brand-border">|</span>
              <div className="flex items-center gap-1">
                <div className="flex text-brand-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-3.5 w-3.5 ${
                        i < Math.floor(product.rating) ? 'fill-brand-gold' : 'opacity-30'
                      }`} 
                    />
                  ))}
                </div>
                <span className="font-semibold text-brand-muted">{product.rating}</span>
              </div>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-brand-muted sm:text-sm">
            {productDescription}
          </p>

          {/* Quantity Selector & Add to Bag */}
          {product.stock > 0 ? (
            <div className="space-y-6 pt-4 border-t border-brand-border">
              
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-obsidian">{t('selectQty')}</span>
                <div className="flex items-center border border-brand-border bg-white">
                  <button 
                    onClick={handleQuantityDecrease}
                    className="p-2.5 text-brand-muted hover:text-brand-obsidian cursor-pointer"
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-8 text-center text-xs font-semibold">{quantity}</span>
                  <button 
                    onClick={handleQuantityIncrease}
                    className="p-2.5 text-brand-muted hover:text-brand-obsidian cursor-pointer"
                    disabled={quantity >= product.stock}
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
                <span className="text-[9px] text-brand-muted uppercase tracking-wider">
                  {product.stock} {t('itemsRemaining')}
                </span>
              </div>

              <button
                onClick={handleAddToBag}
                className={`w-full flex items-center justify-center gap-3 py-5 text-sm font-semibold uppercase tracking-widest transition-all duration-500 cursor-pointer ${
                  added 
                    ? 'bg-brand-clay text-white shadow-lg shadow-brand-clay/30' 
                    : 'bg-brand-obsidian text-white hover:bg-brand-gold hover:text-brand-obsidian hover:shadow-xl hover:shadow-brand-gold/25'
                }`}
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>{t('addedToBag')}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    <span>
                      {language === 'ar' ? 'إضافة للحقيبة' : 'Add to Bag'} &mdash; ${(product.price * quantity).toFixed(2)}
                    </span>
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="pt-4 border-t border-brand-border">
              <div className="border border-brand-border bg-brand-sand/50 py-4 px-6 text-center">
                <span className="text-xs font-semibold text-brand-obsidian uppercase tracking-wider block">
                  {t('soldOut')}
                </span>
                <span className="text-[10px] text-brand-muted block mt-1">
                  {t('soldOutDesc')}
                </span>
              </div>
            </div>
          )}

          {/* Specs List */}
          <div className="space-y-3 pt-6 border-t border-brand-border">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-brand-obsidian">{t('productSpecs')}</h3>
            <ul className={`text-xs text-brand-muted space-y-2 list-disc marker:text-brand-gold ${
              language === 'ar' ? 'pr-4 pl-0' : 'pl-4 pr-0'
            }`}>
              {productFeatures.map((feat, idx) => (
                <li key={idx} className="leading-relaxed">{feat}</li>
              ))}
            </ul>
          </div>

        </div>

      </div>

      {/* Tabs System */}
      <section className="border-t border-brand-border pt-12">
        <div className="flex gap-8 border-b border-brand-border pb-2">
          <button 
            onClick={() => setActiveTab('details')}
            className={`font-serif text-lg tracking-tight pb-2 transition-all duration-300 cursor-pointer ${
              activeTab === 'details' ? 'border-b-2 border-brand-gold text-brand-obsidian font-semibold' : 'text-brand-muted'
            }`}
          >
            {t('tabTactile')}
          </button>
          <button 
            onClick={() => setActiveTab('reviews')}
            className={`font-serif text-lg tracking-tight pb-2 transition-all duration-300 relative cursor-pointer ${
              activeTab === 'reviews' ? 'border-b-2 border-brand-gold text-brand-obsidian font-semibold' : 'text-brand-muted'
            }`}
          >
            <span>{t('tabReviews')}</span>
            <span className={`text-xs bg-brand-sand px-2 py-0.5 rounded-full font-sans font-bold text-brand-clay ${
              language === 'ar' ? 'mr-2' : 'ml-2'
            }`}>
              {localReviews.length}
            </span>
          </button>
        </div>

        {/* Tab 1: Tactile Qualities */}
        {activeTab === 'details' && (
          <div className="py-6 grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-brand-muted">
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-brand-obsidian">{t('ethicalSourcing')}</h4>
              <p>{t('ethicalSourcingDesc')}</p>
            </div>
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-brand-obsidian">{t('longevityAging')}</h4>
              <p>{t('longevityAgingDesc')}</p>
            </div>
          </div>
        )}

        {/* Tab 2: Reviews */}
        {activeTab === 'reviews' && (
          <div className="py-6 grid grid-cols-1 gap-12 lg:grid-cols-12">
            
            {/* Reviews display list */}
            <div className="lg:col-span-7 space-y-6">
              {localReviews.length > 0 ? (
                localReviews.map((rev) => (
                  <div key={rev.id} className="border-b border-brand-border pb-6 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-brand-obsidian">{rev.user}</span>
                      <span className="text-[10px] text-brand-muted">{rev.date}</span>
                    </div>
                    <div className="flex text-brand-gold">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-3 w-3 ${i < rev.rating ? 'fill-brand-gold text-brand-gold' : 'opacity-20'}`} />
                      ))}
                    </div>
                    <p className="text-xs text-brand-muted leading-relaxed italic">
                      "{rev.comment}"
                    </p>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 border border-brand-border bg-white text-brand-muted flex flex-col items-center justify-center">
                  <PenTool className="h-10 w-10 text-brand-gold stroke-[1] mb-2" />
                  <p className="text-xs mt-2">{t('noReviews')}</p>
                </div>
              )}
            </div>

            {/* Write a review Form */}
            <div className="lg:col-span-5 bg-white border border-brand-border p-6 space-y-4">
              <h4 className="font-serif text-sm font-semibold text-brand-obsidian">{t('registerNotes')}</h4>
              <form onSubmit={handleAddReview} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-brand-muted block">{t('yourName')}</label>
                  <input
                    type="text"
                    required
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder={language === 'ar' ? 'مثل: نيلز ل.' : 'e.g. Nils L.'}
                    className="w-full border border-brand-border bg-brand-cream px-3 py-2 text-xs outline-none focus:border-brand-gold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-brand-muted block">{t('tactileRating')}</label>
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(parseInt(e.target.value))}
                    className="w-full border border-brand-border bg-brand-cream px-3 py-2 text-xs outline-none focus:border-brand-gold cursor-pointer"
                  >
                    <option value="5">{t('stars5')}</option>
                    <option value="4">{t('stars4')}</option>
                    <option value="3">{t('stars3')}</option>
                    <option value="2">{t('stars2')}</option>
                    <option value="1">{t('stars1')}</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-brand-muted block">{t('tabReviews')}</label>
                  <textarea
                    required
                    rows="3"
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder={t('notesPlaceholder')}
                    className="w-full border border-brand-border bg-brand-cream px-3 py-2 text-xs outline-none focus:border-brand-gold resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-obsidian text-white py-3 px-4 text-[10px] font-semibold uppercase tracking-wider hover:bg-brand-clay flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer"
                >
                  <Send className="h-3 w-3" />
                  <span>{t('submitNotes')}</span>
                </button>
              </form>
            </div>

          </div>
        )}
      </section>

      {/* Curated Related Products */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-brand-border pt-12 space-y-8">
          <h2 className="font-serif text-2xl font-light text-brand-obsidian">
            {t('similarCreations')}
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
