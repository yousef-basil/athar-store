import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { language, t } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="mt-20 bg-brand-obsidian py-24 text-brand-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          
          <div className="md:col-span-2">
            <Link to="/" className="flex items-baseline gap-1">
              <span className="font-serif text-2xl font-semibold tracking-tight text-brand-cream">{t('brandName')}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-brand-gold"></span>
            </Link>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-brand-cream/60">
              {t('heroDesc')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-gold">
              {language === 'ar' ? 'أقسام المجموعات' : 'Collections'}
            </h3>
            <ul className="mt-4 space-y-2 text-xs">
              <li>
                <Link to="/products?category=minimalist-wear" className="text-brand-cream/60 hover:text-brand-gold transition-colors">
                  {t('minimalist-wear')}
                </Link>
              </li>
              <li>
                <Link to="/products?category=home-object" className="text-brand-cream/60 hover:text-brand-gold transition-colors">
                  {t('home-object')}
                </Link>
              </li>
              <li>
                <Link to="/products?category=analog-tech" className="text-brand-cream/60 hover:text-brand-gold transition-colors">
                  {t('analog-tech')}
                </Link>
              </li>
              <li>
                <Link to="/products?category=editorial-print" className="text-brand-cream/60 hover:text-brand-gold transition-colors">
                  {t('editorial-print')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscribe */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-gold">
              {language === 'ar' ? 'النشرة الدورية للأرشيف' : 'Newsletter'}
            </h3>
            <p className="mt-2 text-xs text-brand-cream/60">
              {language === 'ar' 
                ? 'اشترك لتتلقى إشعارات فورية حول إصدار دفعات المقتنيات المحدودة وكتيبات التصميم الفنية.'
                : 'Subscribe to receive notice of micro-batch releases and design monographs.'}
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-2">
              <input
                type="email"
                required
                placeholder={language === 'ar' ? 'انضم إلى سجل الأرشيف...' : 'Join the archive...'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border border-brand-gold/30 bg-[#1A1A1A] px-3 py-2.5 text-xs text-brand-cream outline-none focus:border-brand-gold placeholder-brand-cream/30"
              />
              <button
                type="submit"
                className="bg-brand-gold py-2.5 px-4 text-[10px] font-semibold uppercase tracking-widest text-brand-obsidian transition-all duration-300 hover:bg-brand-cream hover:text-brand-obsidian"
              >
                {subscribed 
                  ? (language === 'ar' ? "تم التسجيل" : "Subscribed") 
                  : (language === 'ar' ? "اشتراك" : "Subscribe")}
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-[10px] text-brand-clay animate-pulse">
                {language === 'ar' 
                  ? 'شكراً لك. لقد تم تسجيل بريدك في سجل مقتنيات أثر.'
                  : 'Thank you. You have been added to the ATHAR register.'}
              </p>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-brand-gold/10 pt-8 sm:flex-row">
          <p className="text-[10px] tracking-wide text-brand-cream/40">
            &copy; {new Date().getFullYear()} {t('brandName')}. {language === 'ar' ? 'صُنع بكل عناية وإتقان.' : 'Created with extreme care.'}
          </p>
          <div className="flex gap-6 text-[10px] tracking-wide text-brand-cream/40">
            <span className="hover:text-brand-gold cursor-pointer transition-colors">{language === 'ar' ? 'الشروط والأحكام' : 'Terms'}</span>
            <span className="hover:text-brand-gold cursor-pointer transition-colors">{language === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}</span>
            <span className="hover:text-brand-gold cursor-pointer transition-colors">{language === 'ar' ? 'الشحن والاسترجاع' : 'Shipping & Return'}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
