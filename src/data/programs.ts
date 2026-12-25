export interface CurriculumModule {
  number: string;
  title: string;
  summary: string;
  focusPoints: string[];
}

export interface ProgramFAQ {
  question: string;
  answer: string;
}

export interface ProgramData {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  summary: string;
  introduction: string;
  whoCanJoin: string;
  image: string;
  imageAlt: string;
  examPrepared: boolean;
  examNote?: string;
  courseSpecificNote?: string;
  modules: CurriculumModule[];
  outcomes: string[];
  opportunities: string[];
  faqs: ProgramFAQ[];
}

export const PROGRAMS: ProgramData[] = [
  {
    slug: "piano",
    name: "Piano Master Program",
    shortName: "Piano",
    tagline: "Discover the Art of Piano. Develop the Skills of a Musician.",
    summary:
      "Structured classical and contemporary piano training covering notation, scales, harmony, expressive phrasing, and graded exam preparation.",
    introduction:
      "The Piano Master Program guides learners from foundational posture and key familiarity through confident musicianship. Students build fluent sight-reading, theoretical understanding, and expressive stage command at an individualized pace.",
    whoCanJoin:
      "Designed for children, teenagers, and adults across beginner, intermediate, and advancing levels. Learning pathways are tailored after an initial assessment.",
    image: "/images/program-piano.jpg",
    imageAlt:
      "Pianist hands playing a polished grand piano bathed in warm golden light",
    examPrepared: true,
    examNote:
      "Includes optional preparation pathways for ABRSM, Trinity College London, and Rockschool (RSL Awards) graded piano examinations.",
    modules: [
      {
        number: "Module 01",
        title: "Piano Fundamentals",
        summary:
          "Posture, balanced hand shape, finger independence, keyboard topography, and relaxed tone production.",
        focusPoints: [
          "Ergonomic seating and wrist alignment",
          "Five-finger positioning and touch control",
          "Keyboard geography and dynamic awareness",
        ],
      },
      {
        number: "Module 02",
        title: "Music Reading and Notation",
        summary:
          "Fluent treble and bass clef reading, rhythmic subdivision, articulations, and score navigation.",
        focusPoints: [
          "Grand staff fluency across clefs",
          "Time signatures, rests, and dynamic markings",
          "Progressive sight-reading exercises",
        ],
      },
      {
        number: "Module 03",
        title: "Scales and Technical Development",
        summary:
          "Major, minor, and chromatic scale patterns, arpeggios, broken chords, and evenness of articulation.",
        focusPoints: [
          "Thumb-under passage work and wrist flexibility",
          "Parallel and contrary motion studies",
          "Finger strength and velocity control",
        ],
      },
      {
        number: "Module 04",
        title: "Chords and Harmony",
        summary:
          "Triads, inversions, seventh chords, cadences, and functional harmonic progression analysis.",
        focusPoints: [
          "Chord voicings and smooth voice leading",
          "Accompaniment patterns and left-hand styles",
          "Applied music theory at the keyboard",
        ],
      },
      {
        number: "Module 05",
        title: "Rhythm and Musical Expression",
        summary:
          "Inner pulse, phrasing, pedalling technique, rubato sensitivity, and expressive dynamic shaping.",
        focusPoints: [
          "Damper and una corda pedal control",
          "Cantabile melody projection over accompaniment",
          "Rhythmic precision with and without metronome",
        ],
      },
      {
        number: "Module 06",
        title: "Classical and Contemporary Piano",
        summary:
          "Curated repertoire spanning Baroque, Classical, Romantic, and modern contemporary piano works.",
        focusPoints: [
          "Stylistic interpretation across eras",
          "Repertoire memorization strategies",
          "Balanced phrasing and structural awareness",
        ],
      },
      {
        number: "Module 07",
        title: "Advanced Piano Development",
        summary:
          "Concert-level repertoire refinement, polyphonic clarity, stage readiness, and mock exam mastery.",
        focusPoints: [
          "Advanced etudes and multi-voice independence",
          "Mock graded assessments and recitals",
          "Individual artistic voice and confidence",
        ],
      },
    ],
    outcomes: [
      "Strong piano-playing techniques",
      "Music reading and notation skills",
      "Music theory, chords and harmony understanding",
      "Rhythm and timing accuracy",
      "Musical expression and performance confidence",
    ],
    opportunities: [
      "International piano grade examination preparation",
      "Mock examinations and performance assessments",
      "Student recitals and individual progress reports",
    ],
    faqs: [
      {
        question: "Do I need an acoustic piano to begin the Piano Master Program?",
        answer:
          "An 88-key weighted digital piano with a sustain pedal is suitable for starting and intermediate study, while acoustic pianos offer ideal hammer response for advanced grades.",
      },
      {
        question: "Can students prepare for ABRSM or Trinity Piano exams?",
        answer:
          "Yes. Students seeking international certification can follow structured preparation for ABRSM, Trinity College London, or Rockschool (RSL Awards) graded exams, subject to board entry rules.",
      },
      {
        question: "Is the program suitable for complete beginners?",
        answer:
          "Yes. Every learner starts with an initial assessment so Module 01 and subsequent modules match their age, comfort level, and goals.",
      },
    ],
  },
  {
    slug: "guitar",
    name: "Guitar Master Program",
    shortName: "Guitar",
    tagline: "From Your First Chord to Confident Guitar Performance.",
    summary:
      "Comprehensive fretboard mastery combining chord fluency, rhythmic strumming, music theory, lead techniques, and diverse musical styles.",
    introduction:
      "The Guitar Master Program takes learners systematically from foundational fretwork and clean chord transitions to expressive lead playing and full-song performance across genres.",
    whoCanJoin:
      "Open to children, teenagers, and adults — whether picking up a guitar for the first time or refining intermediate technique and theory.",
    image: "/images/program-guitar.jpg",
    imageAlt:
      "Handcrafted classical acoustic guitar in warm golden studio light",
    examPrepared: true,
    examNote:
      "Includes optional preparation pathways for ABRSM, Trinity College London, and Rockschool (RSL Awards) guitar grade examinations.",
    modules: [
      {
        number: "Module 01",
        title: "Guitar Fundamentals",
        summary:
          "Instrument anatomy, tuning fluency, fretting hand posture, picking ergonomics, and open-string control.",
        focusPoints: [
          "Left-hand finger placement and buzz-free fretting",
          "Alternate picking and fingerstyle posture",
          "String naming and foundational tuning",
        ],
      },
      {
        number: "Module 02",
        title: "Chords and Rhythm",
        summary:
          "Open chords, barre transitions, strumming subdivisions, syncopation, and clean accompaniment.",
        focusPoints: [
          "Smooth chord changes in time",
          "Groove-driven strumming and muting control",
          "Song accompaniment across time signatures",
        ],
      },
      {
        number: "Module 03",
        title: "Music Theory for Guitar",
        summary:
          "Fretboard interval mapping, key signatures, chord construction, and reading standard notation and tablature.",
        focusPoints: [
          "Notes across the entire fretboard",
          "Diatonic chord families and progressions",
          "Tablature and staff notation fluency",
        ],
      },
      {
        number: "Module 04",
        title: "Scales and Lead Guitar",
        summary:
          "Major, minor, and pentatonic scale positions, melodic phrasing, and foundational improvisation.",
        focusPoints: [
          "Connecting scale boxes cleanly across positions",
          "Melodic motifs and call-and-response phrasing",
          "Developing ear-to-fretboard accuracy",
        ],
      },
      {
        number: "Module 05",
        title: "Advanced Guitar Techniques",
        summary:
          "Hammer-ons, pull-offs, slides, expressive string bending, vibrato, and fingerstyle independence.",
        focusPoints: [
          "Articulation precision and dynamic nuance",
          "Speed and coordination synchronization",
          "Clean muting for expressive clarity",
        ],
      },
      {
        number: "Module 06",
        title: "Musical Styles",
        summary:
          "Stylistic studies across acoustic fingerstyle, pop, rock, blues, and classical guitar repertoire.",
        focusPoints: [
          "Genre-specific tone and rhythmic feel",
          "Arrangement studies for solo and ensemble play",
          "Repertoire building with authentic phrasing",
        ],
      },
      {
        number: "Module 07",
        title: "Performance and Musical Development",
        summary:
          "Stage readiness, backing-track tight ensemble feel, mock grade assessments, and recital preparation.",
        focusPoints: [
          "Full-piece stamina and poise",
          "Mock exams and individual progress evaluation",
          "Live student showcase readiness",
        ],
      },
    ],
    outcomes: [
      "Guitar fundamentals and chord knowledge",
      "Rhythm, timing and fretboard understanding",
      "Lead guitar techniques",
      "Music theory knowledge",
      "Song performance ability",
    ],
    opportunities: [
      "International guitar grade examination preparation",
      "Mock examinations and performance assessments",
      "Student recitals and individual progress reports",
    ],
    faqs: [
      {
        question: "Should beginners start on acoustic, classical, or electric guitar?",
        answer:
          "Learners can begin on classical (nylon-string), steel-string acoustic, or electric guitar depending on comfort and musical goals — we advise during your free demo class.",
      },
      {
        question: "Do students learn both chords and lead guitar?",
        answer:
          "Yes. Rhythm chording, music theory, fretboard mapping, and lead soloing techniques are all built into the seven-module progression.",
      },
      {
        question: "Are international guitar exams supported?",
        answer:
          "Yes, we offer structured grade preparation for ABRSM, Trinity College London, and Rockschool (RSL Awards).",
      },
    ],
  },
  {
    slug: "drums",
    name: "Drums Master Program",
    shortName: "Drums",
    tagline: "Build Rhythm. Develop Precision. Become a Confident Drummer.",
    summary:
      "Precision drumming curriculum focused on rudiments, limb independence, groove vocabulary, fills, and live band performance.",
    introduction:
      "The Drums Master Program develops rock-solid internal timing, balanced stick control, and four-limb coordination so learners can anchor contemporary styles and graded exam pieces with confidence.",
    whoCanJoin:
      "Suitable for children, teenagers, and adults — from first-time rhythm learners starting on a practice pad to advancing kit players.",
    image: "/images/program-drums.svg",
    imageAlt:
      "Acoustic drum kit illustration in Warm Gold and Ivory editorial linework",
    examPrepared: true,
    examNote:
      "Includes optional preparation pathways for Trinity College London and Rockschool (RSL Awards) drum grade examinations.",
    modules: [
      {
        number: "Module 01",
        title: "Introduction to Drums",
        summary:
          "Kit setup ergonomics, matched and traditional grip basics, rebound stroke mechanics, and rhythm notation.",
        focusPoints: [
          "Stick balance and wrist rebound control",
          "Bass drum and hi-hat foot posture",
          "Reading drum staff notation",
        ],
      },
      {
        number: "Module 02",
        title: "Drum Rudiments",
        summary:
          "Essential single strokes, double strokes, paradiddles, flams, and drags applied from practice pad to kit.",
        focusPoints: [
          "Even dynamic control between hands",
          "Accent placement and ghost-note sensitivity",
          "Moving rudiments creatively across toms",
        ],
      },
      {
        number: "Module 03",
        title: "Rhythm and Timing",
        summary:
          "Subdivision mastery across quarter, eighth, triplet, and sixteenth notes with strict metronome alignment.",
        focusPoints: [
          "Internal clock strengthening",
          "Subdivision transitions without tempo drift",
          "Odd-time pulse familiarity",
        ],
      },
      {
        number: "Module 04",
        title: "Basic Drum Grooves",
        summary:
          "Foundational rock, pop, funk, and shuffle grooves building steady kick-snare-hi-hat coordination.",
        focusPoints: [
          "Consistent backbeat pocket and feel",
          "Hi-hat barks, ride patterns, and dynamic balance",
          "Playing smoothly alongside backing tracks",
        ],
      },
      {
        number: "Module 05",
        title: "Drum Fills and Techniques",
        summary:
          "Musical transitions, phrase-ending fills, linear phrasing, and seamless return to the downbeat.",
        focusPoints: [
          "One-beat to multi-bar fill construction",
          "Dynamic crash punctuation",
          "Linear hand-foot combinations",
        ],
      },
      {
        number: "Module 06",
        title: "Musical Styles",
        summary:
          "Genre vocabulary covering rock, funk, jazz swing, blues, Latin grooves, and modern contemporary styles.",
        focusPoints: [
          "Authenticity of groove and cymbal articulation",
          "Chart reading for ensemble pieces",
          "Dynamic accompaniment sensitivity",
        ],
      },
      {
        number: "Module 07",
        title: "Advanced Drumming",
        summary:
          "Complex independence, solo construction, stage stamina, and mock graded examination performances.",
        focusPoints: [
          "Four-way limb independence studies",
          "Mock graded drum exams and assessments",
          "Live performance poise and musical leadership",
        ],
      },
    ],
    outcomes: [
      "Strong rhythmic understanding",
      "Hand and foot coordination",
      "Stick control and timing accuracy",
      "Musical independence",
      "Groove and fill techniques",
      "Live performance confidence",
    ],
    opportunities: [
      "International drums grade examination preparation",
      "Rudiment assessments and mock examinations",
      "Performance training and student progress reports",
    ],
    faqs: [
      {
        question: "Can I start learning drums with just a practice pad?",
        answer:
          "You can begin grip, timing, and Module 02 rudiments on a practice pad, though access to an acoustic or electronic drum kit is recommended as you progress into grooves.",
      },
      {
        question: "Are drum grade exams included in preparation?",
        answer:
          "Yes. Students who choose certification can prepare for graded exams with Trinity College London or Rockschool (RSL Awards).",
      },
      {
        question: "How is timing and coordination evaluated?",
        answer:
          "Through periodic rudiment assessments, metronome play-alongs, backing-track evaluations, and detailed teacher progress reports.",
      },
    ],
  },
  {
    slug: "keyboard",
    name: "Keyboard Master Program",
    shortName: "Keyboard",
    tagline: "Explore Music, Creativity and Technology Through Keyboard.",
    summary:
      "Versatile keyboard mastery blending notation, chords, two-hand coordination, rhythm accompaniment features, and creative arrangement.",
    introduction:
      "The Keyboard Master Program empowers learners to read music, harmonize melodies, and harness modern electronic keyboard voices, styles, and rhythm accompaniment for dynamic solo performances.",
    whoCanJoin:
      "Ideal for children, teens, and adult learners seeking an approachable, creative, and structured modern instrument pathway.",
    image: "/images/program-keyboard.jpg",
    imageAlt:
      "Modern weighted stage keyboard in a warm golden-lit music studio",
    examPrepared: false,
    modules: [
      {
        number: "Module 01",
        title: "Keyboard Fundamentals",
        summary:
          "Hand posture, finger numbering, note recognition across octaves, and expressive touch sensitivity.",
        focusPoints: [
          "Correct finger curvature and relaxed wrists",
          "Key landmarks and tonal awareness",
          "Essential instrument controls and setup",
        ],
      },
      {
        number: "Module 02",
        title: "Music Reading",
        summary:
          "Treble clef melody reading, chord symbol recognition, rhythm values, and structured notation fluency.",
        focusPoints: [
          "Staff reading paired with chord charts",
          "Time signatures and rhythmic counting",
          "Sight-reading short melodic pieces",
        ],
      },
      {
        number: "Module 03",
        title: "Scales and Technical Skills",
        summary:
          "Major and minor scales, finger agility drills, and smooth two-hand coordination exercises.",
        focusPoints: [
          "Smooth scale fingerings and crossovers",
          "Independent left- and right-hand synchronization",
          "Clean articulation and even tempo",
        ],
      },
      {
        number: "Module 04",
        title: "Chords and Accompaniment",
        summary:
          "Major, minor, and seventh chords, inversions, and rich left-hand accompaniment patterns.",
        focusPoints: [
          "Single-finger vs. full-fingered chord voicings",
          "Arpeggiated and rhythmic comping patterns",
          "Harmonizing melodies smoothly",
        ],
      },
      {
        number: "Module 05",
        title: "Rhythm and Keyboard Features",
        summary:
          "Using rhythm styles, intros, fills, dual/split keyboard voices, and tempo synchronization musically.",
        focusPoints: [
          "Selecting authentic voices and layered textures",
          "Triggering style variations cleanly in time",
          "Balancing accompaniment volume with lead melody",
        ],
      },
      {
        number: "Module 06",
        title: "Songs and Performance",
        summary:
          "Performing full songs across contemporary, film, and light classical styles with expressive dynamics.",
        focusPoints: [
          "Complete song form and stage transitions",
          "Playing smoothly with live rhythm backing",
          "Confidence in solo presentations",
        ],
      },
      {
        number: "Module 07",
        title: "Creative Keyboard Skills",
        summary:
          "Personal arrangement design, melodic improvisation, transposition, and creative composition foundations.",
        focusPoints: [
          "Customizing intros, endings, and sound layers",
          "Improvising over chord progressions",
          "Presenting original arrangements",
        ],
      },
    ],
    outcomes: [
      "Keyboard playing techniques",
      "Music theory foundations",
      "Melody and chord understanding",
      "Two-hand coordination",
      "Rhythm and accompaniment skills",
      "Creative musical expression",
    ],
    opportunities: [
      "Periodic performance assessments and feedback",
      "Student recitals and showcase sessions",
      "Individual progress reports and creative evaluations",
    ],
    faqs: [
      {
        question: "How is the Keyboard Master Program different from Piano?",
        answer:
          "Piano focuses deeply on grand-staff acoustic piano technique, classical/contemporary repertoire, and international piano grades, while Keyboard blends melody, chord-chart accompaniment, rhythm styles, and modern arrangement features.",
      },
      {
        question: "What kind of keyboard is recommended for practice?",
        answer:
          "A 61-key touch-sensitive keyboard with built-in accompaniment styles and sustain pedal support is ideal for learning all seven modules.",
      },
      {
        question: "Can learners arrange their favourite songs in this program?",
        answer:
          "Yes! Modules 04 through 07 specifically teach learners to combine melody, chord inversions, voice layering, and rhythm styles for complete arrangements.",
      },
    ],
  },
  {
    slug: "carnatic-vocal",
    name: "Carnatic Vocal Master Program",
    shortName: "Carnatic Vocal",
    tagline:
      "Discover the Beauty of Carnatic Music. Build a Strong Classical Foundation.",
    summary:
      "Authentic 12-module Carnatic classical vocal curriculum progressing from Sarali Varisai and Alankaras through Varnams, Ragas, Kritis, and Manodharma.",
    introduction:
      "Grounded in traditional South Indian classical pedagogy, the Carnatic Vocal Master Program nurtures pure Shruti alignment, swara precision, rhythmic Tala command, and soulful expressive rendering of classical compositions.",
    whoCanJoin:
      "Open to children, teenagers, and adults with a sincere interest in South Indian classical vocal music — from complete beginners to advancing vocalists.",
    image: "/images/program-carnatic-vocal.jpg",
    imageAlt:
      "Handcrafted wooden Carnatic tanpura beside a glowing brass lamp against an ivory wall",
    examPrepared: false,
    courseSpecificNote:
      "This program is exclusively for Carnatic vocal training. Western vocal training is not offered.",
    modules: [
      {
        number: "Module 01",
        title: "Introduction to Carnatic Music",
        summary:
          "Foundations of Nada, Shruti alignment with Tanpura, Sapta Swaras, and classical vocal posture and breath.",
        focusPoints: [
          "Understanding Shruti and tonic stability (Sa-Pa-Sa)",
          "Vocal warm-ups, breath support, and clear vowel projection",
          "Introduction to Swarasthanas and Tala pulse",
        ],
      },
      {
        number: "Module 02",
        title: "Sarali Varisai",
        summary:
          "Foundational sequential swara exercises in Mayamalavagowla across three speeds (Kalams).",
        focusPoints: [
          "Accurate pitch placement of basic swaras",
          "Steady Adi Tala hand gestures",
          "Speed control across 1st, 2nd, and 3rd speeds",
        ],
      },
      {
        number: "Module 03",
        title: "Janta Varisai",
        summary:
          "Paired-note vocal exercises strengthening voice agility, gamaka readiness, and tonal crispness.",
        focusPoints: [
          "Distinct articulation of twin swaras",
          "Breath management in rapid repetitions",
          "Sustaining pitch accuracy across speeds",
        ],
      },
      {
        number: "Module 04",
        title: "Datu Varisai",
        summary:
          "Jumping-note patterns cultivating interval accuracy, vocal flexibility, and confident swara navigation.",
        focusPoints: [
          "Clean leaps across non-adjacent swaras",
          "Avoiding pitch slide when jumping intervals",
          "Strengthening mental swara visualization",
        ],
      },
      {
        number: "Module 05",
        title: "Alankaras",
        summary:
          "Sapta Tala Alankaras mastering the seven classical tala structures across multiple speeds.",
        focusPoints: [
          "Executing Dhruva, Matya, Rupaka, Jhampa, Triputa, Ata, and Eka Talas",
          "Syncing vocal phrases to varying tala lengths",
          "Multi-tempo rhythmic discipline",
        ],
      },
      {
        number: "Module 06",
        title: "Geethams",
        summary:
          "First melodic compositions introducing raga character, sahitya (lyrics), and simple classical form.",
        focusPoints: [
          "Transitioning from pure swara exercises to lyrical melodies",
          "Maintaining raga lakshana in Pillari and Ghana Raga Geethams",
          "Balanced diction and phrasing",
        ],
      },
      {
        number: "Module 07",
        title: "Swarajathis",
        summary:
          "Extended compositional structures featuring pallavi, anupallavi, and rhythmic charanam patterns.",
        focusPoints: [
          "Expressive swara-sahitya coordination",
          "Developing stamina for longer pieces",
          "Introductory raga gamaka ornamentation",
        ],
      },
      {
        number: "Module 08",
        title: "Varnams",
        summary:
          "Tana and Pada Varnams in two speeds, building technical mastery, gamaka command, and raga depth.",
        focusPoints: [
          "Authentic gamaka nuances and phrasing",
          "Executing Adi and Ata Tala Varnams in dual speeds",
          "Bridging foundational training to concert repertoire",
        ],
      },
      {
        number: "Module 09",
        title: "Raga and Tala Development",
        summary:
          "Deep study of Melakarta and Janya ragas, arohana-avarohana grammar, and intricate tala cycles.",
        focusPoints: [
          "Identifying distinctive raga phrases (Prayogas)",
          "Understanding Melakarta classification",
          "Confident handling of Misra Chapu, Khanda Chapu, and Rupaka Talas",
        ],
      },
      {
        number: "Module 10",
        title: "Kriti Learning",
        summary:
          "Repertoire of classical Kritis with sangathis (melodic variations), lyrical nuance, and bhava.",
        focusPoints: [
          "Rendering progressive sangathis with clarity",
          "Understanding composer styles and sahitya meaning",
          "Expressive devotion and tonal beauty",
        ],
      },
      {
        number: "Module 11",
        title: "Advanced Carnatic Vocal Techniques",
        summary:
          "Foundations in Manodharma Sangeetham: Raga Alapana, Kalpana Swaras, and Neraval essentials.",
        focusPoints: [
          "Improvising structured raga outlines",
          "Spontaneous Kalpana Swara patterns landing on Eduppu",
          "Vocal control across three octaves (Sthayis)",
        ],
      },
      {
        number: "Module 12",
        title: "Performance and Stage Training",
        summary:
          "Concert-format pacing, Shruti-box/Tanpura stage balance, audience poise, and recital presentations.",
        focusPoints: [
          "Curating a cohesive classical recital repertoire",
          "Stage presence and microphone/acoustic projection",
          "Practical assessment and competition readiness",
        ],
      },
    ],
    outcomes: [
      "Strong Carnatic music foundations",
      "Accurate Shruti and Swara identification",
      "Improved vocal control and flexibility",
      "Understanding of Ragas and Talas",
      "Knowledge of traditional compositions",
      "Ability to sing Geethams, Varnams and Kritis",
      "Foundations in Manodharma Sangeetham",
      "Classical music performance confidence",
    ],
    opportunities: [
      "Carnatic music performance sessions",
      "Individual progress reports and practical assessments",
      "Student competitions and stage performance opportunities",
      "Advanced Carnatic music training",
    ],
    faqs: [
      {
        question: "Does ZUNOOO teach Western vocals or pop singing?",
        answer:
          "No. This vocal program is exclusively dedicated to traditional Carnatic vocal training. Western vocal training is not offered.",
      },
      {
        question: "Do students need prior classical music experience?",
        answer:
          "No prior experience is needed. Beginners start from Module 01 (Shruti, Sapta Swaras, and Sarali Varisai), while learners with previous training are placed appropriately after assessment.",
      },
      {
        question: "At what stage are Varnams and Manodharma introduced?",
        answer:
          "Varnams are covered in Module 08 once Geethams and Swarajathis are secure, and foundational Manodharma Sangeetham (Alapana, Neraval, Kalpana Swaras) is introduced in Module 11.",
      },
    ],
  },
];

export function getProgramBySlug(slug: string): ProgramData | undefined {
  return PROGRAMS.find((program) => program.slug === slug);
}
