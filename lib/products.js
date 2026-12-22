import { urduBundle, littleMuslim, ramadan, urduHandwriting, arabicFlashcards, salahTracker, coloring, planner } from "./covers";

// Ye 8 products website par pehle se nazar aate hain.
// Admin dashboard se naye products add karne par woh bhi yahin shop mein aa jayenge.
export const seedProducts = [
  { id: "urdu-bundle", title: "Urdu Alif Bay Bilingual Bundle", category: "urdu", price: 12.99, description: "Workbook, flashcards and alphabet poster — the complete Alif Bay learning set.", image: urduBundle, fileUrl: "" },
  { id: "little-muslim", title: "Little Muslim Activity Book", category: "islamic", price: 9.99, description: "40 pages of fun Islamic activities, coloring and learning for little Muslims.", image: littleMuslim, fileUrl: "" },
  { id: "ramadan-book", title: "Ramadan Activity Book for Kids", category: "islamic", price: 9.99, description: "Countdown, coloring, duas and good-deed fun for a joyful Ramadan.", image: ramadan, fileUrl: "" },
  { id: "urdu-handwriting", title: "Urdu Handwriting Practice Pack", category: "urdu", price: 7.99, description: "60 pages of guided tracing to build neat, confident Urdu handwriting.", image: urduHandwriting, fileUrl: "" },
  { id: "arabic-flashcards", title: "Arabic Alphabet Flashcards", category: "islamic", price: 4.99, description: "28 colorful flashcards to learn every Arabic letter with pictures.", image: arabicFlashcards, fileUrl: "" },
  { id: "salah-tracker", title: "My Salah Tracker & Daily Duas", category: "islamic", price: 4.99, description: "A gentle daily tracker that helps kids build the habit of Salah.", image: salahTracker, fileUrl: "" },
  { id: "coloring-pages", title: "50 Cute Animals Coloring Pages", category: "activity", price: 3.99, description: "50 adorable animal coloring pages for happy, screen-free time.", image: coloring, fileUrl: "" },
  { id: "planner", title: "Minimalist Life Planner Printable", category: "planner", price: 4.99, description: "A clean, calm planner to organize your days, goals and habits.", image: planner, fileUrl: "" },
];

export const categories = [
  { id: "all", label: "All Books" },
  { id: "urdu", label: "Learn Urdu" },
  { id: "islamic", label: "Islamic" },
  { id: "activity", label: "Activities" },
  { id: "planner", label: "Planners" },
];
