import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// High-fidelity bilingual dictionary
const translations = {
  ar: {
    brandName: "أَثَر",
    brandSubtitle: "للتصميم البطيء والمقتنيات الفنية",
    manifestoBadge: "بيان التصميم البطيء",
    heroTitle: "إدخال العمق المعماري في تفاصيل طقوسك اليومية.",
    heroTitleHighlight: "العمق المعماري",
    heroDesc: "يقوم استوديو (أَثَر) بتصميم وتقييم المقتنيات الملموسة. كل قطعة في مجموعتنا مصنوعة يدوياً في ورش عمل فنية صغيرة باستخدام خامات طبيعية غير مكررة لتدوم أجيالاً.",
    exploreBtn: "اكتشف المجموعة",
    readManifestoBtn: "اقرأ البيان الفني",
    featuredBadge: "تنسيقات مختارة بعناية",
    featuredTitleHighlight: "التنسيقات",
    featuredTitle: "مجموعات فنية مميزة",
    featuredDesc: "استكشف 4 تخصصات تصميمية أساسية لـ أثر",
    viewGallery: "تصفح المعرض",
    featuredWorks: "الأعمال المختارة",
    viewAllBtn: "عرض كل المنتجات",
    manifestoTitle: "جمال الأشكال غير المتماثلة والتصميم المهل.",
    manifestoTitleHighlight: "الأشكال غير المتماثلة",
    manifestoDesc: "في استوديو (أثر)، نرفض دورات الإنتاج فائقة السرعة للمصانع التجارية. نحن نؤمن بأن للأشياء الملموسة أرواحاً؛ حيث تلتقط القطع ضغط إبهام الخزّاف، وحرارة أفران النحاس، وعروق أخشاب الهينوكي الطبيعية.",
    manifestoCore1: "01 / جوهر طبيعي خام",
    manifestoCore1Desc: "أحجار غير مصقولة ونحاس خام صلب",
    manifestoCore2: "02 / إنتاج محدود النطاق",
    manifestoCore2Desc: "دفعات مرقمة وموقعة يدوياً",
    
    // Header & Navigation
    allDesigns: "كل التصاميم",
    searchPlaceholder: "ابحث في الأرشيف...",
    bagBadge: "الحقيبة",
    
    // Categories
    "minimalist-wear": "أزياء مبسطة",
    "home-object": "مقتنيات منزلية",
    "analog-tech": "تقنية تناظرية",
    "editorial-print": "مطبوعات فنية",

    // Products Archive
    catalogArchive: "أرشيف المجموعات",
    catalogTitle: "التصاميم المبسطة والأشكال الخام",
    catalogDesc: "قم بتصفية التخصصات التصميمية لاستكشاف تفاصيل الدفعات، وبنية الخامات الملموسة، واستوديوهات الإنتاج الإقليمية.",
    textSearch: "البحث النصي",
    disciplines: "التخصصات الفنية",
    allCollections: "كل المجموعات",
    priceCeiling: "سقف السعر",
    resetFilters: "إعادة تهيئة الفلاتر",
    displaying: "يعرض",
    creations: "مقتنيات فنية",
    sortByLabel: "الترتيب حسب",
    curatedFavorites: "تنسيقاتنا المختارة",
    priceLowHigh: "السعر: من الأقل للأعلى",
    priceHighLow: "السعر: من الأعلى للأقل",
    highestRated: "الأعلى تقييماً",
    newestArrivals: "أحدث المقتنيات",
    activeFilters: "الفلاتر النشطة:",
    noCreations: "لم يتم العثور على مقتنيات",
    noCreationsDesc: "لم نتمكن من تحديد أي قطع مطابقة لمعايير البحث الخاصة بك. جرب زيادة سقف السعر أو تعديل الكلمات البحثية.",
    clearAllBtn: "مسح كل الفلاتر",
    closeFilters: "إغلاق",
    mobileFiltersBtn: "الفلاتر والأدوات",

    // Product Detail
    collectionLabel: "المجموعة:",
    remainingStock: "قطع متبقية فقط",
    selectQty: "حدد الكمية",
    itemsRemaining: "قطعة متوفرة حالياً في الورشة",
    addedToBag: "تمت الإضافة للحقيبة",
    addToBagPrice: "إضافة للحقيبة &mdash;",
    soldOut: "نفدت الدفعة بالكامل",
    soldOutDesc: "تم توزيع هذه الدفعة بالكامل للجامعين. اشترك بنشرتنا البريدية لتلقي إشعار فوري عند إطلاق الدورة القادمة.",
    productSpecs: "المواصفات الهندسية للمنتج",
    tabTactile: "الخصائص الملموسة",
    tabReviews: "مراجعات الجامعين",
    ethicalSourcing: "مصادر واعية وأخلاقية",
    ethicalSourcingDesc: "كل قطعة من (أثر) تُصنع بشفافية مطلقة في المواد. نحن نؤمن أخشاباً معتمدة وطينًا محليًا من محميات إقليمية، ونتعاقد مع حرفيين محليين يمتلكون إرثاً عميقاً في مهنتهم.",
    longevityAging: "الاستدامة والتعتيق الطبيعي",
    longevityAgingDesc: "لأننا نستخدم أسطحاً طبيعية غير مطلية، فإن مقتنيات الخشب والنحاس والجلد ستكتسب تعتيقاً فريداً (Patina). مع سنوات من الاستخدام، تمتص الخامات الزيوت وتتأثر بالبيئة لتشكل قصة جمالية خاصة بمنزلك.",
    noReviews: "لا توجد مراجعات بعد. كن أول شخص يدون ملاحظاته الفنية حول هذه القطعة.",
    registerNotes: "تدوين ملاحظات الجامعين الفنية",
    yourName: "الاسم الكامل",
    tactileRating: "التقييم الجمالي والملمسي",
    stars5: "5 نجوم - بنية هندسية استثنائية",
    stars4: "4 نجوم - خامات ممتعة وممتازة",
    stars3: "3 نجوم - شكل وتصميم مرضي",
    stars2: "2 نجوم - عيب بسيط في التماسك",
    stars1: "1 نجمة - ملمس وخامات غير مرضية",
    notesPlaceholder: "اكتب تفاصيل حول وزن القطعة، ملمس سطحها، والتوازن البصري الذي تضفيه على المكان...",
    submitNotes: "إرسال الملاحظات الفنية",
    similarCreations: "مقتنيات مماثلة من نفس التخصص",

    // Cart Page
    shoppingBag: "حقيبة المشتريات",
    selectedItems: "القطع الفنية المختارة",
    continueDiscovering: "العودة لتصفح الأرشيف",
    orderSummary: "ملخص الطلب المعماري",
    itemsSubtotal: "المجموع الفرعي للقطع",
    complimentary: "ضيافة مجانية",
    atelierShipping: "شحن الأتيليه السريع",
    freeShippingTarget: "هدف التوصيل المجاني للقطع",
    addMoreForFree: "أضف ما قيمته <span class='font-bold'>${amount}</span> إضافية للحصول على توصيل مجاني فاخر.",
    estimatedTotal: "الإجمالي التقديري",
    proceedCheckout: "الانتقال لبوابة الدفع",
    registerPromoKey: "تسجيل كود الخصم الفني",
    applyBtn: "تطبيق",
    emptyBag: "حقيبة مقتنياتك فارغة",
    emptyBagDesc: "لم تقم بإضافة أي قطع فنية طبيعية إلى مجموعتك الخاصة بعد. تفضل بزيارة المجموعات لاقتناء تصاميم متفردة وغير مستعجلة.",
    browseCollections: "تصفح المجموعات الفنية",

    // Checkout Page
    secureGateway: "بوابة دفع آمنة مشفرة",
    atelierCheckout: "إجراءات اقتناء المقتنيات",
    returnBag: "العودة للحقيبة",
    contactRegister: "01 / سجل الاتصال",
    emailAddress: "البريد الإلكتروني للجامع",
    shippingDestination: "02 / وجهة الشحن الإقليمية",
    firstName: "الاسم الأول",
    lastName: "العائلة / اللقب",
    streetAddress: "العنوان السكني بالتفصيل (الشارع والحي)",
    city: "المدينة",
    postalCode: "الرمز البريدي",
    country: "الدولة",
    securityPayment: "03 / تأمين الدفع (بوابة تجريبية آمنة)",
    creditCard: "بطاقة الائتمان / الخصم",
    encryption256: "تشفير محمي 256-bit",
    cardNumber: "رقم البطاقة",
    expiryDate: "تاريخ الانتهاء",
    cvvCode: "رمز الأمان CVV",
    batchReview: "مراجعة دفعة المقتنيات",
    atelierCourier: "توصيل سريع خاص بالأتيليه",
    totalBill: "الفاتورة النهائية المستحقة",
    securingPayment: "جاري تشفير ومعالجة الدفع...",
    completePayment: "إتمام عملية الاقتناء الآمنة",
    vaultProtection: "ميزة حماية الخزنة نشطة. عملية شراء افتراضية تجريبية.",

    // Confirmation Page
    registrationSuccess: "تسجيل الاستحواذ بنجاح",
    batchAcquired: "تم حجز الدفعة الفنية واقتناؤها",
    successDesc: "لقد تم تسجيل طلبك بنجاح في أرشيف (أَثَر). تم توقيع دفعة مقتنياتك المحدودة وتخصيصها باسمك في ورشة العمل.",
    receiptHeader: "سجل استحواذ مقتنيات أَثَر",
    slowDesignCollective: "تجمع التصميم البطيء المستقل",
    shipmentRegistered: "شحنة مسجلة باسم:",
    notificationDispatch: "إشعار التجهيز الرقمي:",
    emailCourierNote: "سيتم إرسال رمز تتبع الشحنة الفوري وشهادات توقيع الدفعة اليدوية إلى بريدك الإلكتروني قريباً.",
    acquiredItems: "القطع الفنية المستحوذ عليها بالدفعة",
    itemDesign: "اسم القطعة وتصميمها",
    qty: "الكمية",
    cost: "تكلفة الاقتناء",
    itemsTotal: "مجموع القطع",
    courierDelivery: "توصيل الأتيليه السريع",
    totalDebited: "المبلغ المدفوع الكلي",
    finalRegistryNote: "كل مبيعات (أثر) تمثل صفقات استحواذ نهائية ومسجلة يدوياً في الأرشيف. شكراً لدعمك الفن المتأني البطيء.",
    printReceipt: "طباعة الفاتورة الفاخرة للورق",
    continueJourney: "استكمال رحلتك الإبداعية"
  },
  en: {
    brandName: "ATHAR",
    brandSubtitle: "Slow Design & Creative Objects",
    manifestoBadge: "Slow Design Manifesto",
    heroTitle: "Introducing architectural depth into everyday rituals.",
    heroTitleHighlight: "architectural depth",
    heroDesc: "ATHAR designs and curates tactile physical objects. Every piece in our collection is crafted in small artisan workshops using raw, unbleached, and highly textured materials. Built to endure generations.",
    exploreBtn: "Explore Collection",
    readManifestoBtn: "Read Manifesto",
    featuredBadge: "Selected Curations",
    featuredTitleHighlight: "Curations",
    featuredTitle: "Selected Curations",
    featuredDesc: "Explore 4 Core Disciplines of ATHAR",
    viewGallery: "View Gallery",
    featuredWorks: "Featured Works",
    viewAllBtn: "View All Products",
    manifestoTitle: "The beauty of irregular forms and unhurried design.",
    manifestoTitleHighlight: "irregular forms",
    manifestoDesc: "At ATHAR, we reject the hyper-speed cycles of mass production. We believe that physical items have souls—capturing the pressure of the ceramicist's thumbs, the heat of the brass kiln, and the grain of natural forest hinoki.",
    manifestoCore1: "01 / Raw Core",
    manifestoCore1Desc: "Unrefined stone, wood and brass",
    manifestoCore2: "02 / Small Scale",
    manifestoCore2Desc: "Individually numbered batches",

    // Header & Navigation
    allDesigns: "All Designs",
    searchPlaceholder: "Search catalog...",
    bagBadge: "Bag",

    // Categories
    "minimalist-wear": "Minimalist Wear",
    "home-object": "Home Objects",
    "analog-tech": "Analog Tech",
    "editorial-print": "Editorial Print",

    // Products Archive
    catalogArchive: "The Collection Archive",
    catalogTitle: "Minimalist Creations & Raw Forms",
    catalogDesc: "Filter through our design disciplines to view batch details, tactile material structures, and local studio origins.",
    textSearch: "Text Search",
    disciplines: "Disciplines",
    allCollections: "All Collections",
    priceCeiling: "Price Ceiling",
    resetFilters: "Reset Archive Filters",
    displaying: "Displaying",
    creations: "creations",
    sortByLabel: "Sort By",
    curatedFavorites: "Curated Favorites",
    priceLowHigh: "Price: Low to High",
    priceHighLow: "Price: High to Low",
    highestRated: "Highest Rated",
    newestArrivals: "Newest Arrivals",
    activeFilters: "Active filters:",
    noCreations: "No creations discovered",
    noCreationsDesc: "We couldn't locate any products matching your specific selection. Try broadening your price ceiling or resetting search keywords.",
    clearAllBtn: "Clear All Archive Filters",
    closeFilters: "Close",
    mobileFiltersBtn: "Filters",

    // Product Detail
    collectionLabel: "Collection:",
    remainingStock: "only left",
    selectQty: "Select Quantity",
    itemsRemaining: "items remaining",
    addedToBag: "Added to Bag",
    addToBagPrice: "Add to Bag &mdash;",
    soldOut: "Archive Sold Out",
    soldOutDesc: "This batch has been fully distributed. Join our newsletter to receive notification on the next release cycle.",
    productSpecs: "Product Specifications",
    tabTactile: "Tactile Qualities",
    tabReviews: "Collector Reviews",
    ethicalSourcing: "Ethical Sourcing",
    ethicalSourcingDesc: "Every ATHAR creation is built with full transparency of materials. We secure certified woods and local clays from regional reserves, and contract with master craftspeople in small family-owned ateliers who hold deep heritage within their disciplines.",
    longevityAging: "Longevity and Aging",
    longevityAgingDesc: "Because we utilize raw, natural, and unlacquered surfaces, our wood, brass, and leather goods will develop unique patinas. Over years of tactile interaction, these materials absorb oils and weather slightly, forming a beautiful organic history unique to your home.",
    noReviews: "No reviews cataloged yet. Be the first collector to provide notes.",
    registerNotes: "Register Collector Notes",
    yourName: "Your Name",
    tactileRating: "Tactile Rating",
    stars5: "5 Stars - Exceptional Structure",
    stars4: "4 Stars - Very Pleasing Texture",
    stars3: "3 Stars - Satisfactory Form",
    stars2: "2 Stars - Minor Architectural Flaw",
    stars1: "1 Star - Displeasing Tactile Quality",
    notesPlaceholder: "Provide detailed feedback on material weight, surface texture, and visual balance...",
    submitNotes: "Submit Notes",
    similarCreations: "Similar Creations",

    // Cart Page
    shoppingBag: "Shopping Bag",
    selectedItems: "Your selected items",
    continueDiscovering: "Continue Discovering",
    orderSummary: "Order Summary",
    itemsSubtotal: "Items Subtotal",
    complimentary: "Complimentary",
    atelierShipping: "Atelier Shipping",
    freeShippingTarget: "Free shipping target",
    addMoreForFree: "add <span class='font-bold'>${amount}</span> more to receive complimentary delivery.",
    estimatedTotal: "Estimated Total",
    proceedCheckout: "Proceed to Checkout",
    registerPromoKey: "Register Promo Key",
    applyBtn: "Apply",
    emptyBag: "Your design bag is empty",
    emptyBagDesc: "You haven't added any physical forms to your collection yet. Visit our collections to find unhurried, handcrafted creations.",
    browseCollections: "Browse Collections",

    // Checkout Page
    secureGateway: "Secure Gateway",
    atelierCheckout: "Atelier Checkout",
    returnBag: "Return to Bag",
    contactRegister: "01 / Contact Register",
    emailAddress: "Email Address",
    shippingDestination: "02 / Shipping Destination",
    firstName: "First Name",
    lastName: "Last Name",
    streetAddress: "Street Address",
    city: "City",
    postalCode: "Postal Code",
    country: "Country",
    securityPayment: "03 / Security Payment (Fake Gate)",
    creditCard: "Credit / Debit Card",
    encryption256: "256-bit encryption",
    cardNumber: "Card Number",
    expiryDate: "Expiration Date",
    cvvCode: "CVV Code",
    batchReview: "Batch Review",
    atelierCourier: "Courier Delivery",
    totalBill: "Total Bill",
    securingPayment: "Securing Payment...",
    completePayment: "Complete Secure Payment",
    vaultProtection: "Vault protection enabled. Fake gateway mock purchase.",

    // Confirmation Page
    registrationSuccess: "Registration Successful",
    batchAcquired: "Batch Acquired",
    successDesc: "Your order has been recorded in the ATHAR register. A micro-batch allotment has been signed and allocated to your name.",
    receiptHeader: "ATHAR REGISTER RECEIPT",
    slowDesignCollective: "Slow Design Collective",
    shipmentRegistered: "Shipment Registered To:",
    notificationDispatch: "Notification Dispatch:",
    emailCourierNote: "Courier dispatch code and batch certificates will be emailed shortly.",
    acquiredItems: "Acquired Batch Items",
    itemDesign: "Item Design",
    qty: "Qty",
    cost: "Acquisition Cost",
    itemsTotal: "Items Total",
    courierDelivery: "Courier Delivery",
    totalDebited: "Total Debited",
    finalRegistryNote: "All ATHAR batch sales represent final signed registry acquisitions. Thank you for supporting unhurried craft.",
    printReceipt: "Print Hardcopy Receipt",
    continueJourney: "Continue Journey"
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    try {
      const savedLang = localStorage.getItem('kalla_lang');
      return savedLang ? savedLang : 'ar'; // Default to Arabic (RTL)
    } catch (e) {
      return 'ar';
    }
  });

  useEffect(() => {
    localStorage.setItem('kalla_lang', language);
    
    // Update HTML direction and classes dynamically
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    
    if (language === 'ar') {
      document.body.classList.add('font-sans-ar');
      document.body.classList.remove('font-sans-en');
    } else {
      document.body.classList.add('font-sans-en');
      document.body.classList.remove('font-sans-ar');
    }
  }, [language]);

  const t = (key) => {
    return translations[language][key] || key;
  };

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'ar' ? 'en' : 'ar'));
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};
