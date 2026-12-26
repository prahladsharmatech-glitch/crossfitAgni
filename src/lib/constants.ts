export interface VerifiedBusinessInfo {
  name: string;
  tagline: string;
  addressLine1: string;
  addressLine2: string;
  cityStateZip: string;
  fullAddress: string;
  phones: string[];
  email: string;
  siteUrl: string;
  mapsQueryUrl: string;
  affiliateStatus: string;
  twitterUrl: string;
  facebookUrl: string;
  instagramUrl: string;
}

export const BUSINESS: VerifiedBusinessInfo = {
  name: "CrossFit Agni",
  tagline: "Built Through Discipline. Forged in Agni.",
  addressLine1: "1st Floor, 2C-738, 2nd Cross Rd",
  addressLine2: "HRBR Layout 1st Block, Subbaiahnapalya, Banaswadi",
  cityStateZip: "Bengaluru, Karnataka 560043, India",
  fullAddress:
    "CrossFit Agni, 1st Floor, 2C-738, 2nd Cross Rd, HRBR Layout 1st Block, Subbaiahnapalya, Banaswadi, Bengaluru, Karnataka 560043, India",
  phones: ["+91 91088 50776", "+91 80950 78341"],
  email: "info@strongnslender.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://crossfitagni-ce5c.vercel.app",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=CrossFit+Agni+2C-738+2nd+Cross+Rd+HRBR+Layout+1st+Block+Subbaiahnapalya+Banaswadi+Bengaluru+560043",
  affiliateStatus: "Official CrossFit Affiliate · 10+ Years in Bengaluru",
  twitterUrl: "https://x.com/CrossFitAgni/",
  facebookUrl: "https://www.facebook.com/CrossFitAgni/",
  instagramUrl: "https://www.instagram.com/crossfitagni/",
};

export interface BatchSlot {
  code: string;
  time: string;
  period: "Morning" | "Evening";
  focus: string;
}

export const SCHEDULE_SLOTS: BatchSlot[] = [
  { code: "AM1", time: "06:00 AM – 07:00 AM", period: "Morning", focus: "Group WOD & Conditioning" },
  { code: "AM2", time: "07:00 AM – 08:00 AM", period: "Morning", focus: "Group WOD & Conditioning" },
  { code: "AM3", time: "08:00 AM – 09:00 AM", period: "Morning", focus: "Group WOD & Conditioning" },
  { code: "AM4", time: "09:00 AM – 10:00 AM", period: "Morning", focus: "Group WOD & Conditioning" },
  { code: "AM5", time: "10:00 AM – 11:00 AM", period: "Morning", focus: "Group WOD & Conditioning" },
  { code: "AM6", time: "11:00 AM – 12:00 PM", period: "Morning", focus: "Group WOD & Conditioning" },
  { code: "PM1", time: "04:00 PM – 05:00 PM", period: "Evening", focus: "Group WOD & Conditioning" },
  { code: "PM2", time: "05:00 PM – 06:00 PM", period: "Evening", focus: "Group WOD & Conditioning" },
  { code: "PM3", time: "06:00 PM – 07:00 PM", period: "Evening", focus: "Group WOD & Conditioning" },
  { code: "PM4", time: "07:00 PM – 08:00 PM", period: "Evening", focus: "Group WOD & Conditioning" },
];

export interface GlossaryItem {
  term: string;
  fullName: string;
  description: string;
}

export const CROSSFIT_GLOSSARY: GlossaryItem[] = [
  {
    term: "WOD",
    fullName: "Workout of the Day",
    description:
      "The daily coach-led functional workout combining strength, gymnastics, and metabolic conditioning.",
  },
  {
    term: "AMRAP",
    fullName: "As Many Rounds As Possible",
    description:
      "Complete as many rounds or reps of a prescribed sequence as possible within a fixed time cap.",
  },
  {
    term: "EMOM",
    fullName: "Every Minute on the Minute",
    description:
      "Perform a designated movement at the top of each minute; the remaining seconds serve as rest.",
  },
  {
    term: "MetCon",
    fullName: "Metabolic Conditioning",
    description:
      "High-output workouts engineered to build cardiovascular capacity, work ethic, and endurance.",
  },
  {
    term: "Rx'd",
    fullName: "As Prescribed",
    description:
      "Completing the workout using the standard prescribed weights and movements, always optional and scalable.",
  },
];

export const ONBOARDING_STEPS = [
  {
    number: "01",
    title: "Discover AGNI",
    description:
      "Explore our HRBR Layout training floor, hourly batch schedule, and coaching philosophy.",
  },
  {
    number: "02",
    title: "Book Your Trial",
    description:
      "Submit your preferred batch time and goal through our booking form—our team confirms directly.",
  },
  {
    number: "03",
    title: "Meet Your Coach",
    description:
      "Sit down with our coaches to discuss movement readiness, training history, and personal goals.",
  },
  {
    number: "04",
    title: "Start Training",
    description:
      "Join coach-led sessions where every movement and load is scaled to match your current level.",
  },
  {
    number: "05",
    title: "Build Your Strength",
    description:
      "Stay consistent with daily WODs, progressive strength cycles, and a disciplined community.",
  },
];

export const WHY_AGNI_ITEMS = [
  {
    index: "01",
    title: "Dedicated Coaching",
    description:
      "Led by experienced coaches focusing on movement mechanics, safety, and personalized scaling in every session.",
  },
  {
    index: "02",
    title: "10+ Years Affiliated",
    description:
      "Over a decade as a recognized CrossFit affiliate serving the Kalyan Nagar and HRBR Layout community.",
  },
  {
    index: "03",
    title: "Dawn-to-Dusk Batches",
    description:
      "Ten daily hourly batches across morning and evening windows so consistent training fits real schedules.",
  },
  {
    index: "04",
    title: "Scalable For Everyone",
    description:
      "From compound lifts to metabolic conditioning, workouts adapt intelligently from beginners to seasoned athletes.",
  },
];
