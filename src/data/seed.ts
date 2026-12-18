import type { Shop } from '../lib/types'

// Eight simulated example businesses in real Al Dhafra towns. They are clearly badged
// "Demo" in the UI and use placeholder WhatsApp numbers, ready to be replaced by real sellers.
// Photos are bundled (src/assets/photos, credits in PHOTO-CREDITS.md).
const p = (id: string, nameEn: string, nameAr: string, price: number, photo: string) => ({ id, nameEn, nameAr, price, photo })

export const SEED_SHOPS: Shop[] = [
  {
    id: 'demo-oasis-gold-dates', demo: true, createdAt: 0, category: 'dates', town: 'liwa',
    nameEn: 'Oasis Gold Date Farm', nameAr: 'مزرعة ذهب الواحة للتمور', whatsapp: '971500000101',
    storyEn: 'Three generations growing Khalas and Lulu dates on the edge of the Liwa sands. Hand-picked, packed at the farm.',
    storyAr: 'ثلاثة أجيال تزرع تمور الخلاص واللولو على أطراف رمال ليوا. تُقطف باليد وتُعبّأ في المزرعة.',
    products: [p('a', 'Khalas dates, 1 kg box', 'تمر خلاص، علبة 1 كغ', 45, 'dates-khalas'), p('b', 'Fresh Lulu dates, 1 kg', 'تمر لولو طازج، 1 كغ', 38, 'dates-bowl'), p('c', 'Stuffed dates gift box', 'علبة تمر محشي للهدايا', 85, 'dates-stuffed'), p('d', 'Farm visit & tasting (per person)', 'زيارة المزرعة والتذوق (للشخص)', 60, 'dates-liwa-festival')],
  },
  {
    id: 'demo-sidr-valley-honey', demo: true, createdAt: 0, category: 'honey', town: 'ghayathi',
    nameEn: 'Sidr Valley Honey', nameAr: 'عسل وادي السدر', whatsapp: '971500000102',
    storyEn: 'A Ghayathi family beekeeping among sidr and samar trees. Raw honey, never heated.',
    storyAr: 'عائلة من غياثي تربي النحل بين أشجار السدر والسمر. عسل خام لم يُسخَّن أبدًا.',
    products: [p('a', 'Sidr honey, 250 g', 'عسل سدر، 250 غ', 120, 'honey-spoon'), p('b', 'Samar honey, 500 g', 'عسل سمر، 500 غ', 150, 'honey-dripping'), p('c', 'Honeycomb piece', 'قطعة شمع العسل', 90, 'honey-comb')],
  },
  {
    id: 'demo-umm-saeed-kitchen', demo: true, createdAt: 0, category: 'kitchen', town: 'madinat-zayed',
    nameEn: "Umm Saeed's Kitchen", nameAr: 'مطبخ أم سعيد', whatsapp: '971500000103',
    storyEn: 'Home cooking from Madinat Zayed: the luqaimat, machboos and balaleet our family serves at every gathering.',
    storyAr: 'طبخ بيتي من مدينة زايد: اللقيمات والمكبوس والبلاليط التي تقدمها عائلتنا في كل مناسبة.',
    products: [p('a', 'Luqaimat with date syrup (box of 20)', 'لقيمات بالدبس (20 حبة)', 35, 'kitchen-luqaimat'), p('b', 'Chicken machboos tray (serves 4)', 'صينية مكبوس دجاج (4 أشخاص)', 120, 'kitchen-machboos'), p('c', 'Balaleet breakfast for two', 'فطور بلاليط لشخصين', 40, 'kitchen-balaleet'), p('d', 'Sweet balaleet party tray', 'صينية بلاليط للمناسبات', 90, 'kitchen-balaleet-tray')],
  },
  {
    id: 'demo-talli-threads', demo: true, createdAt: 0, category: 'crafts', town: 'sila',
    nameEn: 'Talli Threads', nameAr: 'خيوط التلي', whatsapp: '971500000104',
    storyEn: 'Sila women keeping sadu weaving and talli embroidery alive, one piece at a time.',
    storyAr: 'نساء من السلع يحافظن على نسج السدو وتطريز التلي، قطعة بعد قطعة.',
    products: [p('a', 'Hand-woven sadu strip, 1 m', 'شريط سدو منسوج يدويًا، 1 م', 110, 'crafts-sadu-textile'), p('b', 'Sadu cushion cover', 'غطاء وسادة سدو', 140, 'crafts-sadu-majlis'), p('c', 'Khoos palm-frond basket', 'سلة خوص', 75, 'crafts-woven-basket')],
  },
  {
    id: 'demo-liwa-stars-guides', demo: true, createdAt: 0, category: 'guides', town: 'liwa',
    nameEn: 'Liwa Stars Youth Guides', nameAr: 'مرشدو نجوم ليوا', whatsapp: '971500000105',
    storyEn: 'Young Liwa locals who know every dune. Stargazing, sunrise walks and desert stories.',
    storyAr: 'شباب من ليوا يعرفون كل كثيب. مراقبة النجوم ومشي الشروق وحكايات الصحراء.',
    products: [p('a', 'Desert stargazing evening (per person)', 'أمسية مراقبة النجوم (للشخص)', 150, 'desert-stars'), p('b', 'Sunrise dune walk (per person)', 'مشي الشروق في الكثبان (للشخص)', 90, 'desert-moreeb'), p('c', 'Family desert picnic (up to 6)', 'نزهة عائلية في الصحراء (حتى 6)', 400, 'desert-liwa-sunset')],
  },
  {
    id: 'demo-mirfa-mangrove-paddles', demo: true, createdAt: 0, category: 'guides', town: 'mirfa',
    nameEn: 'Mirfa Mangrove Paddles', nameAr: 'تجديف قرم المرفأ', whatsapp: '971500000106',
    storyEn: 'Calm-water kayak trips along the Mirfa coast, led by local youth trained in water safety.',
    storyAr: 'رحلات كاياك في المياه الهادئة على ساحل المرفأ، يقودها شباب محليون مدرَّبون على السلامة المائية.',
    products: [p('a', 'Mangrove kayak trip, 2 h (per person)', 'رحلة كاياك في القرم، ساعتان (للشخص)', 120, 'coast-mangrove-kayak'), p('b', 'Sunset beach picnic set', 'نزهة الغروب على الشاطئ', 180, 'coast-kayak-dawn'), p('c', 'Kids paddle lesson', 'درس تجديف للأطفال', 70, 'coast-mangrove-kayak')],
  },
  {
    id: 'demo-dalma-pearl-crafts', demo: true, createdAt: 0, category: 'crafts', town: 'dalma',
    nameEn: 'Dalma Pearl Crafts', nameAr: 'حِرف لؤلؤ دلما', whatsapp: '971500000107',
    storyEn: "Inspired by Dalma Island's pearling past: handmade jewellery and island heritage walks.",
    storyAr: 'مستوحاة من ماضي الغوص على اللؤلؤ في جزيرة دلما: مجوهرات يدوية وجولات تراثية في الجزيرة.',
    products: [p('a', 'Island heritage walk (per person)', 'جولة تراثية في الجزيرة (للشخص)', 80, 'island-dalma-dhow'), p('b', 'Pearl-style pendant', 'قلادة بطابع اللؤلؤ', 95, 'crafts-pearl-oyster'), p('c', 'Palm-frond serving tray', 'صينية من سعف النخيل', 65, 'crafts-palm-basket')],
  },
  {
    id: 'demo-dhafra-spice-house', demo: true, createdAt: 0, category: 'honey', town: 'madinat-zayed',
    nameEn: 'Al Dhafra Spice House', nameAr: 'بيت بهارات الظفرة', whatsapp: '971500000108',
    storyEn: 'Family bezar blends, dried loomi and karak tea mixes, ground fresh each week.',
    storyAr: 'خلطات البزار العائلية واللومي المجفف وخلطات شاي الكرك، تُطحن طازجة كل أسبوع.',
    products: [p('a', 'Emirati bezar spice mix, 250 g', 'بزار إماراتي، 250 غ', 28, 'spice-souq'), p('b', 'Dried loomi (black lime), 200 g', 'لومي مجفف، 200 غ', 22, 'spice-loomi'), p('c', 'Karak tea mix, 300 g', 'خلطة شاي كرك، 300 غ', 32, 'kitchen-karak'), p('d', 'Gift trio', 'مجموعة هدايا ثلاثية', 75, 'spice-dried-lime')],
  },
]
