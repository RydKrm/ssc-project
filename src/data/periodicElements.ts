export type ElementCategory =
  | "nonmetal"
  | "noble"
  | "alkali"
  | "alkaline"
  | "metalloid"
  | "halogen"
  | "post-transition"
  | "transition"
  | "lanthanide"
  | "actinide";

export interface PeriodicElement {
  z: number;
  symbol: string;
  nameBn: string;
  nameEn: string;
  mass: string;
  period: number;
  group: number | null;
  row: number;
  col: number;
  category: ElementCategory;
  block: "s" | "p" | "d" | "f";
  state: "কঠিন" | "তরল" | "গ্যাস";
}

export const CATEGORY_META: Record<
  ElementCategory,
  {
    label: string;
    bg: string;
    border: string;
    text: string;
    dot: string;
  }
> = {
  alkali: {
    label: "ক্ষার ধাতু",
    bg: "bg-rose-500/18 hover:bg-rose-500/30",
    border: "border-rose-500/50",
    text: "text-rose-200",
    dot: "bg-rose-400",
  },
  alkaline: {
    label: "মৃৎক্ষার ধাতু",
    bg: "bg-orange-500/18 hover:bg-orange-500/30",
    border: "border-orange-500/50",
    text: "text-orange-200",
    dot: "bg-orange-400",
  },
  transition: {
    label: "অবস্থান্তর ধাতু",
    bg: "bg-amber-500/16 hover:bg-amber-500/28",
    border: "border-amber-500/45",
    text: "text-amber-200",
    dot: "bg-amber-400",
  },
  "post-transition": {
    label: "অন্যান্য ধাতু",
    bg: "bg-teal-500/18 hover:bg-teal-500/30",
    border: "border-teal-500/50",
    text: "text-teal-200",
    dot: "bg-teal-400",
  },
  metalloid: {
    label: "উপধাতু",
    bg: "bg-emerald-500/18 hover:bg-emerald-500/30",
    border: "border-emerald-500/50",
    text: "text-emerald-200",
    dot: "bg-emerald-400",
  },
  nonmetal: {
    label: "অধাতু",
    bg: "bg-sky-500/18 hover:bg-sky-500/30",
    border: "border-sky-500/50",
    text: "text-sky-200",
    dot: "bg-sky-400",
  },
  halogen: {
    label: "হ্যালোজেন",
    bg: "bg-indigo-500/20 hover:bg-indigo-500/32",
    border: "border-indigo-400/55",
    text: "text-indigo-200",
    dot: "bg-indigo-400",
  },
  noble: {
    label: "নিষ্ক্রিয় গ্যাস",
    bg: "bg-purple-500/20 hover:bg-purple-500/32",
    border: "border-purple-400/55",
    text: "text-purple-200",
    dot: "bg-purple-400",
  },
  lanthanide: {
    label: "ল্যান্থানাইড",
    bg: "bg-pink-500/18 hover:bg-pink-500/30",
    border: "border-pink-400/50",
    text: "text-pink-200",
    dot: "bg-pink-400",
  },
  actinide: {
    label: "অ্যাক্টিনাইড",
    bg: "bg-fuchsia-500/18 hover:bg-fuchsia-500/30",
    border: "border-fuchsia-400/50",
    text: "text-fuchsia-200",
    dot: "bg-fuchsia-400",
  },
};

// Complete IUPAC 118 elements in exact standard 18-column modern periodic table positions
export const PERIODIC_ELEMENTS: PeriodicElement[] = [
  // Period 1
  { z: 1, symbol: "H", nameBn: "হাইড্রোজেন", nameEn: "Hydrogen", mass: "1.008", period: 1, group: 1, row: 1, col: 1, category: "nonmetal", block: "s", state: "গ্যাস" },
  { z: 2, symbol: "He", nameBn: "হিলিয়াম", nameEn: "Helium", mass: "4.003", period: 1, group: 18, row: 1, col: 18, category: "noble", block: "s", state: "গ্যাস" },

  // Period 2
  { z: 3, symbol: "Li", nameBn: "লিথিয়াম", nameEn: "Lithium", mass: "6.94", period: 2, group: 1, row: 2, col: 1, category: "alkali", block: "s", state: "কঠিন" },
  { z: 4, symbol: "Be", nameBn: "বেরিলিয়াম", nameEn: "Beryllium", mass: "9.012", period: 2, group: 2, row: 2, col: 2, category: "alkaline", block: "s", state: "কঠিন" },
  { z: 5, symbol: "B", nameBn: "বোরন", nameEn: "Boron", mass: "10.81", period: 2, group: 13, row: 2, col: 13, category: "metalloid", block: "p", state: "কঠিন" },
  { z: 6, symbol: "C", nameBn: "কার্বন", nameEn: "Carbon", mass: "12.01", period: 2, group: 14, row: 2, col: 14, category: "nonmetal", block: "p", state: "কঠিন" },
  { z: 7, symbol: "N", nameBn: "নাইট্রোজেন", nameEn: "Nitrogen", mass: "14.01", period: 2, group: 15, row: 2, col: 15, category: "nonmetal", block: "p", state: "গ্যাস" },
  { z: 8, symbol: "O", nameBn: "অক্সিজেন", nameEn: "Oxygen", mass: "16.00", period: 2, group: 16, row: 2, col: 16, category: "nonmetal", block: "p", state: "গ্যাস" },
  { z: 9, symbol: "F", nameBn: "ফ্লুরিন", nameEn: "Fluorine", mass: "19.00", period: 2, group: 17, row: 2, col: 17, category: "halogen", block: "p", state: "গ্যাস" },
  { z: 10, symbol: "Ne", nameBn: "নিয়ন", nameEn: "Neon", mass: "20.18", period: 2, group: 18, row: 2, col: 18, category: "noble", block: "p", state: "গ্যাস" },

  // Period 3
  { z: 11, symbol: "Na", nameBn: "সোডিয়াম", nameEn: "Sodium", mass: "22.99", period: 3, group: 1, row: 3, col: 1, category: "alkali", block: "s", state: "কঠিন" },
  { z: 12, symbol: "Mg", nameBn: "ম্যাগনেসিয়াম", nameEn: "Magnesium", mass: "24.31", period: 3, group: 2, row: 3, col: 2, category: "alkaline", block: "s", state: "কঠিন" },
  { z: 13, symbol: "Al", nameBn: "অ্যালুমিনিয়াম", nameEn: "Aluminium", mass: "26.98", period: 3, group: 13, row: 3, col: 13, category: "post-transition", block: "p", state: "কঠিন" },
  { z: 14, symbol: "Si", nameBn: "সিলিকন", nameEn: "Silicon", mass: "28.09", period: 3, group: 14, row: 3, col: 14, category: "metalloid", block: "p", state: "কঠিন" },
  { z: 15, symbol: "P", nameBn: "ফসফরাস", nameEn: "Phosphorus", mass: "30.97", period: 3, group: 15, row: 3, col: 15, category: "nonmetal", block: "p", state: "কঠিন" },
  { z: 16, symbol: "S", nameBn: "সালফার", nameEn: "Sulfur", mass: "32.06", period: 3, group: 16, row: 3, col: 16, category: "nonmetal", block: "p", state: "কঠিন" },
  { z: 17, symbol: "Cl", nameBn: "ক্লোরিন", nameEn: "Chlorine", mass: "35.45", period: 3, group: 17, row: 3, col: 17, category: "halogen", block: "p", state: "গ্যাস" },
  { z: 18, symbol: "Ar", nameBn: "আর্গন", nameEn: "Argon", mass: "39.95", period: 3, group: 18, row: 3, col: 18, category: "noble", block: "p", state: "গ্যাস" },

  // Period 4
  { z: 19, symbol: "K", nameBn: "পটাশিয়াম", nameEn: "Potassium", mass: "39.10", period: 4, group: 1, row: 4, col: 1, category: "alkali", block: "s", state: "কঠিন" },
  { z: 20, symbol: "Ca", nameBn: "ক্যালসিয়াম", nameEn: "Calcium", mass: "40.08", period: 4, group: 2, row: 4, col: 2, category: "alkaline", block: "s", state: "কঠিন" },
  { z: 21, symbol: "Sc", nameBn: "স্ক্যান্ডিয়াম", nameEn: "Scandium", mass: "44.96", period: 4, group: 3, row: 4, col: 3, category: "transition", block: "d", state: "কঠিন" },
  { z: 22, symbol: "Ti", nameBn: "টাইটানিয়াম", nameEn: "Titanium", mass: "47.87", period: 4, group: 4, row: 4, col: 4, category: "transition", block: "d", state: "কঠিন" },
  { z: 23, symbol: "V", nameBn: "ভ্যানাডিয়াম", nameEn: "Vanadium", mass: "50.94", period: 4, group: 5, row: 4, col: 5, category: "transition", block: "d", state: "কঠিন" },
  { z: 24, symbol: "Cr", nameBn: "ক্রোমিয়াম", nameEn: "Chromium", mass: "52.00", period: 4, group: 6, row: 4, col: 6, category: "transition", block: "d", state: "কঠিন" },
  { z: 25, symbol: "Mn", nameBn: "ম্যাঙ্গানিজ", nameEn: "Manganese", mass: "54.94", period: 4, group: 7, row: 4, col: 7, category: "transition", block: "d", state: "কঠিন" },
  { z: 26, symbol: "Fe", nameBn: "লোহা (আয়রন)", nameEn: "Iron", mass: "55.85", period: 4, group: 8, row: 4, col: 8, category: "transition", block: "d", state: "কঠিন" },
  { z: 27, symbol: "Co", nameBn: "কোবাল্ট", nameEn: "Cobalt", mass: "58.93", period: 4, group: 9, row: 4, col: 9, category: "transition", block: "d", state: "কঠিন" },
  { z: 28, symbol: "Ni", nameBn: "নিকেল", nameEn: "Nickel", mass: "58.69", period: 4, group: 10, row: 4, col: 10, category: "transition", block: "d", state: "কঠিন" },
  { z: 29, symbol: "Cu", nameBn: "তামা (কপার)", nameEn: "Copper", mass: "63.55", period: 4, group: 11, row: 4, col: 11, category: "transition", block: "d", state: "কঠিন" },
  { z: 30, symbol: "Zn", nameBn: "জিংক (দস্তা)", nameEn: "Zinc", mass: "65.38", period: 4, group: 12, row: 4, col: 12, category: "transition", block: "d", state: "কঠিন" },
  { z: 31, symbol: "Ga", nameBn: "গ্যালিয়াম", nameEn: "Gallium", mass: "69.72", period: 4, group: 13, row: 4, col: 13, category: "post-transition", block: "p", state: "কঠিন" },
  { z: 32, symbol: "Ge", nameBn: "জার্মেনিয়াম", nameEn: "Germanium", mass: "72.63", period: 4, group: 14, row: 4, col: 14, category: "metalloid", block: "p", state: "কঠিন" },
  { z: 33, symbol: "As", nameBn: "আর্সেনিক", nameEn: "Arsenic", mass: "74.92", period: 4, group: 15, row: 4, col: 15, category: "metalloid", block: "p", state: "কঠিন" },
  { z: 34, symbol: "Se", nameBn: "সেলেনিয়াম", nameEn: "Selenium", mass: "78.97", period: 4, group: 16, row: 4, col: 16, category: "nonmetal", block: "p", state: "কঠিন" },
  { z: 35, symbol: "Br", nameBn: "ব্রোমিন", nameEn: "Bromine", mass: "79.90", period: 4, group: 17, row: 4, col: 17, category: "halogen", block: "p", state: "তরল" },
  { z: 36, symbol: "Kr", nameBn: "ক্রিপটন", nameEn: "Krypton", mass: "83.80", period: 4, group: 18, row: 4, col: 18, category: "noble", block: "p", state: "গ্যাস" },

  // Period 5
  { z: 37, symbol: "Rb", nameBn: "রুবিডিয়াম", nameEn: "Rubidium", mass: "85.47", period: 5, group: 1, row: 5, col: 1, category: "alkali", block: "s", state: "কঠিন" },
  { z: 38, symbol: "Sr", nameBn: "স্ট্রনশিয়াম", nameEn: "Strontium", mass: "87.62", period: 5, group: 2, row: 5, col: 2, category: "alkaline", block: "s", state: "কঠিন" },
  { z: 39, symbol: "Y", nameBn: "ইট্রিয়াম", nameEn: "Yttrium", mass: "88.91", period: 5, group: 3, row: 5, col: 3, category: "transition", block: "d", state: "কঠিন" },
  { z: 40, symbol: "Zr", nameBn: "জার্কোনিয়াম", nameEn: "Zirconium", mass: "91.22", period: 5, group: 4, row: 5, col: 4, category: "transition", block: "d", state: "কঠিন" },
  { z: 41, symbol: "Nb", nameBn: "নায়োবিয়াম", nameEn: "Niobium", mass: "92.91", period: 5, group: 5, row: 5, col: 5, category: "transition", block: "d", state: "কঠিন" },
  { z: 42, symbol: "Mo", nameBn: "মলিবডেনাম", nameEn: "Molybdenum", mass: "95.95", period: 5, group: 6, row: 5, col: 6, category: "transition", block: "d", state: "কঠিন" },
  { z: 43, symbol: "Tc", nameBn: "টেকনেশিয়াম", nameEn: "Technetium", mass: "98", period: 5, group: 7, row: 5, col: 7, category: "transition", block: "d", state: "কঠিন" },
  { z: 44, symbol: "Ru", nameBn: "রুথেনিয়াম", nameEn: "Ruthenium", mass: "101.07", period: 5, group: 8, row: 5, col: 8, category: "transition", block: "d", state: "কঠিন" },
  { z: 45, symbol: "Rh", nameBn: "রোডিয়াম", nameEn: "Rhodium", mass: "102.91", period: 5, group: 9, row: 5, col: 9, category: "transition", block: "d", state: "কঠিন" },
  { z: 46, symbol: "Pd", nameBn: "প্যালাডিয়াম", nameEn: "Palladium", mass: "106.42", period: 5, group: 10, row: 5, col: 10, category: "transition", block: "d", state: "কঠিন" },
  { z: 47, symbol: "Ag", nameBn: "রূপা (সিলভার)", nameEn: "Silver", mass: "107.87", period: 5, group: 11, row: 5, col: 11, category: "transition", block: "d", state: "কঠিন" },
  { z: 48, symbol: "Cd", nameBn: "ক্যাডমিয়াম", nameEn: "Cadmium", mass: "112.41", period: 5, group: 12, row: 5, col: 12, category: "transition", block: "d", state: "কঠিন" },
  { z: 49, symbol: "In", nameBn: "ইন্ডিয়াম", nameEn: "Indium", mass: "114.82", period: 5, group: 13, row: 5, col: 13, category: "post-transition", block: "p", state: "কঠিন" },
  { z: 50, symbol: "Sn", nameBn: "টিন", nameEn: "Tin", mass: "118.71", period: 5, group: 14, row: 5, col: 14, category: "post-transition", block: "p", state: "কঠিন" },
  { z: 51, symbol: "Sb", nameBn: "অ্যান্টিমনি", nameEn: "Antimony", mass: "121.76", period: 5, group: 15, row: 5, col: 15, category: "metalloid", block: "p", state: "কঠিন" },
  { z: 52, symbol: "Te", nameBn: "টেলুরিয়াম", nameEn: "Tellurium", mass: "127.60", period: 5, group: 16, row: 5, col: 16, category: "metalloid", block: "p", state: "কঠিন" },
  { z: 53, symbol: "I", nameBn: "আয়োডিন", nameEn: "Iodine", mass: "126.90", period: 5, group: 17, row: 5, col: 17, category: "halogen", block: "p", state: "কঠিন" },
  { z: 54, symbol: "Xe", nameBn: "জেনন", nameEn: "Xenon", mass: "131.29", period: 5, group: 18, row: 5, col: 18, category: "noble", block: "p", state: "গ্যাস" },

  // Period 6 (57-71 in Lanthanide row)
  { z: 55, symbol: "Cs", nameBn: "সিজিয়াম", nameEn: "Caesium", mass: "132.91", period: 6, group: 1, row: 6, col: 1, category: "alkali", block: "s", state: "কঠিন" },
  { z: 56, symbol: "Ba", nameBn: "বেরিয়াম", nameEn: "Barium", mass: "137.33", period: 6, group: 2, row: 6, col: 2, category: "alkaline", block: "s", state: "কঠিন" },
  { z: 72, symbol: "Hf", nameBn: "হাফনিয়াম", nameEn: "Hafnium", mass: "178.49", period: 6, group: 4, row: 6, col: 4, category: "transition", block: "d", state: "কঠিন" },
  { z: 73, symbol: "Ta", nameBn: "ট্যানটালাম", nameEn: "Tantalum", mass: "180.95", period: 6, group: 5, row: 6, col: 5, category: "transition", block: "d", state: "কঠিন" },
  { z: 74, symbol: "W", nameBn: "টাংস্টেন", nameEn: "Tungsten", mass: "183.84", period: 6, group: 6, row: 6, col: 6, category: "transition", block: "d", state: "কঠিন" },
  { z: 75, symbol: "Re", nameBn: "রেনিয়াম", nameEn: "Rhenium", mass: "186.21", period: 6, group: 7, row: 6, col: 7, category: "transition", block: "d", state: "কঠিন" },
  { z: 76, symbol: "Os", nameBn: "অসমিয়াম", nameEn: "Osmium", mass: "190.23", period: 6, group: 8, row: 6, col: 8, category: "transition", block: "d", state: "কঠিন" },
  { z: 77, symbol: "Ir", nameBn: "ইরিডিয়াম", nameEn: "Iridium", mass: "192.22", period: 6, group: 9, row: 6, col: 9, category: "transition", block: "d", state: "কঠিন" },
  { z: 78, symbol: "Pt", nameBn: "প্ল্যাটিনাম", nameEn: "Platinum", mass: "195.08", period: 6, group: 10, row: 6, col: 10, category: "transition", block: "d", state: "কঠিন" },
  { z: 79, symbol: "Au", nameBn: "সোনা (গোল্ড)", nameEn: "Gold", mass: "196.97", period: 6, group: 11, row: 6, col: 11, category: "transition", block: "d", state: "কঠিন" },
  { z: 80, symbol: "Hg", nameBn: "পারদ (মার্কারি)", nameEn: "Mercury", mass: "200.59", period: 6, group: 12, row: 6, col: 12, category: "transition", block: "d", state: "তরল" },
  { z: 81, symbol: "Tl", nameBn: "থ্যালিয়াম", nameEn: "Thallium", mass: "204.38", period: 6, group: 13, row: 6, col: 13, category: "post-transition", block: "p", state: "কঠিন" },
  { z: 82, symbol: "Pb", nameBn: "সিসা (লেড)", nameEn: "Lead", mass: "207.2", period: 6, group: 14, row: 6, col: 14, category: "post-transition", block: "p", state: "কঠিন" },
  { z: 83, symbol: "Bi", nameBn: "বিসমাথ", nameEn: "Bismuth", mass: "208.98", period: 6, group: 15, row: 6, col: 15, category: "post-transition", block: "p", state: "কঠিন" },
  { z: 84, symbol: "Po", nameBn: "পোলোনিয়াম", nameEn: "Polonium", mass: "209", period: 6, group: 16, row: 6, col: 16, category: "post-transition", block: "p", state: "কঠিন" },
  { z: 85, symbol: "At", nameBn: "অ্যাস্টাটিন", nameEn: "Astatine", mass: "210", period: 6, group: 17, row: 6, col: 17, category: "halogen", block: "p", state: "কঠিন" },
  { z: 86, symbol: "Rn", nameBn: "রেডন", nameEn: "Radon", mass: "222", period: 6, group: 18, row: 6, col: 18, category: "noble", block: "p", state: "গ্যাস" },

  // Period 7 (89-103 in Actinide row)
  { z: 87, symbol: "Fr", nameBn: "ফ্রান্সিয়াম", nameEn: "Francium", mass: "223", period: 7, group: 1, row: 7, col: 1, category: "alkali", block: "s", state: "কঠিন" },
  { z: 88, symbol: "Ra", nameBn: "রেডিয়াম", nameEn: "Radium", mass: "226", period: 7, group: 2, row: 7, col: 2, category: "alkaline", block: "s", state: "কঠিন" },
  { z: 104, symbol: "Rf", nameBn: "রাদারফোর্ডিয়াম", nameEn: "Rutherfordium", mass: "267", period: 7, group: 4, row: 7, col: 4, category: "transition", block: "d", state: "কঠিন" },
  { z: 105, symbol: "Db", nameBn: "ডুবনিয়াম", nameEn: "Dubnium", mass: "268", period: 7, group: 5, row: 7, col: 5, category: "transition", block: "d", state: "কঠিন" },
  { z: 106, symbol: "Sg", nameBn: "সিবর্গিয়াম", nameEn: "Seaborgium", mass: "269", period: 7, group: 6, row: 7, col: 6, category: "transition", block: "d", state: "কঠিন" },
  { z: 107, symbol: "Bh", nameBn: "বোহরিয়াম", nameEn: "Bohrium", mass: "270", period: 7, group: 7, row: 7, col: 7, category: "transition", block: "d", state: "কঠিন" },
  { z: 108, symbol: "Hs", nameBn: "হ্যাসিয়াম", nameEn: "Hassium", mass: "277", period: 7, group: 8, row: 7, col: 8, category: "transition", block: "d", state: "কঠিন" },
  { z: 109, symbol: "Mt", nameBn: "মাইটনারিয়াম", nameEn: "Meitnerium", mass: "278", period: 7, group: 9, row: 7, col: 9, category: "transition", block: "d", state: "কঠিন" },
  { z: 110, symbol: "Ds", nameBn: "ডার্মস্টাডটিয়াম", nameEn: "Darmstadtium", mass: "281", period: 7, group: 10, row: 7, col: 10, category: "transition", block: "d", state: "কঠিন" },
  { z: 111, symbol: "Rg", nameBn: "রন্টজেনিয়াম", nameEn: "Roentgenium", mass: "282", period: 7, group: 11, row: 7, col: 11, category: "transition", block: "d", state: "কঠিন" },
  { z: 112, symbol: "Cn", nameBn: "কোপারনিসিয়াম", nameEn: "Copernicium", mass: "285", period: 7, group: 12, row: 7, col: 12, category: "transition", block: "d", state: "কঠিন" },
  { z: 113, symbol: "Nh", nameBn: "নিহোনিয়াম", nameEn: "Nihonium", mass: "286", period: 7, group: 13, row: 7, col: 13, category: "post-transition", block: "p", state: "কঠিন" },
  { z: 114, symbol: "Fl", nameBn: "ফ্লেরোভিয়াম", nameEn: "Flerovium", mass: "289", period: 7, group: 14, row: 7, col: 14, category: "post-transition", block: "p", state: "কঠিন" },
  { z: 115, symbol: "Mc", nameBn: "মস্কোভিয়াম", nameEn: "Moscovium", mass: "290", period: 7, group: 15, row: 7, col: 15, category: "post-transition", block: "p", state: "কঠিন" },
  { z: 116, symbol: "Lv", nameBn: "লিভারমোরিয়াম", nameEn: "Livermorium", mass: "293", period: 7, group: 16, row: 7, col: 16, category: "post-transition", block: "p", state: "কঠিন" },
  { z: 117, symbol: "Ts", nameBn: "টেনেসিন", nameEn: "Tennessine", mass: "294", period: 7, group: 17, row: 7, col: 17, category: "halogen", block: "p", state: "কঠিন" },
  { z: 118, symbol: "Og", nameBn: "ওগানেসন", nameEn: "Oganesson", mass: "294", period: 7, group: 18, row: 7, col: 18, category: "noble", block: "p", state: "কঠিন" },

  // Lanthanides (Period 6, Group 3, displayed in row 9, cols 4..18)
  { z: 57, symbol: "La", nameBn: "ল্যান্থানাম", nameEn: "Lanthanum", mass: "138.91", period: 6, group: 3, row: 9, col: 4, category: "lanthanide", block: "f", state: "কঠিন" },
  { z: 58, symbol: "Ce", nameBn: "সিরিয়াম", nameEn: "Cerium", mass: "140.12", period: 6, group: 3, row: 9, col: 5, category: "lanthanide", block: "f", state: "কঠিন" },
  { z: 59, symbol: "Pr", nameBn: "প্রাসিওডিমিয়াম", nameEn: "Praseodymium", mass: "140.91", period: 6, group: 3, row: 9, col: 6, category: "lanthanide", block: "f", state: "কঠিন" },
  { z: 60, symbol: "Nd", nameBn: "নিওডিমিয়াম", nameEn: "Neodymium", mass: "144.24", period: 6, group: 3, row: 9, col: 7, category: "lanthanide", block: "f", state: "কঠিন" },
  { z: 61, symbol: "Pm", nameBn: "প্রমিথিয়াম", nameEn: "Promethium", mass: "145", period: 6, group: 3, row: 9, col: 8, category: "lanthanide", block: "f", state: "কঠিন" },
  { z: 62, symbol: "Sm", nameBn: "সামারিয়াম", nameEn: "Samarium", mass: "150.36", period: 6, group: 3, row: 9, col: 9, category: "lanthanide", block: "f", state: "কঠিন" },
  { z: 63, symbol: "Eu", nameBn: "ইউরোপিয়াম", nameEn: "Europium", mass: "151.96", period: 6, group: 3, row: 9, col: 10, category: "lanthanide", block: "f", state: "কঠিন" },
  { z: 64, symbol: "Gd", nameBn: "গ্যাডোলিনিয়াম", nameEn: "Gadolinium", mass: "157.25", period: 6, group: 3, row: 9, col: 11, category: "lanthanide", block: "f", state: "কঠিন" },
  { z: 65, symbol: "Tb", nameBn: "টার্বিয়াম", nameEn: "Terbium", mass: "158.93", period: 6, group: 3, row: 9, col: 12, category: "lanthanide", block: "f", state: "কঠিন" },
  { z: 66, symbol: "Dy", nameBn: "ডিসপ্রোসিয়াম", nameEn: "Dysprosium", mass: "162.50", period: 6, group: 3, row: 9, col: 13, category: "lanthanide", block: "f", state: "কঠিন" },
  { z: 67, symbol: "Ho", nameBn: "হলমিয়াম", nameEn: "Holmium", mass: "164.93", period: 6, group: 3, row: 9, col: 14, category: "lanthanide", block: "f", state: "কঠিন" },
  { z: 68, symbol: "Er", nameBn: "আর্বিয়াম", nameEn: "Erbium", mass: "167.26", period: 6, group: 3, row: 9, col: 15, category: "lanthanide", block: "f", state: "কঠিন" },
  { z: 69, symbol: "Tm", nameBn: "থুলিয়াম", nameEn: "Thulium", mass: "168.93", period: 6, group: 3, row: 9, col: 16, category: "lanthanide", block: "f", state: "কঠিন" },
  { z: 70, symbol: "Yb", nameBn: "ইটার্বিয়াম", nameEn: "Ytterbium", mass: "173.05", period: 6, group: 3, row: 9, col: 17, category: "lanthanide", block: "f", state: "কঠিন" },
  { z: 71, symbol: "Lu", nameBn: "লুটেশিয়াম", nameEn: "Lutetium", mass: "174.97", period: 6, group: 3, row: 9, col: 18, category: "lanthanide", block: "f", state: "কঠিন" },

  // Actinides (Period 7, Group 3, displayed in row 10, cols 4..18)
  { z: 89, symbol: "Ac", nameBn: "অ্যাক্টিনিয়াম", nameEn: "Actinium", mass: "227", period: 7, group: 3, row: 10, col: 4, category: "actinide", block: "f", state: "কঠিন" },
  { z: 90, symbol: "Th", nameBn: "থোরিয়াম", nameEn: "Thorium", mass: "232.04", period: 7, group: 3, row: 10, col: 5, category: "actinide", block: "f", state: "কঠিন" },
  { z: 91, symbol: "Pa", nameBn: "প্রোট্যাক্টিনিয়াম", nameEn: "Protactinium", mass: "231.04", period: 7, group: 3, row: 10, col: 6, category: "actinide", block: "f", state: "কঠিন" },
  { z: 92, symbol: "U", nameBn: "ইউরেনিয়াম", nameEn: "Uranium", mass: "238.03", period: 7, group: 3, row: 10, col: 7, category: "actinide", block: "f", state: "কঠিন" },
  { z: 93, symbol: "Np", nameBn: "নেপচুনিয়াম", nameEn: "Neptunium", mass: "237", period: 7, group: 3, row: 10, col: 8, category: "actinide", block: "f", state: "কঠিন" },
  { z: 94, symbol: "Pu", nameBn: "প্লুটোনিয়াম", nameEn: "Plutonium", mass: "244", period: 7, group: 3, row: 10, col: 9, category: "actinide", block: "f", state: "কঠিন" },
  { z: 95, symbol: "Am", nameBn: "আমেরিসিয়াম", nameEn: "Americium", mass: "243", period: 7, group: 3, row: 10, col: 10, category: "actinide", block: "f", state: "কঠিন" },
  { z: 96, symbol: "Cm", nameBn: "কিউরিয়াম", nameEn: "Curium", mass: "247", period: 7, group: 3, row: 10, col: 11, category: "actinide", block: "f", state: "কঠিন" },
  { z: 97, symbol: "Bk", nameBn: "বার্কেলিয়াম", nameEn: "Berkelium", mass: "247", period: 7, group: 3, row: 10, col: 12, category: "actinide", block: "f", state: "কঠিন" },
  { z: 98, symbol: "Cf", nameBn: "ক্যালিফোর্নিয়াম", nameEn: "Californium", mass: "251", period: 7, group: 3, row: 10, col: 13, category: "actinide", block: "f", state: "কঠিন" },
  { z: 99, symbol: "Es", nameBn: "আইনস্টাইনিয়াম", nameEn: "Einsteinium", mass: "252", period: 7, group: 3, row: 10, col: 14, category: "actinide", block: "f", state: "কঠিন" },
  { z: 100, symbol: "Fm", nameBn: "ফার্মিয়াম", nameEn: "Fermium", mass: "257", period: 7, group: 3, row: 10, col: 15, category: "actinide", block: "f", state: "কঠিন" },
  { z: 101, symbol: "Md", nameBn: "মেন্ডেলিভিয়াম", nameEn: "Mendelevium", mass: "258", period: 7, group: 3, row: 10, col: 16, category: "actinide", block: "f", state: "কঠিন" },
  { z: 102, symbol: "No", nameBn: "নোবেলিয়াম", nameEn: "Nobelium", mass: "259", period: 7, group: 3, row: 10, col: 17, category: "actinide", block: "f", state: "কঠিন" },
  { z: 103, symbol: "Lr", nameBn: "লরেন্সিয়াম", nameEn: "Lawrencium", mass: "266", period: 7, group: 3, row: 10, col: 18, category: "actinide", block: "f", state: "কঠিন" },
];
