import type { Category, Town } from '../lib/types'
import type { PlaceId } from './places'

export type Vibe = 'desert' | 'farms' | 'coast' | 'culture'
export type DayTheme = Vibe | 'island'
export type Group = 'solo' | 'friends' | 'family'

export interface Stop {
  time: string
  icon: string
  titleEn: string; titleAr: string
  descEn: string; descAr: string
  /** Hosts from the directory are matched by category and town */
  hostCats: Category[]
  hostTowns: Town[]
  /** Real location for the "Open in Google Maps" link */
  place: PlaceId
  /** Optional bundled photo (src/assets/photos) */
  photo?: string
}

const s = (time: string, icon: string, titleEn: string, titleAr: string, descEn: string, descAr: string, hostCats: Category[], hostTowns: Town[], place: PlaceId, photo?: string): Stop =>
  ({ time, icon, titleEn, titleAr, descEn, descAr, hostCats, hostTowns, place, photo })

export const DAYS: Record<DayTheme, { baseEn: string; baseAr: string; stops: Stop[] }> = {
  desert: {
    baseEn: 'Liwa & the Empty Quarter edge', baseAr: 'ليوا وأطراف الربع الخالي',
    stops: [
      s('06:00', '🌅', 'Sunrise at Moreeb Dune', 'الشروق عند تل مرعب', 'One of the tallest dunes in the UAE, home of the Liwa Festival. Quiet and golden outside festival season.', 'من أعلى الكثبان في الإمارات وموطن مهرجان ليوا. هادئ وذهبي خارج موسم المهرجان.', ['guides'], ['liwa'], 'moreeb', 'desert-moreeb'),
      s('09:30', '☕', 'Emirati breakfast', 'فطور إماراتي', 'Balaleet, chebab and karak from a local home kitchen.', 'بلاليط وجباب وكرك من مطبخ منزلي محلي.', ['kitchen'], ['liwa', 'madinat-zayed'], 'liwa'),
      s('11:00', '🌴', 'Liwa Oasis farm drive', 'جولة مزارع واحة ليوا', 'Follow the crescent of date farms between the dunes and stop to buy straight from the growers.', 'اتبع هلال مزارع النخيل بين الكثبان وتوقف للشراء مباشرة من المزارعين.', ['dates'], ['liwa'], 'liwa', 'desert-liwa-camels'),
      s('16:30', '🧺', 'Desert sunset picnic', 'نزهة الغروب في الصحراء', 'A local host sets up a picnic on the dunes on the road toward Qasr Al Sarab as the sand turns red.', 'مضيف محلي يجهّز نزهة على الكثبان في الطريق إلى قصر السراب بينما تحمرّ الرمال.', ['guides'], ['liwa'], 'qasr-al-sarab', 'desert-liwa-sunset'),
      s('19:30', '✨', 'Stargazing in the Liwa desert', 'مراقبة النجوم في صحراء ليوا', 'Dark skies away from town lights. Young local guides bring stories of the stars used by desert travellers.', 'سماء مظلمة بعيدًا عن أضواء المدينة. يروي المرشدون الشباب حكايات النجوم التي اهتدى بها أهل الصحراء.', ['guides'], ['liwa'], 'moreeb', 'desert-stars'),
    ],
  },
  farms: {
    baseEn: 'Liwa farms & Madinat Zayed', baseAr: 'مزارع ليوا ومدينة زايد',
    stops: [
      s('08:00', '🌴', 'Date farm visit & tasting', 'زيارة مزرعة نخيل وتذوق', 'Walk the palms with a farming family, taste fresh dates and learn how they are harvested.', 'تجوّل بين النخيل مع عائلة مزارعة، وتذوق التمر الطازج وتعرّف على طريقة جنيه.', ['dates'], ['liwa'], 'liwa', 'dates-liwa-festival'),
      s('11:00', '🍯', 'Honey & spice tasting', 'تذوق العسل والبهارات', 'Sidr and samar honey, bezar blends and dried loomi from Al Dhafra families.', 'عسل السدر والسمر وخلطات البزار واللومي من عائلات الظفرة.', ['honey'], ['ghayathi', 'madinat-zayed', 'liwa'], 'ghayathi'),
      s('13:00', '🍲', 'Home-cooked Emirati lunch', 'غداء إماراتي منزلي', 'Machboos and luqaimat, ordered ahead from a home kitchen in Madinat Zayed.', 'مكبوس ولقيمات تُطلب مسبقًا من مطبخ منزلي في مدينة زايد.', ['kitchen'], ['madinat-zayed', 'liwa'], 'madinat-zayed'),
      s('16:00', '🛍️', 'Pick up dates to take home', 'خذ التمر معك إلى البيت', 'Stock up, scan the stall QR and reorder all year. In July, the Liwa Date Festival is in full swing.', 'تزوّد بالتمر وامسح رمز البسطة واطلب طوال العام. وفي يوليو يقام مهرجان ليوا للرطب.', ['dates'], ['liwa', 'madinat-zayed'], 'liwa'),
    ],
  },
  coast: {
    baseEn: 'Mirfa coast', baseAr: 'ساحل المرفأ',
    stops: [
      s('07:30', '🏖️', 'Morning on Mirfa beach', 'صباح على شاطئ المرفأ', 'A calm, uncrowded beach and corniche, about 1.5 hours from Abu Dhabi city.', 'شاطئ وكورنيش هادئان، على بُعد نحو ساعة ونصف من مدينة أبوظبي.', ['guides'], ['mirfa'], 'mirfa-beach'),
      s('09:00', '🛶', 'Mangrove kayak trip', 'رحلة كاياك بين أشجار القرم', 'Paddle calm water along the coast with a local guide trained in water safety.', 'جدّف في المياه الهادئة على الساحل مع مرشد محلي مدرَّب على السلامة.', ['guides'], ['mirfa'], 'mirfa-beach', 'coast-mangrove-kayak'),
      s('13:00', '🍽️', 'Local lunch', 'غداء محلي', 'Order ahead from a nearby home kitchen.', 'اطلب مسبقًا من مطبخ منزلي قريب.', ['kitchen'], ['mirfa', 'madinat-zayed'], 'mirfa'),
      s('17:00', '🌇', 'Sunset beach picnic', 'نزهة الغروب على الشاطئ', 'Watch the sun drop into the Gulf with a picnic set up by local youth.', 'شاهد الشمس تغيب في الخليج مع نزهة يجهزها شباب محليون.', ['guides'], ['mirfa'], 'mirfa-beach', 'coast-kayak-dawn'),
    ],
  },
  culture: {
    baseEn: 'Liwa forts & Madinat Zayed', baseAr: 'حصون ليوا ومدينة زايد',
    stops: [
      s('09:00', '🏰', "Liwa's mud-brick forts", 'حصون ليوا الطينية', "Explore restored forts such as Mezaira'a Fort that once guarded the oasis.", 'استكشف الحصون المرممة مثل حصن المزيرعة التي كانت تحرس الواحة.', ['guides'], ['liwa'], 'mezairaa-fort', 'desert-liwa-fort'),
      s('11:30', '🧵', 'Talli & sadu craft session', 'جلسة حِرف التلي والسدو', 'Meet the women keeping Emirati embroidery and weaving alive, and take a piece home.', 'التقِ بالنساء اللواتي يحافظن على التطريز والنسيج الإماراتي، وخذ قطعة معك.', ['crafts'], ['sila', 'liwa', 'madinat-zayed', 'dalma'], 'liwa'),
      s('13:30', '🍲', 'Lunch in Madinat Zayed', 'غداء في مدينة زايد', 'Home-cooked machboos from a local kitchen.', 'مكبوس منزلي من مطبخ محلي.', ['kitchen'], ['madinat-zayed'], 'madinat-zayed'),
      s('16:00', '🐪', 'Camel heritage country', 'أرض تراث الإبل', 'Madinat Zayed hosts the Al Dhafra Festival each winter. Off-season, local guides share camel and Bedouin heritage.', 'تستضيف مدينة زايد مهرجان الظفرة كل شتاء. وخارج الموسم يشارك المرشدون المحليون تراث الإبل والبادية.', ['guides'], ['madinat-zayed', 'liwa'], 'madinat-zayed'),
      s('18:30', '🫖', 'Stories over gahwa', 'حكايات على القهوة', 'An evening of Emirati coffee, dates and desert stories with a local host.', 'أمسية قهوة عربية وتمر وحكايات صحراوية مع مضيف محلي.', ['guides', 'dates'], ['liwa', 'madinat-zayed'], 'liwa'),
    ],
  },
  island: {
    baseEn: 'Dalma Island & Sila', baseAr: 'جزيرة دلما والسلع',
    stops: [
      s('07:00', '⛴️', 'Ferry to Dalma Island', 'العبّارة إلى جزيرة دلما', 'Cars and passengers cross from Jebel Dhanna. Check the ferry timetable and book ahead.', 'تعبر السيارات والركاب من جبل الظنة. راجع مواعيد العبّارة واحجز مسبقًا.', ['guides'], ['dalma'], 'jebel-dhanna', 'island-dalma-ferry'),
      s('10:00', '🕌', 'Dalma Museum & historic mosques', 'متحف دلما والمساجد التاريخية', "Discover one of the UAE's oldest inhabited islands and its pearling past.", 'اكتشف إحدى أقدم الجزر المأهولة في الإمارات وماضيها في الغوص على اللؤلؤ.', ['crafts'], ['dalma'], 'dalma-museum', 'island-dalma-dhow'),
      s('13:00', '🍽️', 'Island lunch', 'غداء في الجزيرة', 'Order ahead from an island home kitchen.', 'اطلب مسبقًا من مطبخ منزلي في الجزيرة.', ['kitchen'], ['dalma'], 'dalma'),
      s('15:00', '🦪', 'Pearling heritage walk', 'جولة تراث اللؤلؤ', 'Walk the old town with a local host and shop handmade pearl-inspired crafts.', 'تجوّل في البلدة القديمة مع مضيف محلي وتسوّق حِرفًا يدوية مستوحاة من اللؤلؤ.', ['crafts', 'guides'], ['dalma'], 'dalma-museum'),
      s('18:00', '🌅', 'Sunset on the Sila coast', 'الغروب على ساحل السلع', 'Back on the mainland, end the trip on the quiet western coast.', 'بعد العودة إلى البر، اختم الرحلة على الساحل الغربي الهادئ.', ['crafts', 'kitchen'], ['sila'], 'sila'),
    ],
  },
}

/** Day two complements day one and stays geographically sensible. */
export const SECOND_DAY: Record<Vibe, DayTheme> = { desert: 'farms', farms: 'desert', coast: 'island', culture: 'desert' }

export const GROUP_TIP: Record<Group, { en: string; ar: string }> = {
  solo: { en: 'Travelling solo? Book a youth guide for desert stops: safer, and you get the stories.', ar: 'مسافر بمفردك؟ احجز مرشدًا شابًا لمحطات الصحراء: أكثر أمانًا وستسمع الحكايات.' },
  friends: { en: 'With friends: share a picnic or kayak trip to keep the cost per person low.', ar: 'مع الأصدقاء: تشاركوا النزهة أو رحلة الكاياك لتقليل التكلفة على الفرد.' },
  family: { en: 'With family: keep walks short and order lunch ahead. Kids love the kayak lesson and fresh luqaimat.', ar: 'مع العائلة: اجعلوا المشي قصيرًا واطلبوا الغداء مسبقًا. يحب الأطفال درس التجديف واللقيمات الطازجة.' },
}

export const DRIVE_NOTE: Record<DayTheme, { en: string; ar: string }> = {
  desert: { en: 'About 2.5–3 hours by car from Abu Dhabi city.', ar: 'نحو 2.5 إلى 3 ساعات بالسيارة من مدينة أبوظبي.' },
  farms: { en: 'About 2–3 hours by car from Abu Dhabi city.', ar: 'نحو 2 إلى 3 ساعات بالسيارة من مدينة أبوظبي.' },
  coast: { en: 'About 1.5 hours by car from Abu Dhabi city.', ar: 'نحو ساعة ونصف بالسيارة من مدينة أبوظبي.' },
  culture: { en: 'About 2–3 hours by car from Abu Dhabi city.', ar: 'نحو 2 إلى 3 ساعات بالسيارة من مدينة أبوظبي.' },
  island: { en: 'Drive to Jebel Dhanna, then take the ferry.', ar: 'قُد إلى جبل الظنة ثم استقل العبّارة.' },
}
