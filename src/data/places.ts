import type { Town } from '../lib/types'

// Real Al Dhafra places. Coordinates checked against OpenStreetMap (Dec 2026).
// Where OSM has no exact point for a spot (Mirfa mangroves, the Dalma ferry pier)
// we link the nearest verified public place and name it honestly.
export type PlaceId =
  | 'liwa' | 'madinat-zayed' | 'mirfa' | 'ghayathi' | 'dalma' | 'sila'
  | 'moreeb' | 'mezairaa-fort' | 'qasr-al-sarab' | 'mirfa-beach' | 'jebel-dhanna' | 'dalma-museum'

export interface Place { en: string; ar: string; lat: number; lng: number }

export const PLACES: Record<PlaceId, Place> = {
  // Towns
  liwa: { en: "Liwa (Mezaira'a)", ar: 'ليوا (مزيرعة)', lat: 23.1445, lng: 53.7769 },
  'madinat-zayed': { en: 'Madinat Zayed', ar: 'مدينة زايد', lat: 23.652, lng: 53.7047 },
  mirfa: { en: 'Mirfa', ar: 'المرفأ', lat: 24.0962, lng: 53.4871 },
  ghayathi: { en: 'Ghayathi', ar: 'غياثي', lat: 23.8789, lng: 52.7701 },
  dalma: { en: 'Dalma Island', ar: 'جزيرة دلما', lat: 24.4742, lng: 52.3167 },
  sila: { en: 'Sila', ar: 'السلع', lat: 24.0696, lng: 51.753 },
  // Landmarks
  moreeb: { en: 'Moreeb Dune', ar: 'تل مرعب', lat: 22.9805, lng: 53.7866 },
  'mezairaa-fort': { en: "Mezaira'a Fort", ar: 'حصن المزيرعة', lat: 23.1389, lng: 53.7805 },
  'qasr-al-sarab': { en: 'Qasr Al Sarab', ar: 'قصر السراب', lat: 22.9003, lng: 54.3363 },
  'mirfa-beach': { en: 'Mirfa Public Beach', ar: 'شاطئ المرفأ العام', lat: 24.1023, lng: 53.4845 },
  'jebel-dhanna': { en: 'Jebel Dhanna', ar: 'جبل الظنة', lat: 24.1698, lng: 52.6282 },
  'dalma-museum': { en: 'Dalma Museum', ar: 'متحف دلما', lat: 24.4822, lng: 52.3046 },
}

export const TOWN_PLACE: Record<Town, PlaceId> = {
  liwa: 'liwa', 'madinat-zayed': 'madinat-zayed', mirfa: 'mirfa', ghayathi: 'ghayathi', dalma: 'dalma', sila: 'sila',
}

export const mapsUrl = ({ lat, lng }: Place) => `https://www.google.com/maps?q=${lat},${lng}`
