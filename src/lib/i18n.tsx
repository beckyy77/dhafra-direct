import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Category, Lang, Town } from './types'

const en = {
  appName: 'Dhafra Direct',
  tagline: 'Keep the festival in Al Dhafra all year.',
  navHome: 'Home', navCreate: 'Sell', navDirectory: 'Directory', navPlan: 'Plan', navImpact: 'Impact',
  langToggle: 'العربية',
  demoBadge: 'Demo example',
  demoNote: 'Seeded seller profiles are a simulation using real Al Dhafra towns and coordinates; any shop created in the Sell tab is live and shareable.',
  demoPill: 'Demo',
  openMaps: 'Open in Google Maps',
  heroTitle: 'Turn one festival visit into a customer for life.',
  heroBody: 'Al Dhafra families, farms and young guides make a free mini-shop in 60 seconds, print a QR stall card, and take repeat orders on WhatsApp long after the visitors go home.',
  heroSell: 'Create my mini-shop', heroBrowse: 'Browse local sellers',
  homeHow: 'How it works',
  step1T: 'Make a mini-shop', step1B: 'Name, town, story, up to 8 products with AED prices. Done in a minute.',
  step2T: 'Print the QR stall card', step2B: 'Put it on your stall at Liwa Festival or the date market.',
  step3T: 'Visitors reorder all year', step3B: 'One scan, and they can order again on WhatsApp from anywhere in the UAE.',
  homePlanT: 'Come back off-season', homePlanB: 'A weekend planner sends visitors back to Al Dhafra in the quiet months, straight to local hosts.',
  homeImpactT: 'Why it works', homeImpactB: 'See who gains and estimate the value kept in Al Dhafra.',
  // create
  createTitle: 'Your 60-second mini-shop',
  createIntro: 'Free. No app, no account. Your customers order on WhatsApp.',
  fNameEn: 'Business name (English)', fNameAr: 'Business name (Arabic)',
  fCategory: 'Category', fTown: 'Town', fStoryEn: 'Your story (English)', fStoryAr: 'Your story (Arabic, optional)',
  fStoryHint: 'One or two lines: who you are and what makes it special.',
  fWhatsapp: 'Your own WhatsApp number (customer orders arrive here)', fWhatsappHint: 'UAE mobile, e.g. 050 123 4567',
  fProducts: 'Products & experiences', fProductEn: 'Name (English)', fProductAr: 'Name (Arabic)', fPrice: 'Price (AED)',
  fPhoto: 'Photo', fUseSample: 'Using sample photo', fUpload: 'Upload photo', fRemovePhoto: 'Use sample photo',
  addProduct: 'Add another (max 8)',
  errQrTooBig: 'Your shop now has too much text to fit in one easy-to-scan QR code. Shorten your story or product names, or list fewer products.',
  productTip: 'Tip: list your full range. Shops with 4 or more products look more complete to customers.', removeProduct: 'Remove',
  fillExample: 'Fill with an example',
  createSubmit: 'Create my mini-shop & QR',
  errRequired: 'Please fill in the business name, WhatsApp number and at least one product with a price.',
  errWhatsapp: 'Please enter a valid UAE mobile number (e.g. 050 123 4567).',
  createdTitle: 'Your mini-shop is ready!',
  createdBody: 'It is saved on this phone. Print the stall card or share your link: anyone who scans or opens it sees your shop and orders straight to your WhatsApp.',
  // shop
  viewShop: 'Open mini-shop', stallCard: 'Stall card & QR', downloadPng: 'Download PNG', copyLink: 'Copy shop link', copied: 'Copied!',
  shareShop: 'Share', qrTarget: 'QR opens', qrToShop: 'Mini-shop page', qrToWa: 'WhatsApp chat',
  scanToReorder: 'Scan to reorder on WhatsApp',
  favourite: 'Save', favourited: 'Saved',
  qty: 'Qty', total: 'Total', orderWa: 'Order via WhatsApp', pickItems: 'Pick items to order',
  orderGreeting: 'Hello {shop}! I found you on Dhafra Direct and would like to order:',
  orderTotal: 'Total', orderThanks: 'Thank you!', orderEach: 'each', demoOrderNote: 'Demo shop: WhatsApp will ask who to send to, so you can try the order on yourself.',
  installTitle: 'Keep your shop one tap away', installBody: 'Add Dhafra Direct to your home screen to open it like an app. Keep your shop link too: opening it brings your shop back on any phone.', installBtn: 'Add to home screen', installIos: 'On iPhone: tap the Share button, then "Add to Home Screen".', installDone: 'Added! Look for the Dhafra Direct icon on your home screen.',
  aboutSeller: 'Our story', backToDirectory: 'All sellers',
  sharedImported: 'This shop was shared with you and is now in your directory.',
  notFound: 'Shop not found. It may have been created on another device; ask the seller for their link.',
  myShop: 'Your shop',
  sellerView: 'Seller view: this is your shop as customers see it. When a customer orders, the message arrives on your WhatsApp:',
  deleteShop: 'Delete shop', confirmDelete: 'Delete this mini-shop from this device?',
  // directory
  dirTitle: 'Beyond Liwa', dirIntro: 'Local Al Dhafra sellers and hosts. Order direct on WhatsApp, all year round.',
  search: 'Search dates, honey, tours…', allCategories: 'All', allTowns: 'All towns',
  favOnly: 'Saved only', noResults: 'No sellers match. Try another filter.',
  items: '{n} items', from: 'from',
  // planner
  planTitle: 'Off-season weekend planner',
  planIntro: 'Al Dhafra is more than the festival. Build a trip for the quiet months, with local hosts at every stop.',
  duration: 'How long?', d1: '1-Day Escape', d2: '2-Day Weekend',
  vibe: 'What vibe?', vDesert: 'Desert & Stargazing', vFarms: 'Farms & Local Food', vCoast: 'Coast & Mangroves', vCulture: 'Culture & Forts',
  group: 'Who is coming?', gSolo: 'Solo', gFriends: 'Friends', gFamily: 'Family',
  day: 'Day {n}', localHosts: 'Local hosts at this stop', book: 'Book / order', noHosts: 'No local host here yet. Be the first!',
  becomeHost: 'Sell here',
  summerTip: 'Visiting May–September? Do outdoor stops before 9am and after 5pm, and carry plenty of water.',
  supportsHosts: 'This trip supports {n} local Al Dhafra hosts.',
  bookGreeting: 'Hello {shop}! I am planning an Al Dhafra trip ({plan}) and would like to book/order:',
  // impact
  impactTitle: 'Why it works',
  impactIntro: 'Most festival spending leaves with the visitors. Dhafra Direct turns a one-time sale into a repeat customer, with nothing to install and nothing to pay.',
  whoGains: 'Who in Al Dhafra gains',
  gain1T: 'Farm families & date growers', gain1B: 'Sell dates, syrup and farm visits directly all year, not only in festival weeks.',
  gain2T: 'Home kitchens & crafts women', gain2B: 'A professional-looking shop and stall card with no website costs and no commission.',
  gain3T: 'Young local guides', gain3B: 'Get booked for stargazing, dune walks and island trips by visitors planning off-season weekends.',
  gain4T: 'Al Dhafra towns', gain4B: 'Visitors come back in quiet months and spend in Liwa, Madinat Zayed, Mirfa, Ghayathi, Dalma and Sila.',
  funnelTitle: 'From one scan to a year of orders',
  funnel1: 'Festival visit', funnel1B: 'Visitor buys at a stall',
  funnel2: '10-second scan', funnel2B: 'QR saves the seller on their phone',
  funnel3: 'Reorder at home', funnel3B: 'WhatsApp order, delivered or picked up',
  funnel4: 'Come back', funnel4B: 'Weekend planner brings them back off-season',
  calcTitle: 'Local Value Kept in Al Dhafra',
  calcStalls: 'Local stalls using Dhafra Direct', calcOrders: 'Repeat orders per stall, per year', calcAvg: 'Average order (AED)',
  calcResult: 'Extra yearly income kept in Al Dhafra', calcPerStall: 'Per seller, per month', calcIncomes: 'Equal to {n} full-time incomes of AED 5,000/month',
  calcNote: 'Illustrative estimate from your inputs, not a forecast.',
  proofTitle: 'Proof it works today',
  statShops: 'Sellers listed', statReal: 'Real shops created', statMine: 'Made on this device',
  proof1: 'Works on any phone with no app: everything runs in the browser.',
  proof2: 'No backend, no fees: shops live in the link and on the device.',
  proof3: 'Real QR codes and real WhatsApp messages with AED totals.',
  proof4: 'Bilingual English/Arabic with full right-to-left layout.',
  proof5: 'Open source (MIT), so any Al Dhafra group can run it.',
  footer: 'Built for the Tatweer Hackathon, Al Dhafra. Open source under the MIT licence.',
}

type Dict = typeof en
const ar: Dict = {
  appName: 'ظفرة دايركت',
  tagline: 'لنبقِ روح المهرجان في الظفرة طوال العام.',
  navHome: 'الرئيسية', navCreate: 'بِع', navDirectory: 'الدليل', navPlan: 'خطّط', navImpact: 'الأثر',
  langToggle: 'English',
  demoBadge: 'مثال تجريبي',
  demoNote: 'ملفات البائعين التجريبية محاكاة تستخدم مدن الظفرة وإحداثياتها الحقيقية؛ وأي متجر يُنشأ من تبويب «بِع» حقيقي ويمكن مشاركته.',
  demoPill: 'تجريبي',
  openMaps: 'افتح في خرائط Google',
  heroTitle: 'حوّل زيارة واحدة للمهرجان إلى زبون دائم.',
  heroBody: 'تنشئ عائلات الظفرة ومزارعها وشبابها المرشدون متجرًا صغيرًا مجانيًا في 60 ثانية، ويطبعون بطاقة رمز QR للبسطة، ويستقبلون الطلبات المتكررة عبر واتساب بعد عودة الزوار إلى بيوتهم.',
  heroSell: 'أنشئ متجري', heroBrowse: 'تصفّح البائعين المحليين',
  homeHow: 'كيف يعمل',
  step1T: 'أنشئ متجرًا صغيرًا', step1B: 'الاسم والمدينة والقصة وحتى 8 منتجات بأسعارها بالدرهم. في دقيقة واحدة.',
  step2T: 'اطبع بطاقة QR', step2B: 'ضعها على بسطتك في مهرجان ليوا أو سوق التمور.',
  step3T: 'الزوار يطلبون طوال العام', step3B: 'مسحة واحدة، ويمكنهم الطلب مجددًا عبر واتساب من أي مكان في الإمارات.',
  homePlanT: 'عُد خارج الموسم', homePlanB: 'مخطط عطلة نهاية الأسبوع يعيد الزوار إلى الظفرة في الأشهر الهادئة مباشرة إلى المضيفين المحليين.',
  homeImpactT: 'لماذا ينجح', homeImpactB: 'اعرف من يستفيد، وقدّر القيمة التي تبقى في الظفرة.',
  createTitle: 'متجرك الصغير في 60 ثانية',
  createIntro: 'مجاني. بلا تطبيق ولا حساب. زبائنك يطلبون عبر واتساب.',
  fNameEn: 'اسم النشاط (بالإنجليزية)', fNameAr: 'اسم النشاط (بالعربية)',
  fCategory: 'الفئة', fTown: 'المدينة', fStoryEn: 'قصتك (بالإنجليزية)', fStoryAr: 'قصتك (بالعربية، اختياري)',
  fStoryHint: 'سطر أو سطران: من أنت وما الذي يميزك.',
  fWhatsapp: 'رقم واتساب الخاص بك (تصلك طلبات الزبائن عليه)', fWhatsappHint: 'رقم إماراتي، مثل 050 123 4567',
  fProducts: 'المنتجات والتجارب', fProductEn: 'الاسم (بالإنجليزية)', fProductAr: 'الاسم (بالعربية)', fPrice: 'السعر (درهم)',
  fPhoto: 'صورة', fUseSample: 'صورة توضيحية', fUpload: 'ارفع صورة', fRemovePhoto: 'استخدم الصورة التوضيحية',
  addProduct: 'أضف منتجًا (حتى 8)',
  errQrTooBig: 'أصبح في متجرك نص أكثر من أن يتسع له رمز QR سهل المسح. اختصر القصة أو أسماء المنتجات، أو اعرض منتجات أقل.',
  productTip: 'نصيحة: اعرض كل منتجاتك. المتاجر التي فيها 4 منتجات أو أكثر تبدو أكمل للزبائن.', removeProduct: 'حذف',
  fillExample: 'املأ بمثال',
  createSubmit: 'أنشئ متجري ورمز QR',
  errRequired: 'يرجى إدخال اسم النشاط ورقم واتساب ومنتج واحد على الأقل بسعره.',
  errWhatsapp: 'يرجى إدخال رقم جوال إماراتي صحيح (مثل 050 123 4567).',
  createdTitle: 'متجرك الصغير جاهز!',
  createdBody: 'متجرك محفوظ على هذا الهاتف. اطبع بطاقة البسطة أو شارك رابطك: كل من يمسح الرمز أو يفتح الرابط يرى متجرك ويطلب مباشرة على واتساب.',
  viewShop: 'افتح المتجر', stallCard: 'بطاقة البسطة و QR', downloadPng: 'تنزيل PNG', copyLink: 'انسخ رابط المتجر', copied: 'تم النسخ!',
  shareShop: 'مشاركة', qrTarget: 'يفتح الرمز', qrToShop: 'صفحة المتجر', qrToWa: 'محادثة واتساب',
  scanToReorder: 'امسح للطلب مجددًا عبر واتساب',
  favourite: 'احفظ', favourited: 'محفوظ',
  qty: 'الكمية', total: 'المجموع', orderWa: 'اطلب عبر واتساب', pickItems: 'اختر ما تريد طلبه',
  orderGreeting: 'مرحبًا {shop}! وجدتكم على ظفرة دايركت وأود أن أطلب:',
  orderTotal: 'المجموع', orderThanks: 'شكرًا لكم!', orderEach: 'للواحدة', demoOrderNote: 'متجر تجريبي: سيسألك واتساب لمن ترسل، لتجرّب الطلب على نفسك.',
  installTitle: 'متجرك على بُعد لمسة واحدة', installBody: 'أضف ظفرة دايركت إلى الشاشة الرئيسية ليفتح مثل التطبيق. واحتفظ برابط متجرك أيضًا: فتحه يعيد متجرك على أي هاتف.', installBtn: 'أضف إلى الشاشة الرئيسية', installIos: 'على الآيفون: اضغط زر المشاركة، ثم "إضافة إلى الشاشة الرئيسية".', installDone: 'تمت الإضافة! ابحث عن أيقونة ظفرة دايركت في الشاشة الرئيسية.',
  aboutSeller: 'قصتنا', backToDirectory: 'كل البائعين',
  sharedImported: 'تمت مشاركة هذا المتجر معك وأصبح الآن في دليلك.',
  notFound: 'لم يتم العثور على المتجر. ربما أُنشئ على جهاز آخر؛ اطلب الرابط من البائع.',
  myShop: 'متجرك',
  sellerView: 'عرض البائع: هكذا يرى الزبائن متجرك. عندما يطلب زبون، تصلك الرسالة على واتساب:',
  deleteShop: 'حذف المتجر', confirmDelete: 'حذف هذا المتجر من هذا الجهاز؟',
  dirTitle: 'ما بعد ليوا', dirIntro: 'بائعون ومضيفون محليون من الظفرة. اطلب مباشرة عبر واتساب طوال العام.',
  search: 'ابحث عن تمور، عسل، جولات…', allCategories: 'الكل', allTowns: 'كل المدن',
  favOnly: 'المحفوظ فقط', noResults: 'لا يوجد بائعون مطابقون. جرّب تصفية أخرى.',
  items: '{n} منتجات', from: 'من',
  planTitle: 'مخطط عطلة خارج الموسم',
  planIntro: 'الظفرة أكثر من مهرجان. خطّط رحلة للأشهر الهادئة مع مضيفين محليين في كل محطة.',
  duration: 'كم المدة؟', d1: 'رحلة يوم واحد', d2: 'عطلة يومين',
  vibe: 'ما الأجواء؟', vDesert: 'الصحراء والنجوم', vFarms: 'المزارع والطعام المحلي', vCoast: 'الساحل والقرم', vCulture: 'الثقافة والحصون',
  group: 'من القادم؟', gSolo: 'بمفردي', gFriends: 'أصدقاء', gFamily: 'عائلة',
  day: 'اليوم {n}', localHosts: 'مضيفون محليون في هذه المحطة', book: 'احجز / اطلب', noHosts: 'لا يوجد مضيف محلي هنا بعد. كن الأول!',
  becomeHost: 'بِع هنا',
  summerTip: 'تزور بين مايو وسبتمبر؟ اجعل الأنشطة الخارجية قبل 9 صباحًا وبعد 5 مساءً، واحمل الكثير من الماء.',
  supportsHosts: 'هذه الرحلة تدعم {n} من المضيفين المحليين في الظفرة.',
  bookGreeting: 'مرحبًا {shop}! أخطط لرحلة إلى الظفرة ({plan}) وأود أن أحجز/أطلب:',
  impactTitle: 'لماذا ينجح',
  impactIntro: 'معظم إنفاق المهرجان يغادر مع الزوار. ظفرة دايركت يحوّل البيعة الواحدة إلى زبون متكرر، بلا تثبيت ولا تكلفة.',
  whoGains: 'من يستفيد في الظفرة',
  gain1T: 'عائلات المزارع ومنتجو التمور', gain1B: 'بيع التمور والدبس وزيارات المزارع مباشرة طوال العام، لا في أسابيع المهرجان فقط.',
  gain2T: 'المطابخ المنزلية والحرفيات', gain2B: 'متجر وبطاقة بسطة بمظهر احترافي بلا تكاليف موقع ولا عمولة.',
  gain3T: 'الشباب المرشدون المحليون', gain3B: 'حجوزات لمراقبة النجوم والمشي في الكثبان ورحلات الجزر من زوار يخططون لعطلات خارج الموسم.',
  gain4T: 'مدن الظفرة', gain4B: 'يعود الزوار في الأشهر الهادئة وينفقون في ليوا ومدينة زايد والمرفأ وغياثي ودلما والسلع.',
  funnelTitle: 'من مسحة واحدة إلى عام من الطلبات',
  funnel1: 'زيارة المهرجان', funnel1B: 'الزائر يشتري من بسطة',
  funnel2: 'مسحة في 10 ثوانٍ', funnel2B: 'الرمز يحفظ البائع في هاتفه',
  funnel3: 'طلب من البيت', funnel3B: 'طلب عبر واتساب، توصيل أو استلام',
  funnel4: 'العودة', funnel4B: 'المخطط يعيدهم خارج الموسم',
  calcTitle: 'القيمة المحلية الباقية في الظفرة',
  calcStalls: 'عدد البسطات المحلية المستخدمة', calcOrders: 'الطلبات المتكررة لكل بسطة سنويًا', calcAvg: 'متوسط الطلب (درهم)',
  calcResult: 'دخل سنوي إضافي يبقى في الظفرة', calcPerStall: 'لكل بائع شهريًا', calcIncomes: 'يعادل {n} دخلًا بدوام كامل بقيمة 5,000 درهم شهريًا',
  calcNote: 'تقدير توضيحي من مدخلاتك، وليس توقعًا.',
  proofTitle: 'دليل أنه يعمل اليوم',
  statShops: 'بائعون في الدليل', statReal: 'متاجر حقيقية أُنشئت', statMine: 'أُنشئت على هذا الجهاز',
  proof1: 'يعمل على أي هاتف بلا تطبيق: كل شيء في المتصفح.',
  proof2: 'بلا خادم ولا رسوم: المتجر محفوظ في الرابط وعلى الجهاز.',
  proof3: 'رموز QR حقيقية ورسائل واتساب حقيقية بالمجموع بالدرهم.',
  proof4: 'ثنائي اللغة مع اتجاه كامل من اليمين إلى اليسار.',
  proof5: 'مفتوح المصدر (MIT)، يمكن لأي جهة في الظفرة تشغيله.',
  footer: 'صُنع لهاكاثون تطوير، الظفرة. مفتوح المصدر بترخيص MIT.',
}

export const CATEGORY_LABEL: Record<Category, { en: string; ar: string; emoji: string }> = {
  dates: { en: 'Dates & Farms', ar: 'التمور والمزارع', emoji: '🌴' },
  honey: { en: 'Honey & Spices', ar: 'العسل والبهارات', emoji: '🍯' },
  kitchen: { en: 'Home Kitchens', ar: 'المطابخ المنزلية', emoji: '🍲' },
  crafts: { en: 'Crafts & Heritage', ar: 'الحرف والتراث', emoji: '🧵' },
  guides: { en: 'Youth Guides & Experiences', ar: 'مرشدون شباب وتجارب', emoji: '🧭' },
}

export const TOWN_LABEL: Record<Town, { en: string; ar: string }> = {
  liwa: { en: 'Liwa', ar: 'ليوا' },
  'madinat-zayed': { en: 'Madinat Zayed', ar: 'مدينة زايد' },
  mirfa: { en: 'Mirfa', ar: 'المرفأ' },
  ghayathi: { en: 'Ghayathi', ar: 'غياثي' },
  dalma: { en: 'Dalma Island', ar: 'جزيرة دلما' },
  sila: { en: 'Sila', ar: 'السلع' },
}

export type TKey = keyof Dict
const DICTS: Record<Lang, Dict> = { en, ar }

interface Ctx {
  lang: Lang
  setLang: (l: Lang) => void
  t: (k: TKey, vars?: Record<string, string | number>) => string
  /** Pick the English or Arabic variant, falling back to the other if empty */
  pick: (enText: string, arText: string) => string
}
const I18n = createContext<Ctx | null>(null)

function load(): Lang {
  try { return localStorage.getItem('dd.lang') === 'ar' ? 'ar' : 'en' } catch { return 'en' }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(load)
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try { localStorage.setItem('dd.lang', lang) } catch { /* private mode */ }
  }, [lang])
  const t: Ctx['t'] = (k, vars) => {
    let s = DICTS[lang][k] ?? en[k]
    if (vars) for (const [key, v] of Object.entries(vars)) s = s.replaceAll(`{${key}}`, String(v))
    return s
  }
  const pick: Ctx['pick'] = (e, a) => (lang === 'ar' ? a || e : e || a)
  return <I18n.Provider value={{ lang, setLang, t, pick }}>{children}</I18n.Provider>
}

export function useI18n() {
  const c = useContext(I18n)
  if (!c) throw new Error('useI18n outside provider')
  return c
}
