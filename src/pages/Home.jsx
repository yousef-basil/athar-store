import { Link } from 'react-router-dom';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, Box, Feather, Compass, Cpu } from 'lucide-react';
import PremiumImage from '../components/PremiumImage';

export default function Home() {
  const { language, t } = useLanguage();

  // Select top 4 highly rated products
  const featuredProducts = products
    .filter(p => p.stock > 0)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  const catIcons = {
    "minimalist-wear": <Feather className="h-5 w-5 stroke-[1.2]" />,
    "home-object": <Box className="h-5 w-5 stroke-[1.2]" />,
    "analog-tech": <Cpu className="h-5 w-5 stroke-[1.2]" />,
    "editorial-print": <Compass className="h-5 w-5 stroke-[1.2]" />
  };

  return (
    <div className="page-transition space-y-24 py-12">
      
      {/* 1. Asymmetrical Editorial Hero Section */}
      <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        {/* Left Column: Typographic Focus */}
        <div className="space-y-5 lg:col-span-7">
          <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gold animate-ping"></span>
            {t('manifestoBadge')}
          </span>
          
          <h1 className="font-serif text-4xl font-light leading-[1.05] tracking-tight text-brand-obsidian sm:text-5xl md:text-6xl lg:text-[76px]">
            {language === 'ar' ? (
              <>
                إدخال <span className="editorial-title text-brand-clay">العمق المعماري</span> <br/>
                في تفاصيل طقوسك اليومية.
              </>
            ) : (
              <>
                Introducing <br className="hidden sm:inline"/>
                <span className="editorial-title text-brand-clay">{t('heroTitleHighlight')}</span> <br/>
                into everyday rituals.
              </>
            )}
          </h1>
          
          <p className="max-w-md text-xs leading-relaxed text-brand-muted sm:text-sm">
            {t('heroDesc')}
          </p>

          <div className="flex flex-wrap gap-4 pt-3">
            <Link
              to="/products"
              className="bg-brand-obsidian text-brand-cream px-6 py-3.5 text-xs font-semibold uppercase tracking-widest hover:bg-brand-clay transition-all duration-300 flex items-center gap-2"
            >
              <span>{t('exploreBtn')}</span>
              <ArrowRight className={`h-4 w-4 ${language === 'ar' ? 'rotate-180' : ''}`} />
            </Link>
            <a
              href="#philosophy"
              className="border border-brand-border bg-white text-brand-obsidian px-6 py-3.5 text-xs font-semibold uppercase tracking-widest hover:border-brand-gold transition-all duration-300"
            >
              {t('readManifestoBtn')}
            </a>
          </div>
        </div>

        {/* Right Column: Dynamic Stacked Images */}
        <div className="relative lg:col-span-5 flex justify-center">
          <div className="relative aspect-[3/4] w-full max-w-[290px] bg-brand-sand border border-brand-border p-2.5 shadow-xl shadow-brand-gold/5 transition-all duration-700 hover:border-brand-gold hover:shadow-brand-gold/10">
            <PremiumImage
              src="https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&q=80&w=800"
              alt="Bespoke clay ceramics"
              className="h-full w-full object-cover"
            />
            {/* Float Badge */}
            <div className={`absolute -bottom-6 bg-brand-obsidian text-brand-cream p-4 border border-brand-gold shadow-lg max-w-[150px] hidden sm:block ${
              language === 'ar' ? '-right-6' : '-left-6'
            }`}>
              <span className="font-serif text-xs italic block text-brand-gold">
                {language === 'ar' ? 'قطعة يدوية الصنع' : 'Handmade Form'}
              </span>
              <span className="text-[9px] uppercase tracking-wider text-brand-sand/70 block mt-1">
                {language === 'ar' ? 'مزهرية أومي الخزفية النحتية' : 'Ume Stone Vase in Coarse Clay'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Collections Grid */}
      <section className="space-y-8">
        <div className="flex flex-col items-baseline justify-between gap-2 border-b border-brand-border pb-4 sm:flex-row">
          <h2 className="font-serif text-xl font-light text-brand-obsidian sm:text-2xl lg:text-3xl">
            {language === 'ar' ? (
              <>
                تنسيقات <span className="editorial-title text-brand-clay">مختارة بعناية</span>
              </>
            ) : (
              <>
                Selected <span className="editorial-title text-brand-clay">{t('featuredTitleHighlight')}</span>
              </>
            )}
          </h2>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-muted">
            {t('featuredDesc')}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${cat.id}`}
              className="group relative flex flex-col justify-between border border-brand-border bg-white p-6 transition-all duration-500 hover:border-brand-gold hover:shadow-lg"
            >
              <div className="space-y-4">
                <div className="flex h-10 w-10 items-center justify-center border border-brand-border text-brand-gold transition-colors duration-500 group-hover:bg-brand-gold group-hover:text-white">
                  {catIcons[cat.id] || <Box className="h-5 w-5" />}
                </div>
                <h3 className="font-serif text-lg font-medium text-brand-obsidian group-hover:text-brand-clay transition-colors duration-300">
                  {t(cat.id)}
                </h3>
                <p className="text-[11px] leading-relaxed text-brand-muted">
                  {language === 'ar'
                    ? (cat.id === "minimalist-wear" ? "ملابس وأدوات حمل منسوجة بخطوط هندسية مبسطة."
                      : cat.id === "home-object" ? "خزفيات مصنوعة باليد، أخشاب عطرية، ومقتنيات نحاسية."
                      : cat.id === "analog-tech" ? "لوحات مفاتيح ميكانيكية، أقلام نحاسية، وأنظمة صوت خرسانية."
                      : "إصدارات ومطبوعات تصميم خالية من الإعلانات وملصقات هندسية.")
                    : cat.desc}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-brand-obsidian transition-colors duration-300 group-hover:text-brand-gold">
                <span>{t('viewGallery')}</span>
                <ArrowRight className={`h-3 w-3 transform transition-transform duration-300 ${
                  language === 'ar' ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                }`} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Products Showcase */}
      <section className="space-y-8">
        <div className="flex flex-col items-baseline justify-between gap-2 border-b border-brand-border pb-4 sm:flex-row">
          <h2 className="font-serif text-xl font-light text-brand-obsidian sm:text-2xl lg:text-3xl">
            {language === 'ar' ? (
              <>
                الأعمال <span className="editorial-title text-brand-clay">المختارة المميزة</span>
              </>
            ) : (
              <>
                Featured <span className="editorial-title text-brand-clay">Works</span>
              </>
            )}
          </h2>
          <Link
            to="/products"
            className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-brand-gold hover:text-brand-obsidian transition-colors duration-300"
          >
            <span>{t('viewAllBtn')}</span>
            <ArrowRight className={`h-3 w-3 ${language === 'ar' ? 'rotate-180' : ''}`} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Slow Design Philosophy Section - High Contrast Dark Mode */}
      <section 
        id="philosophy"
        className="bg-brand-obsidian text-brand-cream p-10 md:p-16 lg:p-20 flex flex-col md:flex-row gap-12 items-center"
      >
        <div className="w-full md:w-1/2 aspect-[16/10] overflow-hidden bg-[#1A1A1A] border border-brand-gold/20">
          <PremiumImage
            src="https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?auto=format&fit=crop&q=80&w=800"
            alt="Artisanal pouring process"
            className="h-full w-full object-cover grayscale transition-all duration-700 hover:grayscale-0 opacity-80"
          />
        </div>
        <div className="w-full md:w-1/2 space-y-6 pl-0 md:pl-6">
          <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">
            {language === 'ar' ? 'بيان فلسفة أثر الفنية' : 'Our Manifesto'}
          </span>
          <h2 className="font-serif text-3xl font-light leading-tight text-brand-cream lg:text-4xl">
            {language === 'ar' ? (
              <>
                جمال <span className="editorial-title text-brand-gold">الأشكال الطبيعية غير المتساوية</span> والتصميم المتأني المهل.
              </>
            ) : (
              <>
                The beauty of <span className="editorial-title text-brand-gold">{t('manifestoTitleHighlight')}</span> and unhurried design.
              </>
            )}
          </h2>
          <p className="text-xs leading-relaxed text-brand-cream/70 sm:text-sm">
            {t('manifestoDesc')}
          </p>
          <div className="grid grid-cols-2 gap-6 pt-3">
            <div className="space-y-1">
              <span className="font-serif text-lg text-brand-gold italic">
                {language === 'ar' ? '٠١ / جوهر خام' : '01 / Raw Core'}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-brand-cream/60 block leading-relaxed">
                {t('manifestoCore1Desc')}
              </span>
            </div>
            <div className="space-y-1">
              <span className="font-serif text-lg text-brand-gold italic">
                {language === 'ar' ? '٠٢ / إنتاج متأني' : '02 / Small Scale'}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-brand-cream/60 block leading-relaxed">
                {t('manifestoCore2Desc')}
              </span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
