import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function PremiumImage({ src, alt, className, style, ...props }) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [fallbackUrl, setFallbackUrl] = useState('');
  const [triedFallback, setTriedFallback] = useState(false);
  const { language } = useLanguage();

  const handleImageError = () => {
    // Stage 2: If Unsplash fails, silently fall back to stable, unblocked Picsum Photos with unique seed
    if (src && src.includes('unsplash.com') && !triedFallback) {
      setTriedFallback(true);
      // Hash the original URL to get a consistent stable seed
      const hash = Math.abs(src.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0));
      const picsumSeed = (hash % 1000) + 1;
      
      // Select stable professional-looking IDs or use seed
      setFallbackUrl(`https://picsum.photos/800/1000?random=${picsumSeed}`);
    } else {
      // Stage 3: If both fail, render our designed vector line-art
      setHasError(true);
    }
  };

  if (hasError || !src) {
    return (
      <div className={`relative flex items-center justify-center bg-brand-sand/50 select-none overflow-hidden ${className}`} style={style}>
        {/* Intentionally designed vector illustration as luxury fallback */}
        <svg 
          className="w-full h-full text-brand-gold stroke-[0.75] p-6 transition-all duration-700 hover:scale-105" 
          viewBox="0 0 100 130" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Subtle background arch */}
          <path d="M20 105 V45 A30 30 0 0 1 80 45 V105 Z" fill="#E8E4DB" opacity="0.45"/>
          
          {/* Main architectural arch line */}
          <path d="M20 105 V45 A30 30 0 0 1 80 45 V105" stroke="currentColor"/>
          
          {/* Dotted sun circle */}
          <circle cx="50" cy="45" r="14" stroke="currentColor" fill="none" strokeDasharray="3 3"/>
          
          {/* Minimalist clay vase shape */}
          <path d="M42 105 C42 90, 36 82, 50 82 C64 82, 58 90, 58 105 Z" stroke="currentColor" fill="#FAF9F5" />
          <path d="M46 82 V78 H54 V82" stroke="currentColor" />

          {/* Abstract botanical branch */}
          <path d="M50 78 C50 68, 55 60, 52 52" stroke="currentColor" />
          <path d="M52 52 C50 48, 44 49, 42 50" stroke="currentColor" />
          <path d="M52 52 C56 49, 60 52, 59 56" stroke="currentColor" />

          {/* Dotted balance weight */}
          <circle cx="68" cy="72" r="2.5" fill="#967451" />
          
          {/* Brand Signature */}
          <text 
            x="50" 
            y="122" 
            textAnchor="middle" 
            fill="#967451" 
            className="font-serif tracking-widest text-[5px] uppercase font-light"
            style={{ fontSize: '4.5px', letterSpacing: '0.15em' }}
          >
            {language === 'ar' ? 'أَثَر للتصميم البطيء' : 'ATHAR STUDIO'}
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`} style={style}>
      {/* Soft loading shimmer */}
      {!loaded && (
        <div className="absolute inset-0 bg-brand-sand animate-pulse flex items-center justify-center">
          <span className="font-serif text-[10px] italic text-brand-gold">Loading...</span>
        </div>
      )}
      <img
        src={fallbackUrl || src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        onError={handleImageError}
        className={`h-full w-full object-cover transition-opacity duration-700 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        {...props}
      />
    </div>
  );
}
