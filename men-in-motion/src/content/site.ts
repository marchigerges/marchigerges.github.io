/**
 * MEN IN MOTION: single source of truth for business content.
 *
 * Rules:
 * - Only verified business information goes here. Nothing is invented.
 * - Empty fields (null / []) are hidden in production. With
 *   NEXT_PUBLIC_SHOW_PLACEHOLDERS=true, labelled placeholder slots render instead
 *   so layouts can be reviewed before real assets arrive.
 * - Every item marked VERIFY must be checked against the live site or confirmed
 *   by Dawit before launch. See CONTENT-CHECKLIST.md.
 */

export const site = {
  name: "Men in Motion",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.meninmotion.com.au").replace(/\/$/, ""),
  description:
    "Personalised fitness coaching for busy men. Training, nutrition guidance and weekly accountability from Dawit Solomon, physiotherapist and strength and conditioning coach.",
  shortDescription:
    "Personalised fitness coaching for busy men who want to get fitter, manage their weight and build habits that last.",
  locale: "en_AU",
};

/** Contact details. VERIFY: copy exactly from the live site. Null fields are hidden. */
export const contact: {
  phone: string | null;
  phoneHref: string | null;
  email: string | null;
  location: string | null;
} = {
  phone: null, // e.g. "0400 000 000"
  phoneHref: null, // e.g. "tel:+61400000000"
  email: null, // e.g. "hello@meninmotion.com.au"
  location: null, // e.g. suburb/city for in-person sessions
};

/** Social accounts. VERIFY: copy URLs from the live site. Null entries are hidden. */
export const social: { label: "Instagram" | "Facebook" | "YouTube" | "TikTok"; href: string | null }[] = [
  { label: "Instagram", href: null },
  { label: "Facebook", href: null },
];

export const founder = {
  name: "Dawit Solomon",
  role: "Founder and Head Coach",
  /** VERIFY wording of each qualification against the live site. */
  qualifications: [
    { title: "Master of Physiotherapy", detail: "Clinical training in assessment, injury and rehabilitation." },
    { title: "Bachelor of Sport and Exercise Science", detail: "The science of how bodies adapt to training." },
    { title: "Level 1 Strength and Conditioning Coach", detail: "Accredited to coach high-level athletes." },
    { title: "Certificate III and IV in Fitness", detail: "Registered personal trainer qualifications." },
  ],
  /** "Five years" is as stated on the existing website. VERIFY it is still current. */
  experience: "5 years coaching the general population",
  /**
   * Dawit's own story in his words: why he started Men in Motion.
   * Not available yet. Leave empty until supplied; the About page uses
   * qualification-led copy in the meantime rather than inventing a backstory.
   */
  story: [] as string[],
};

export const tools = [
  {
    name: "TeamBuildr",
    role: "Your training programme",
    body: "Your programme lives in the TeamBuildr app: every session, set and rep laid out, with demonstration videos for each exercise so you know exactly what good form looks like.",
  },
  {
    name: "Cronometer",
    role: "Your nutrition",
    body: "Cronometer tracks what you eat in detail, so nutrition advice is based on your actual intake rather than guesswork, and adjustments are made on real numbers.",
  },
];

export type Testimonial = {
  quote: string;
  /** Name or initials exactly as currently published. */
  name: string;
  /** Optional short context, only if it appears with the published testimonial. */
  context?: string;
  /** Optional transformation photo (with client consent), e.g. "/images/results/client-1.jpg". */
  image?: string;
  imageAlt?: string;
};

/**
 * Real client testimonials, copied verbatim from the existing website.
 * VERIFY: Empty until transferred. Never add paraphrased or invented quotes.
 */
export const testimonials: Testimonial[] = [];

/**
 * Photography slots. Set `src` to a file in /public/images once real photos
 * are supplied. Prioritise existing Men in Motion photography.
 */
export const images: Record<string, { src: string | null; alt: string; brief: string }> = {
  hero: {
    src: null,
    alt: "Dawit Solomon coaching a client through a barbell squat",
    brief: "Hero: Dawit coaching a client mid-lift, real gym, natural light. Landscape, min 2400px wide.",
  },
  founder: {
    src: null,
    alt: "Dawit Solomon, founder and head coach of Men in Motion",
    brief: "Founder portrait: Dawit in the gym, three-quarter length. Portrait, min 1600px tall.",
  },
  founderAction: {
    src: null,
    alt: "Dawit Solomon demonstrating an exercise",
    brief: "Dawit coaching or demonstrating a movement. Landscape.",
  },
  approach: {
    src: null,
    alt: "A Men in Motion client training with a kettlebell",
    brief: "Client training: functional movement, everyday build. Portrait.",
  },
  coaching: {
    src: null,
    alt: "Coach reviewing a client's exercise form",
    brief: "Coaching interaction: form feedback, close but not equipment-only. Landscape.",
  },
  consultation: {
    src: null,
    alt: "Dawit talking with a new client during a consultation",
    brief: "Conversation: Dawit and a client talking, relaxed. Landscape.",
  },
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/coaching/", label: "Coaching" },
  { href: "/our-process/", label: "Our Process" },
  { href: "/about/", label: "About" },
  { href: "/client-results/", label: "Client Results" },
];

export const primaryCta = { href: "/book/", label: "Book your free consultation" };

export const processSteps = [
  {
    title: "Introductory consultation",
    body: "A conversation about your goals, your week, what has and hasn't worked before, and what you expect from coaching.",
    detail:
      "No commitment and no sales pitch. If coaching isn't the right fit, you'll still leave with a clearer idea of where to start.",
  },
  {
    title: "Personalise your coaching",
    body: "Together we work out what you actually need and which coaching approach suits your goals, schedule and starting point.",
    detail: "Virtual, in person or a mix: the format follows your life, not the other way around.",
  },
  {
    title: "Complete your assessment",
    body: "A fitness appraisal and body measurements, plus a look at your current nutrition and the lifestyle factors that affect progress.",
    detail: "This gives us a measured baseline, so progress is something you can see rather than guess at.",
  },
  {
    title: "Get your tools",
    body: "You're set up on TeamBuildr for training and Cronometer for nutrition, with demonstration videos for your exercises.",
    detail: "Everything sits on your phone, so your programme goes wherever you train.",
  },
  {
    title: "Start your programme",
    body: "Your personalised training and nutrition plan begins, with guidance and form feedback from the start.",
    detail: "Sessions are built around the time you actually have, not an ideal week that never happens.",
  },
  {
    title: "Review and progress",
    body: "Weekly check-ins track your progress. Your programme is adjusted as you improve, plateau, or as life changes.",
    detail: "Coaching is ongoing: the plan evolves with you rather than repeating the same twelve weeks.",
  },
];

export const faqs = [
  {
    q: "Is the introductory consultation really free?",
    a: "Yes. It's a conversation to understand your goals and situation, and to see whether coaching is right for you. There's no obligation to sign up afterwards.",
  },
  {
    q: "Why isn't pricing listed on the website?",
    a: "Because coaching is built around you. The right level of support depends on your goals, schedule and whether you train virtually or in person. Options and costs are discussed openly during your consultation.",
  },
  {
    q: "I'm out of shape. Do I need to get fitter before starting?",
    a: "No. Your programme is designed around your current capabilities. The assessment exists so we can start at the right level for you.",
  },
  {
    q: "Is coaching virtual or in person?",
    a: "Both are available. Virtual coaching runs through TeamBuildr and Cronometer with weekly check-ins; in-person personal training is also an option. We'll work out the right mix in your consultation.",
  },
  {
    q: "Will I have to follow a strict diet?",
    a: "No extreme diets. Nutrition guidance is based on what you actually eat, tracked in Cronometer, and focuses on changes you can keep doing. Supplement guidance is included where it's relevant.",
  },
  {
    q: "How do I know I'm doing the exercises correctly?",
    a: "Every exercise in your programme has a demonstration video, and you'll get feedback on your form as part of your coaching.",
  },
];
