// Shared site data. Update links and the current exam here and every page
// picks up the change.

export const SITE_URL = "https://mitosisphere.org";

export const links = {
  discord: "https://discord.com/invite/Sq3nTXyS6D",
  instagram: "https://www.instagram.com/mitosisphere/",
  email: "mitosisphere@gmail.com",
  techEmail: "aarnavsuwal@gmail.com",
  staffApplication: "https://forms.gle/jePabrYs13KvFSqt9",
  mentorshipApplication:
    "https://docs.google.com/forms/d/e/1FAIpQLSeNus46S6bVyhOg34M5q6AKYT6MIoIsTjNDT9EixfXXbRxBCw/viewform",
  updatesSignup: "https://forms.gle/7oaq31kiAhSstxwY6",
  guide: "https://guide.mitosisphere.org",
  rules: "/rules.pdf",
  bioBowlPackets:
    "https://drive.google.com/drive/folders/1gE4E0yDEKsnk9jYXM4ORd59xIVn2EmE4?usp=sharing",
};

// The exam currently featured on the home and competitions pages.
export const currentExam = {
  name: "Winter p+q=1 Opens Exam",
  status: "Registration open",
  registerUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSfvz0A6KJ-w-PZnE0HFdQbkCSOZcAdx2VlmRnZpPiJSIZNUOw/viewform?usp=header",
  date: "Testing window TBD",
  summary:
    "A 50-question multiple-choice exam, similar in difficulty and structure to the USABO Open Exam. $100 in prizes and certificates for the top performers.",
  facts: [
    { label: "Format", value: "50 MCQs" },
    { label: "Time", value: "50 minutes" },
    { label: "Prizes", value: "$100 + certificates" },
    { label: "Date", value: "Mid-to-late January; exact date TBD" },
  ],
};

// All programs show on the home page; the ones marked `resource` also show on
// the Resources page.
export const programs = [
  {
    title: "Competitions",
    preview: { src: "/figures/competitions.webp", alt: "Microscopy figure from the 2026 Fall p+q=1 exam" },
    short:
      "The p+q exam series mirrors the USABO Open and Semifinal Exams, alongside our Science Bowl-style Bio-Bowl.",
    long:
      "Challenge yourself with our full competition suite: the p+q series (Opens and Semifinals mirroring USABO difficulty), Mitosisphere BioBowl (Science Bowl format), and Monthly Challenges for continuous practice throughout the year.",
    href: "/competitions",
    cta: "See competitions",
  },
  {
    title: "Lamnhaj's Guide to USABO",
    // Programs without a preview image get the generated helix.
        preview: { src: "/textbooks/lamnhaj.png", alt: "Title page of Lamnhaj's Guide to USABO" },
    // Tighter crop that stays readable at the size of the home page cards.
    thumb: { src: "/figures/guide.webp", alt: "Title of Lamnhaj's Guide to USABO" },
    short:
      "A 200-page, USABO Finalist-reviewed textbook with topic guides, ~300 practice problems, and two full mock exams.",
    long:
      "A USABO Finalist-reviewed 200-page textbook with detailed topic guides and strategies for approaching the USABO. Included are nearly 300 practice problems, 2 full-length practice exams with solutions, exam pacing strategies, and more.",
    href: links.guide,
    external: true,
    cta: "Open the guide",
    resource: true,
  },
  {
    title: "Monthly Challenges",
    preview: { src: "/figures/monthly.webp", alt: "Chloride shift diagram (OpenStax Anatomy & Physiology) from the 2026 Summer Challenge" },
    short:
      "A fresh problem set every month with full solutions and community discussion, to stay sharp between seasons.",
    long:
      "Stay sharp year-round. New question sets are released every month at varied difficulty levels, with community discussions and detailed solutions to keep your skills fresh between competition seasons.",
    href: "/archives#monthly",
    cta: "See previous challenges",
  },
  {
    title: "Free Mentorship Program",
    short:
      "Free one-on-one coaching from IBO medalists and ISEF finalists on olympiad prep, research, and more.",
    long:
      "Free personalized coaching from IBO medalists and ISEF finalists. Get expert guidance on USABO preparation, research competitions, internship applications, and more.",
    href: links.mentorshipApplication,
    external: true,
    cta: "Apply for a mentor",
    resource: true,
  },
];

export const testimonials = [
  {
    name: "Eric Liu",
    title: "2x USABO Finalist, IBO Silver Medalist",
    photo: "staff/EricLiu.png",
    quote:
      "Mitosisphere is a great organization that provided countless opportunities for me to grow in biology. Their online resources and practice problems allowed me to prepare for USABO in an engaging way, especially through the homework they provided for Baology. Monthly challenges and mock opens gave me realistic tests to gauge my readiness for the real competition. The community is also super welcoming and helpful, making Mitosisphere a great place to develop your skills!",
  },
  {
    name: "Ajay Sawant",
    title: "2026 USABO Finalist",
    photo: "testimonials/ajay-sawant.png",
    quote:
      "Mitosisphere introduced me to a warm and welcoming biology community that really helped to cultivate my love and appreciation for the biological world. I first learned about Mitosisphere through the monthly challenges, which helped me to prepare for the USABO Open and Semifinal exams by introducing me to a plethora of topics with the necessary depth to appreciate and understand them. Lamnhaj's Guide to USABO also helps greatly with this; it not only provides practice questions like the monthly challenges, but also provides a structured curriculum on all the topics. Additionally, the staff and community have an infectious passion for biology, which helped me to connect with the content on a deeper level.",
  },
  {
    name: "Theenash Sengupta",
    title: "2026 USABO Finalist",
    photo: "testimonials/theenash-sengupta.png",
    quote:
      "Combining creative question writers, a polished training platform, and airtight competition schedules, Mitosisphere is an organization like few others. Each one of their problems helped me see biology from a new angle, elegantly integrating concepts from every corner of the textbook canon and helping build confidence in problem-solving. I strongly recommend checking out their long list of resources for anyone interested in beginning a journey in competitive biology!",
  },
];

export const partners = [
  { href: "https://discord.gg/CUUwVAVveD", img: "/partners/bods.png", name: "Biology Olympiads Discord Server" },
  { href: "https://www.sciovirtual.org/", img: "/partners/sciovirtual.png", name: "ScioVirtual" },
  { href: "https://pandorax.org/", img: "/partners/pandorax.png", name: "PandoraX" },
  { href: "https://baology.org/", img: "/partners/baologyLogo.png", name: "Baology" },
  { href: "https://isobowl.com/", img: "/partners/isobowl.png", name: "ISOBowl" },
];
