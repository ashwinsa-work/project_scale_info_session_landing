// Every customer-facing word on the page, from the approved copy. The session
// and year choices are in site-settings.json.

export const HEADER = { brand: ["Adobe", "Project Scale"], cta: "Book an info session" };

export const HERO = {
  eyebrow: "Free for students of eligible Indian colleges",
  title: "Students now get Photoshop, Express, Premiere, Firefly, Acrobat and more, free.",
  lead: "Get 20+ licensed apps and AI features with Creative Cloud Pro for students",
  note: "No charge for students of accredited higher education institutions in India.",
  primary: "Activate now",
  secondary: "Book an info session",
};

export const INCLUDED = {
  eyebrow: "What’s included",
  title: "Software, certification and a student engagement",
  lead: "Three things come with your free access, so you learn the tools, prove the skills and keep building.",
  software: {
    eyebrow: "Software",
    title: "Full Creative Cloud Pro suite, free institution-wide",
    points: [
      "20+ desktop, mobile & web apps — Photoshop, Illustrator, Premiere Pro, Acrobat Pro, Adobe Express and more.",
      "Adobe Firefly generative AI (standard + 25 premium credits/month)",
      "100GB cloud storage for every licensed user.",
    ],
    apps: ["Acrobat", "Photoshop", "Premiere Pro", "Express", "Illustrator", "and more"],
  },
  certification: {
    eyebrow: "Certification",
    title: "Free industry-recognized courses & certificates*",
    body: "Through Adobe Digital Academy's partnership with NASSCOM FutureSkills Prime (with MeitY), students get free AI-first courses and certifications in design, video, animation and marketing — credentials that help them stand out for AI-first careers.",
    footnote: "*free of cost till March 2027",
    link: "Explore Adobe courses",
  },
  engagement: {
    eyebrow: "Student engagement",
    title: "Workshops, community and opportunities",
    body: "Live Training sessions, workshops and events, a student community, virtual internships and hackathons",
  },
};

export const PROGRAM = {
  eyebrow: "Beyond the software",
  title: "A program that keeps going",
  lead: "A curated calendar runs through the year so you keep learning and have things to put in your portfolio.",
  items: [
    { when: "Month 1", title: "Learn the basics.", body: "Activation, onboarding and Adobe-led training." },
    {
      when: "Month 2",
      title: "Get certified.",
      body: "Certification and your first portfolio project.",
      link: { label: "Suggested course to start with - foundation", to: "foundationCourseUrl" as const },
    },
    { when: "Every month", title: "Workshops and events.", body: "Live sessions and community meetups, on campus and online." },
    { when: "Every quarter", title: "Internships and hackathons.", body: "Virtual internship openings and creative hackathons." },
  ],
};

export const FIRST_DAYS = {
  eyebrow: "Your first 15 days",
  title: "From sign-in to certified",
  lead: "Each step builds on the one before it. Nothing here needs prior design experience.",
  steps: [
    {
      day: "Day 0",
      title: "Activate your Creative Cloud Pro",
      body: "Sign in on Adobe.com with your college email and finish activation. This unlocks every app and the rest of the program.",
      action: { label: "Activate now", kind: "activate" as const },
    },
    {
      day: "Day 1",
      title: "Attend the info session by the Adobe team",
      body: "Join a live session with the Adobe team. See how to get started with the apps and ask your questions.",
      action: { label: "Book your session", kind: "book" as const },
    },
    {
      day: "Day 15",
      title: "Get career-ready certification",
      body: "Take a certification through NASSCOM FutureSkills Prime to show recruiters you have the skills, not just the software.",
      action: { label: "Explore Adobe courses", kind: "courses" as const },
    },
    {
      day: "After that",
      title: "Stay in the loop",
      body: "Give us consent in the activation journey for us to reach out to you with the latest update about the program or check this link regularly for upcoming sessions and events",
    },
  ],
};

export const BOOKING = {
  eyebrow: "Info session booking",
  title: "Join a 30-minute session.",
  lead: "Sessions are online. Pick any slot that suits you.",
  fields: {
    name: "Full name",
    email: "College email",
    college: "College name",
    year: "Year of study",
    session: "Choose a session (IST, online)",
  },
  consent: "I am 18+ and I am giving consent to reminders on email.",
  submit: "Reserve my seat",
  confirmation: "You are booked in. We will email you the joining link before the session.",
  error: "Something went wrong. Please try again.",
};
