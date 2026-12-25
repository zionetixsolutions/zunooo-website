export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export interface ProgramNavItem {
  label: string;
  shortLabel: string;
  href: string;
  slug: string;
}

export const PROGRAM_NAV_ITEMS: ProgramNavItem[] = [
  {
    label: "Piano Master Program",
    shortLabel: "Piano",
    href: "/programs/piano",
    slug: "piano",
  },
  {
    label: "Guitar Master Program",
    shortLabel: "Guitar",
    href: "/programs/guitar",
    slug: "guitar",
  },
  {
    label: "Drums Master Program",
    shortLabel: "Drums",
    href: "/programs/drums",
    slug: "drums",
  },
  {
    label: "Keyboard Master Program",
    shortLabel: "Keyboard",
    href: "/programs/keyboard",
    slug: "keyboard",
  },
  {
    label: "Carnatic Vocal Master Program",
    shortLabel: "Carnatic Vocal",
    href: "/programs/carnatic-vocal",
    slug: "carnatic-vocal",
  },
];

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Programs", href: "/programs", hasDropdown: true },
  { label: "International Exams", href: "/international-exams" },
  { label: "Teaching Methodology", href: "/teaching-methodology" },
  { label: "Course Fees", href: "/course-fees" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "All Programs", href: "/programs" },
  { label: "International Exams", href: "/international-exams" },
  { label: "Teaching Methodology", href: "/teaching-methodology" },
  { label: "Course Fees", href: "/course-fees" },
  { label: "Gallery", href: "/gallery" },
  { label: "Book a Free Demo", href: "/free-demo" },
  { label: "Contact Us", href: "/contact" },
];
