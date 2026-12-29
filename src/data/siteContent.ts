export interface MethodologyStep {
  step: string;
  title: string;
  description: string;
  focus: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Piano" | "Guitar" | "Drums" | "Keyboard" | "Carnatic Vocal";
  type: "image" | "showcase";
  src: string;
  alt: string;
  caption: string;
  context: string;
}

export interface ExamBoard {
  name: string;
  fullName: string;
  instruments: string[];
  gradeRange: string;
  description: string;
  highlights: string[];
}

export const WHY_CHOOSE_ITEMS = [
  {
    title: "Structured Learning",
    description:
      "Clear module-by-module syllabi across all five programs so students and parents always know what comes next.",
  },
  {
    title: "Practical & Theoretical Balance",
    description:
      "Technique and musical expression develop alongside notation, harmony, ear training, and rhythmic literacy.",
  },
  {
    title: "Individual Learning Pathways",
    description:
      "Every student starts with an assessment to match age, pace, skill level, and musical aspirations.",
  },
  {
    title: "Performance Development",
    description:
      "Regular assessments, mock examinations, and student recital sessions cultivate genuine stage confidence.",
  },
];

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    step: "01",
    title: "Initial Student Assessment",
    description:
      "Every prospective learner begins with a welcoming one-on-one demo and diagnostic session to understand their comfort and musical familiarity.",
    focus: "Diagnostic Listening & Comfort",
  },
  {
    step: "02",
    title: "Identification of Current Musical Level",
    description:
      "Our faculty evaluates rhythmic awareness, pitch recognition, posture, and prior musical knowledge without pressure.",
    focus: "Baseline Level Mapping",
  },
  {
    step: "03",
    title: "Individual Learning Plan",
    description:
      "A tailored roadmap is shaped around the learner's age, current level, learning speed, and personal or examination goals.",
    focus: "Age & Goal Alignment",
  },
  {
    step: "04",
    title: "Structured Live Lessons",
    description:
      "Guided interactive sessions deliver step-by-step demonstrations, technique refinement, and real-time corrections.",
    focus: "Guided Live Instruction",
  },
  {
    step: "05",
    title: "Practical Exercises, Homework & Assignments",
    description:
      "Focused practice routines between classes reinforce muscle memory, reading fluency, and repertoire accuracy.",
    focus: "Reinforced Daily Practice",
  },
  {
    step: "06",
    title: "Periodic Assessments",
    description:
      "Scheduled checkpoints measure technical growth, musical understanding, and performance readiness across modules.",
    focus: "Milestone Checkpoints",
  },
  {
    step: "07",
    title: "Individual Teacher Feedback",
    description:
      "Actionable, constructive guidance highlights strengths and pinpoints next technical priorities for both students and parents.",
    focus: "Constructive Mentorship",
  },
  {
    step: "08",
    title: "Progress Tracking & Final Course Evaluation",
    description:
      "Comprehensive progress reports document mastery across modules, recitals, and optional international grade readiness.",
    focus: "Documented Mastery",
  },
];

export const ASSESSMENT_AREAS = [
  {
    area: "Practical Performance",
    detail: "Tone control, posture, articulation, and expressive delivery of repertoire.",
  },
  {
    area: "Technical Development",
    detail: "Scales, rudiments, finger independence, vocal agility, and coordination.",
  },
  {
    area: "Music Theory Knowledge",
    detail: "Notation fluency, scales, chords, harmonic grammar, or Raga/Tala theory.",
  },
  {
    area: "Rhythm and Timing",
    detail: "Internal pulse stability, subdivisions, Tala precision, and ensemble feel.",
  },
  {
    area: "Ear Training",
    detail: "Interval recognition, Shruti/Swara alignment, and melodic/rhythmic playback.",
  },
  {
    area: "Sight-Reading (Where Applicable)",
    detail: "Reading unfamiliar scores fluently at first glance for instrumentalists.",
  },
  {
    area: "Assignment Completion",
    detail: "Consistency in guided weekly exercises, repertoire practice, and prep work.",
  },
  {
    area: "Overall Musical Progress",
    detail: "Holistic growth in confidence, musicality, and readiness for next modules.",
  },
];


export const ASSESSMENT_HIGHLIGHTS = [
  {
    title: "Assignment-Based Learning",
    description:
      "Students receive assignments and examination instructions based on their completed lessons and learning level.",
  },
  {
    title: "Video Performance Submission",
    description:
      "Students record their musical performances and submit videos through the dedicated examination interface.",
  },
  {
    title: "Teacher Evaluation",
    description:
      "Teachers evaluate musical accuracy, rhythm, timing, technique and overall understanding.",
  },
  {
    title: "Marks & Feedback",
    description:
      "Students receive assessment marks and individual feedback to understand their performance.",
  },
  {
    title: "Progress History",
    description:
      "Previous assessment submissions and evaluation records help students follow their musical development.",
  },
];

export const ASSESSMENT_PROGRAMS = [
  "Piano",
  "Guitar",
  "Drums",
  "Keyboard",
  "Carnatic Vocal",
];


export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Piano",
    category: "Piano",
    type: "image",
    src: "/images/piano.webp",
    alt: "Piano learning session",
    caption: "Piano practice and musical development.",
    context: "Piano Program",
  },
  {
    id: "gal-2",
    title: "Piano Performance",
    category: "Piano",
    type: "image",
    src: "/images/piano1.webp",
    alt: "Piano performance session",
    caption: "Developing piano performance skills.",
    context: "Piano Program",
  },
  {
    id: "gal-3",
    title: "Guitar",
    category: "Guitar",
    type: "image",
    src: "/images/guitar.webp",
    alt: "Guitar learning session",
    caption: "Guitar techniques and musical practice.",
    context: "Guitar Program",
  },
  {
    id: "gal-4",
    title: "Guitar Performance",
    category: "Guitar",
    type: "image",
    src: "/images/guitar1.webp",
    alt: "Guitar performance session",
    caption: "Developing guitar performance skills.",
    context: "Guitar Program",
  },
  {
    id: "gal-5",
    title: "Drums",
    category: "Drums",
    type: "image",
    src: "/images/drums.webp",
    alt: "Drum learning session",
    caption: "Rhythm, coordination, and drumming practice.",
    context: "Drums Program",
  },
  {
    id: "gal-6",
    title: "Drum Performance",
    category: "Drums",
    type: "image",
    src: "/images/drums1.webp",
    alt: "Drum performance session",
    caption: "Developing rhythmic precision and coordination.",
    context: "Drums Program",
  },
  {
    id: "gal-7",
    title: "Keyboard",
    category: "Keyboard",
    type: "image",
    src: "/images/keyboard.webp",
    alt: "Keyboard learning session",
    caption: "Keyboard techniques and musical learning.",
    context: "Keyboard Program",
  },
  {
    id: "gal-8",
    title: "Keyboard Performance",
    category: "Keyboard",
    type: "image",
    src: "/images/keyboard1.webp",
    alt: "Keyboard performance session",
    caption: "Developing keyboard performance skills.",
    context: "Keyboard Program",
  },
  {
    id: "gal-9",
    title: "Carnatic Vocal",
    category: "Carnatic Vocal",
    type: "image",
    src: "/images/vocal.webp",
    alt: "Carnatic vocal learning session",
    caption: "Traditional Carnatic vocal music practice.",
    context: "Carnatic Vocal Program",
  },
  {
    id: "gal-10",
    title: "Carnatic Vocal Performance",
    category: "Carnatic Vocal",
    type: "image",
    src: "/images/vocal1.webp",
    alt: "Carnatic vocal performance session",
    caption: "Developing classical vocal expression.",
    context: "Carnatic Vocal Program",
  },
];

export const TESTIMONIALS_PLACEHOLDER = [
  {
    quote:
      "ZUNOOO has made learning piano a wonderful experience. The lessons are well-structured, and the teaching approach makes even difficult concepts easier to understand. I've noticed great improvement in my skills and confidence.",
    author: "Vamsi Krishna",
    role: "Piano Student, Age 19",
  },
  {
    quote:
      "I always wanted to learn guitar, and ZUNOOO helped me build a strong foundation from the basics.The classes are engaging, practical, and easy to follow. I really enjoy every session!",
    author: "Narendra Kumar",
    role: "Guitar Student, Age 22",
  },
  {
    quote:
      "The Carnatic vocal classes provide a structured learning experience with a strong focus on musical fundamentals. The teaching method helps me understand ragas, swaras, and traditional compositions step by step.",
    author: "Ananya Reddy",
    role: "Carnatic Vocal Student, Age 20",
  },
];
