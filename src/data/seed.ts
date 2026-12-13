import type { Shop } from '../lib/types'

// Eight fictional example businesses. They are clearly badged "Demo example"
// in the UI and use placeholder WhatsApp numbers, ready to be replaced by real sellers.
const p = (id: string, nameEn: string, nameAr: string, price: number) => ({ id, nameEn, nameAr, price })

export const SEED_SHOPS: Shop[] = [
  {
    id: 'demo-oasis-gold-dates', demo: true, createdAt: 0, category: 'dates', town: 'liwa',
    nameEn: 'Oasis Gold Date Farm', nameAr: 'مزرعة ذهب الواحة للتمور', whatsapp: '971500000101',
    storyEn: 'Three generations growing Khalas and Lulu dates on the edge of the Liwa sands. Hand-picked, packed at the farm.',
    storyAr: 'ثلاثة أجيال تزرع تمور الخلاص واللولو على أطراف رمال ليوا. تُقطف باليد وتُعبّأ في المزرعة.',
    products: [p('a', 'Khalas dates, 1 kg box', 'تمر خلاص، علبة 1 كغ', 45), p('b', 'Date syrup (dibs), 500 ml', 'دبس التمر، 500 مل', 30), p('c', 'Stuffed dates gift box', 'علبة تمر محشي للهدايا', 85), p('d', 'Farm visit & tasting (per person)', 'زيارة المزرعة والتذوق (للشخص)', 60)],
  },
  {
    id: 'demo-sidr-valley-honey', demo: true, createdAt: 0, category: 'honey', town: 'ghayathi',
    nameEn: 'Sidr Valley Honey', nameAr: 'عسل وادي السدر', whatsapp: '971500000102',
    storyEn: 'A Ghayathi family beekeeping among sidr and samar trees. Raw honey, never heated.',
    storyAr: 'عائلة من غياثي تربي النحل بين أشجار السدر والسمر. عسل خام لم يُسخَّن أبدًا.',
    products: [p('a', 'Sidr honey, 250 g', 'عسل سدر، 250 غ', 120), p('b', 'Samar honey, 500 g', 'عسل سمر، 500 غ', 150), p('c', 'Honeycomb piece', 'قطعة شمع العسل', 90)],
  },
  {
    id: 'demo-umm-saeed-kitchen', demo: true, createdAt: 0, category: 'kitchen', town: 'madinat-zayed',
    nameEn: "Umm Saeed's Kitchen", nameAr: 'مطبخ أم سعيد', whatsapp: '971500000103',
    storyEn: 'Home cooking from Madinat Zayed: the luqaimat and machboos our family serves at every gathering.',
    storyAr: 'طبخ بيتي من مدينة زايد: اللقيمات والمكبوس الذي تقدمه عائلتنا في كل مناسبة.',
    products: [p('a', 'Luqaimat with date syrup (box of 20)', 'لقيمات بالدبس (20 حبة)', 35), p('b', 'Chicken machboos tray (serves 4)', 'صينية مكبوس دجاج (4 أشخاص)', 120), p('c', 'Balaleet breakfast for two', 'فطور بلاليط لشخصين', 40), p('d', 'Chebab pancakes (box of 10)', 'خبز الجباب (10 حبات)', 30)],
  },
  {
    id: 'demo-talli-threads', demo: true, createdAt: 0, category: 'crafts', town: 'sila',
    nameEn: 'Talli Threads', nameAr: 'خيوط التلي', whatsapp: '971500000104',
    storyEn: 'Sila women keeping talli embroidery and sadu weaving alive, one piece at a time.',
    storyAr: 'نساء من السلع يحافظن على تطريز التلي ونسج السدو، قطعة بعد قطعة.',
    products: [p('a', 'Talli bracelet', 'سوار تلي', 55), p('b', 'Sadu cushion cover', 'غطاء وسادة سدو', 140), p('c', 'Khoos palm-frond basket', 'سلة خوص', 75)],
  },
  {
    id: 'demo-liwa-stars-guides', demo: true, createdAt: 0, category: 'guides', town: 'liwa',
    nameEn: 'Liwa Stars Youth Guides', nameAr: 'مرشدو نجوم ليوا', whatsapp: '971500000105',
    storyEn: 'Young Liwa locals who know every dune. Stargazing, sunrise walks and desert stories.',
    storyAr: 'شباب من ليوا يعرفون كل كثيب. مراقبة النجوم ومشي الشروق وحكايات الصحراء.',
    products: [p('a', 'Desert stargazing evening (per person)', 'أمسية مراقبة النجوم (للشخص)', 150), p('b', 'Sunrise dune walk (per person)', 'مشي الشروق في الكثبان (للشخص)', 90), p('c', 'Family desert picnic (up to 6)', 'نزهة عائلية في الصحراء (حتى 6)', 400)],
  },
  {
    id: 'demo-mirfa-mangrove-paddles', demo: true, createdAt: 0, category: 'guides', town: 'mirfa',
    nameEn: 'Mirfa Mangrove Paddles', nameAr: 'تجديف قرم المرفأ', whatsapp: '971500000106',
    storyEn: 'Calm-water kayak trips along the Mirfa coast, led by local youth trained in water safety.',
    storyAr: 'رحلات كاياك في المياه الهادئة على ساحل المرفأ، يقودها شباب محليون مدرَّبون على السلامة المائية.',
    products: [p('a', 'Mangrove kayak trip, 2 h (per person)', 'رحلة كاياك في القرم، ساعتان (للشخص)', 120), p('b', 'Sunset beach picnic set', 'نزهة الغروب على الشاطئ', 180), p('c', 'Kids paddle lesson', 'درس تجديف للأطفال', 70)],
  },
  {
    id: 'demo-dalma-pearl-crafts', demo: true, createdAt: 0, category: 'crafts', town: 'dalma',
    nameEn: 'Dalma Pearl Crafts', nameAr: 'حِرف لؤلؤ دلما', whatsapp: '971500000107',
    storyEn: "Inspired by Dalma Island's pearling past: handmade jewellery and island heritage walks.",
    storyAr: 'مستوحاة من ماضي الغوص على اللؤلؤ في جزيرة دلما: مجوهرات يدوية وجولات تراثية في الجزيرة.',
    products: [p('a', 'Pearl-style pendant', 'قلادة بطابع اللؤلؤ', 95), p('b', 'Palm-frond serving tray', 'صينية من سعف النخيل', 65), p('c', 'Island heritage walk (per person)', 'جولة تراثية في الجزيرة (للشخص)', 80)],
  },
  {
    id: 'demo-dhafra-spice-house', demo: true, createdAt: 0, category: 'honey', town: 'madinat-zayed',
    nameEn: 'Al Dhafra Spice House', nameAr: 'بيت بهارات الظفرة', whatsapp: '971500000108',
    storyEn: 'Family bezar blends, dried loomi and karak tea mixes, ground fresh each week.',
    storyAr: 'خلطات البزار العائلية واللومي المجفف وخلطات شاي الكرك، تُطحن طازجة كل أسبوع.',
    products: [p('a', 'Emirati bezar spice mix, 250 g', 'بزار إماراتي، 250 غ', 28), p('b', 'Dried loomi (black lime), 200 g', 'لومي مجفف، 200 غ', 22), p('c', 'Karak tea mix, 300 g', 'خلطة شاي كرك، 300 غ', 32), p('d', 'Gift trio', 'مجموعة هدايا ثلاثية', 75)],
  },
]
