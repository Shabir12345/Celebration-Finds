import type { OccasionOption } from "../types";

export const OCCASIONS: OccasionOption[] = [
  { id: "wedding",            name: "Wedding",            emoji: "💍", description: "For your wedding day." },
  { id: "bridal_shower",      name: "Bridal Shower",      emoji: "💐", description: "Pre-wedding celebration." },
  { id: "engagement",         name: "Engagement",         emoji: "💎", description: "Mark the proposal." },
  { id: "baby_shower",        name: "Baby Shower",        emoji: "🍼", description: "Welcoming a new arrival." },
  { id: "baby_girl",          name: "Baby Girl Shower",   emoji: "🎀", description: "It's a girl!" },
  { id: "baby_boy",           name: "Baby Boy Shower",    emoji: "🧸", description: "It's a boy!" },
  { id: "twin_baby",          name: "Twin Baby Shower",   emoji: "👶", description: "Double the joy." },
  { id: "birth_announcement", name: "Birth Announcement", emoji: "📯", description: "Sharing the happy news." },
  { id: "birthday",           name: "Birthday",           emoji: "🎂", description: "Milestone celebration." },
  { id: "corporate",          name: "Corporate Event",    emoji: "🏛️", description: "Brand or executive gifting." },
  { id: "holiday",            name: "Holiday Party",      emoji: "🎄", description: "Seasonal celebration." },
  { id: "anniversary",        name: "Anniversary",        emoji: "💝", description: "Years of love." },
];

export function getOccasionById(id: string): OccasionOption | undefined {
  return OCCASIONS.find((o) => o.id === id);
}
