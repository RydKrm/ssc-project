export interface NavItem {
  label: string;
  href: string;
}

export interface CategoryMeta {
  slug: string;
  name: string;
  englishName: string;
  description: string;
  accent: string;
  levels: string;
}

export const siteConfig = {
  name: "বিজ্ঞান নোটস",
  shortName: "biggan.notes",
  title: "বিজ্ঞান নোটস — অ্যানিমেশন ও সিমুলেশনে SSC ও HSC বিজ্ঞান",
  description:
    "SSC ও HSC পদার্থবিজ্ঞান, রসায়ন, উচ্চতর গণিত ও জীববিজ্ঞানের জটিল ধারণাগুলো গভীর অ্যানিমেশন ও লাইভ ইন্টারেক্টিভ সিমুলেশনের মাধ্যমে সহজভাবে শেখার বাংলা প্ল্যাটফর্ম।",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://biggan-notes.dev",
  locale: "bn-BD",
  copyrightYear: 2026,
  author: {
    name: "আব্দুর রহমান",
    handle: "@biggan-notes",
    role: "বিজ্ঞান ও সফটওয়্যার নির্মাতা",
    bio: "ভিজ্যুয়াল অ্যানিমেশন ও লাইভ ব্রাউজার সিমুলেশনের মাধ্যমে SSC ও HSC বিজ্ঞানের প্রতিটি অধ্যায়কে মুখস্থ নয়, অনুভবযোগ্য করে তোলার চেষ্টা।",
    email: "hello@biggan-notes.dev",
    location: "ঢাকা, বাংলাদেশ",
    github: "https://github.com",
    x: "https://x.com",
  },
  nav: [
    { label: "পাঠসমূহ", href: "/blog" },
    { label: "পরিচিতি", href: "/about" },
    { label: "এখন চলছে", href: "/now" },
    { label: "টুলস", href: "/uses" },
  ] satisfies NavItem[],
  categories: {
    physics: {
      slug: "physics",
      name: "পদার্থবিজ্ঞান",
      englishName: "Physics",
      levels: "SSC ও HSC",
      description:
        "গতিবিদ্যা, বলবিজ্ঞান, কাজ-শক্তি, তরঙ্গ, আলোকবিজ্ঞান ও তড়িৎ-চৌম্বকত্বের ভিজ্যুয়াল অ্যানিমেশন ও ইন্টারেক্টিভ ল্যাব।",
      accent: "#2563eb",
    },
    chemistry: {
      slug: "chemistry",
      name: "রসায়ন",
      englishName: "Chemistry",
      levels: "SSC ও HSC",
      description:
        "পরমাণুর গঠন, শক্তিস্তর, রাসায়নিক বন্ধন, মোল গণনা ও রাসায়নিক সাম্যাবস্থার ধাপে ধাপে অ্যানিমেটেড ব্যাখ্যা।",
      accent: "#059669",
    },
    "higher-math": {
      slug: "higher-math",
      name: "উচ্চতর গণিত",
      englishName: "Higher Math",
      levels: "SSC ও HSC",
      description:
        "ভেক্টর, স্থানাঙ্ক জ্যামিতি, ত্রিকোণমিতি, ক্যালকুলাস ও সম্ভাব্যতার জ্যামিতিক ও অ্যানিমেটেড অন্তর্দৃষ্টি।",
      accent: "#7c3aed",
    },
    biology: {
      slug: "biology",
      name: "জীববিজ্ঞান",
      englishName: "Biology",
      levels: "SSC ও HSC",
      description:
        "কোষ বিভাজন, জেনেটিক্স, সালোকসংশ্লেষণ, হৃদপিণ্ডের রক্ত সঞ্চালন ও স্নায়ুতন্ত্রের গভীর অ্যানিমেটেড পাঠ।",
      accent: "#db2777",
    },
  } satisfies Record<string, CategoryMeta>,
} as const;

export type SiteConfig = typeof siteConfig;
