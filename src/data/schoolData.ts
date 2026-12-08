import type {
  AcademicLevel,
  ClubActivity,
  FacilityItem,
  FaqItem,
  GalleryItem,
  LeadershipMember,
  NewsArticle,
  SchoolEvent,
  Testimonial,
} from "@/lib/types";

export const SCHOOL_INFO = {
  name: "Kingsbridge Academy",
  shortName: "Kingsbridge Academy",
  initials: "KA",
  motto: "Excellence Through Knowledge",
  latinMotto: "Radix · Sapientia · Excellentia",
  address: "14 Admiralty Way Extension, Lekki Phase 1, Lagos, Nigeria",
  phone: "+234 (0) 809 476 5642",
  admissionsPhone: "+234 (0) 809 476 5648",
  email: "admissions@kingsbridgeacademy.edu.ng",
  generalEmail: "hello@kingsbridgeacademy.edu.ng",
  whatsappNumber: "2348094765642",
  founded: "2012",
  hours: "Monday – Friday, 7:30 AM – 3:30 PM",
  admissionsHours: "Monday – Saturday, 8:30 AM – 4:00 PM",
};

export const HERO_METRICS = [
  {
    value: "98.6%",
    label: "IGCSE & WASSCE A*–B Rate",
    detail: "Consistent five-year academic distinction",
  },
  {
    value: "1 : 9",
    label: "Teacher-to-Scholar Ratio",
    detail: "Individualised mentorship in every class",
  },
  {
    value: "28+",
    label: "Clubs, STEM & Arts Societies",
    detail: "Balanced enrichment beyond examinations",
  },
  {
    value: "100%",
    label: "University & Sixth Form Placement",
    detail: "Graduates thriving in Nigeria, UK, US & Canada",
  },
];

export const WHY_CHOOSE_US = [
  {
    number: "01",
    title: "Integrated British-Nigerian Rigour",
    description:
      "We pair the inquiry-driven depth of the Cambridge and Early Years Foundation Stage frameworks with rich Nigerian history, languages, and civic fluency.",
  },
  {
    number: "02",
    title: "Small Classes, Deep Mentorship",
    description:
      "With capped class sizes and dedicated form tutors, every child is known by name, strengths, and temperament—never lost in a crowded hall.",
  },
  {
    number: "03",
    title: "Culture of Poise & Discipline",
    description:
      "From crisp uniform standards to articulate public speaking and restorative pastoral care, Kingsbridge Academy cultivates quiet self-assurance and moral clarity.",
  },
  {
    number: "04",
    title: "Future-Ready Studios & Labs",
    description:
      "Purpose-built science laboratories, robotics workshops, and an extensive dual-floor library allow theory to come alive through daily experimentation.",
  },
];

export const ACADEMIC_LEVELS: AcademicLevel[] = [
  {
    slug: "nursery",
    title: "Nursery & Early Years",
    subtitle: "Wonder, Warmth & Sensory Discovery",
    ageRange: "18 Months – 5 Years",
    grades: "Creche · Playgroup · Nursery 1 & 2 · Reception",
    summary:
      "A sunlit, Montessori-enriched Early Years Sanctuary where curiosity blossoms safely through tactile exploration, phonics, storytelling, and joyful social play.",
    curriculumFocus: [
      "EYFS Play-Led & Montessori Tactile Method",
      "Jolly Phonics & Early Numeracy Foundations",
      "Sensory Art, Music & Outdoor Gardening",
      "Nurturing Pastoral Care & Speech Confidence",
    ],
    image: "/images/nursery-learning.jpg",
    imageAlt: "Kingsbridge Academy Nursery pupils learning with wooden blocks and picture books",
    href: "/nursery",
  },
  {
    slug: "primary",
    title: "Primary School",
    subtitle: "Literacy, Mathematical Fluency & Character",
    ageRange: "5 – 11 Years",
    grades: "Year 1 – Year 6",
    summary:
      "Structured foundational scholarship blending Cambridge Primary literacy and mastery mathematics with coding, environmental science, and confident communication.",
    curriculumFocus: [
      "Cambridge Primary English, Mathematics & Science",
      "Nigerian Heritage, Civic Studies & French",
      "Inquiry Projects, Coding & Digital Citizenship",
      "Oracy, Etiquette & House Leadership",
    ],
    image: "/images/primary-classroom.jpg",
    imageAlt: "Kingsbridge Academy Primary students collaborating on a classroom STEM project",
    href: "/primary",
  },
  {
    slug: "secondary",
    title: "Secondary College",
    subtitle: "Scholarly Depth & Global University Readiness",
    ageRange: "11 – 17 Years",
    grades: "JSS 1 – SSS 3 (Years 7 – 12)",
    summary:
      "Rigorous preparation for BECE, Cambridge IGCSE, and WASSCE, alongside bespoke university counselling, laboratory research, debate, and prefect leadership.",
    curriculumFocus: [
      "Cambridge Checkpoint, IGCSE & WASSCE Excellence",
      "Pure Sciences, Engineering Design & Economics",
      "SAT, IELTS & Global University Advisory",
      "Model UN, Duke of Edinburgh & Prefectship",
    ],
    image: "/images/secondary-science.jpg",
    imageAlt: "Kingsbridge Academy Secondary students conducting chemistry laboratory experiments",
    href: "/secondary",
  },
];

export const LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    id: "folake-adeyemi",
    name: "Dr. Folake Adeyemi",
    role: "Principal & Head of School",
    qualification: "PhD Educational Leadership (UCL), MEd, B.Ed (Ibadan)",
    bio: "With over twenty-two years leading distinguished independent schools in Lagos and London, Dr. Adeyemi champions academic rigour grounded in warmth, ethical poise, and Nigerian cultural pride.",
    image: "/images/principal-portrait.jpg",
  },
  {
    id: "chinedu-okafor",
    name: "Mr. Chinedu Okafor",
    role: "Vice Principal, Academics & Curriculum",
    qualification: "MSc Mathematics Education, PGCE (Cambridge)",
    bio: "An examiner and curriculum strategist, Mr. Okafor oversees our integrated British-Nigerian academic standards, faculty development, and IGCSE/WASSCE outcomes.",
    image: "/images/hero-campus.jpg",
  },
  {
    id: "amina-bello",
    name: "Mrs. Amina Bello-Sanni",
    role: "Head of Primary & Early Years",
    qualification: "MA Early Childhood Studies, AMI Montessori Diploma",
    bio: "Mrs. Bello-Sanni brings fifteen years of specialist Early Years and Primary leadership, fostering gentle transitions from Reception through Year 6.",
    image: "/images/nursery-learning.jpg",
  },
  {
    id: "tunde-balogun",
    name: "Mr. Tunde Balogun",
    role: "Director of Pastoral Care & Student Life",
    qualification: "MEd Guidance & Counselling, B.A. (Hons) History",
    bio: "Dedicated to student wellbeing, house mentorship, and co-curricular excellence, Mr. Balogun ensures every scholar thrives socially and emotionally.",
    image: "/images/library-study.jpg",
  },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: "library",
    title: "The Kingsbridge Library & Media Commons",
    category: "Knowledge Sanctuary",
    tagline: "Over 14,000 curated print volumes, quiet study alcoves, and digital research stations.",
    description:
      "Flooded with natural daylight through double-height glazing, our central library invites quiet reading, seminar discussions, and guided research from Primary through Senior Secondary.",
    highlights: [
      "Junior story amphitheatre & senior quiet reading gallery",
      "Curated African literature & Cambridge digital journals",
      "Dedicated research librarian support for coursework",
    ],
    image: "/images/library-study.jpg",
    imageAlt: "Students reading and researching inside the sunlit Kingsbridge Academy Library",
    aspect: "tall",
  },
  {
    id: "science-labs",
    title: "Specialist Science Laboratories",
    category: "STEM & Discovery",
    tagline: "Separate Physics, Chemistry, and Biology suites equipped to IGCSE practical standards.",
    description:
      "Every secondary student engages in weekly hands-on experimentation with digital data-loggers, binocular microscopes, and strict laboratory safety protocols.",
    highlights: [
      "Three dedicated senior laboratories plus Junior Science Discovery room",
      "Fume-hood bays, titration benches & specimen archives",
      "Annual Inter-School Science & Innovation Symposium",
    ],
    image: "/images/secondary-science.jpg",
    imageAlt: "Senior Secondary students conducting experiments in the chemistry laboratory",
    aspect: "oval",
  },
  {
    id: "ict-robotics",
    title: "ICT, Coding & Robotics Atelier",
    category: "Digital Innovation",
    tagline: "High-spec workstations, 3D fabrication, and autonomous robotics kits.",
    description:
      "From block-based logic in Primary to Python, web engineering, and VEX robotics in Secondary, technology is taught as a disciplined creative craft.",
    highlights: [
      "1:1 desktop workstations with filtered high-speed fibre",
      "Robotics build arena & 3D prototyping printers",
      "Certified digital citizenship & AI literacy modules",
    ],
    image: "/images/primary-classroom.jpg",
    imageAlt: "Students collaborating on digital and STEM projects in a sunlit classroom",
    aspect: "wide",
  },
  {
    id: "sports-grounds",
    title: "Athletics Track, Courtyard & Multi-Court",
    category: "Sport & Vitality",
    tagline: "Landscaped campus grounds, sprint lanes, basketball and tennis courts.",
    description:
      "Physical vitality and teamwork sit alongside scholarship. Our shaded viewing pavilion hosts annual Inter-House Athletics, swimming galas, and regional fixtures.",
    highlights: [
      "FIFA-grade synthetic turf & 200m athletic track",
      "Covered basketball, netball, and tennis courts",
      "Dedicated Nursery outdoor motor-skills play park",
    ],
    image: "/images/hero-campus.jpg",
    imageAlt: "Kingsbridge Academy students on the landscaped Lekki campus courtyard",
    aspect: "circle",
  },
  {
    id: "arts-music",
    title: "Performing Arts & Early Discovery Wing",
    category: "Creative Expression",
    tagline: "Acoustic rehearsal rooms, grand piano recital hall, and Montessori studios.",
    description:
      "Students explore classical strings, West African percussion, choral harmony, theatre, and ceramics under practising Nigerian and international artists.",
    highlights: [
      "Sound-treated ensemble rooms & 350-seat auditorium",
      "Fine art studio with kiln, easels & natural north light",
      "Annual Drama Production & Christmas Carols by Candlelight",
    ],
    image: "/images/nursery-learning.jpg",
    imageAlt: "Early Years creative studio and tactile learning tables at Kingsbridge Academy",
    aspect: "oval",
  },
  {
    id: "dining-wellness",
    title: "The Refectory & Sickbay Wellness Suite",
    category: "Care & Nutrition",
    tagline: "Freshly prepared balanced meals and full-time registered paediatric nursing care.",
    description:
      "Our nutritionist-planned kitchen serves wholesome Nigerian and continental lunches daily, while a calm, licensed school clinic provides attentive medical oversight.",
    highlights: [
      "Nut-aware kitchen preparing warm meals fresh daily",
      "Allergy-tracked dining & sunlit courtyard tables",
      "Registered nurses on campus throughout school hours",
    ],
    image: "/images/hero-campus.jpg",
    imageAlt: "Sunlit Kingsbridge Academy campus grounds and academic pavilion",
    aspect: "wide",
  },
];

export const CLUB_ACTIVITIES: ClubActivity[] = [
  {
    id: "mun",
    name: "Model United Nations & Debate Society",
    category: "STEM & Debate",
    schedule: "Wednesdays · 2:45 PM",
    description:
      "Develops diplomatic reasoning, public rhetoric, and policy research for national and West African MUN conferences.",
  },
  {
    id: "robotics",
    name: "Kingsbridge Robotics & Coding Guild",
    category: "STEM & Debate",
    schedule: "Tuesdays & Thursdays · 2:45 PM",
    description:
      "Teams design, solder, and programme autonomous robots while mastering Python algorithms and computational thinking.",
  },
  {
    id: "orchestra",
    name: "Chamber Choir & Youth Ensemble",
    category: "Arts & Culture",
    schedule: "Mondays & Fridays · 2:45 PM",
    description:
      "Classical choral training blended with strings, brass, and traditional talking-drum percussion for school recitals.",
  },
  {
    id: "atelier",
    name: "Fine Arts, Photography & Design Atelier",
    category: "Arts & Culture",
    schedule: "Thursdays · 2:45 PM",
    description:
      "Portfolio-focused studio sessions exploring oil painting, textile heritage, architectural sketching, and editorial photography.",
  },
  {
    id: "athletics",
    name: "Varsity Football, Track & Basketball",
    category: "Sports & Athletics",
    schedule: "Tuesdays & Fridays · 3:00 PM",
    description:
      "Structured coaching emphasizing sportsmanship, stamina, tactical awareness, and inter-school championship play.",
  },
  {
    id: "prefects",
    name: "Duke of Edinburgh & Community Service",
    category: "Leadership & Service",
    schedule: "Alternate Saturdays",
    description:
      "Cultivates civic empathy through Lagos literacy outreach, coastal clean-ups, and outdoor expedition awards.",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Morning Arrival at Admiralty Courtyard",
    caption: "Senior scholars walking between morning assembly and the Humanities Wing.",
    category: "Campus",
    image: "/images/hero-campus.jpg",
    shape: "rounded",
  },
  {
    id: "g2",
    title: "Montessori Sensory Discovery",
    caption: "Reception pupils exploring early numeracy blocks with guided mentorship.",
    category: "Academics",
    image: "/images/nursery-learning.jpg",
    shape: "oval",
  },
  {
    id: "g3",
    title: "Titration & Analytical Chemistry",
    caption: "Year 11 scholars preparing practical coursework in the Chemistry suite.",
    category: "Academics",
    image: "/images/secondary-science.jpg",
    shape: "tall",
  },
  {
    id: "g4",
    title: "Quiet Research in the Kingsbridge Library",
    caption: "Afternoon independent reading and seminar preparation.",
    category: "Campus",
    image: "/images/library-study.jpg",
    shape: "circle",
  },
  {
    id: "g5",
    title: "Collaborative STEM Inquiry",
    caption: "Year 5 pupils presenting group renewable-energy prototypes.",
    category: "Academics",
    image: "/images/primary-classroom.jpg",
    shape: "rounded",
  },
  {
    id: "g6",
    title: "Courtyard Fellowship & Prefects",
    caption: "Senior scholars leading morning briefings on the Lekki campus courtyard.",
    category: "Sports & Arts",
    image: "/images/hero-campus.jpg",
    shape: "oval",
  },
  {
    id: "g7",
    title: "STEM & Digital Design Studio",
    caption: "Primary pupils presenting collaborative coding and inquiry prototypes.",
    category: "Student Life",
    image: "/images/primary-classroom.jpg",
    shape: "rounded",
  },
  {
    id: "g8",
    title: "Early Years Creative Atelier",
    caption: "Tactile storytelling, art, and music exploration in the Nursery Sanctuary.",
    category: "Sports & Arts",
    image: "/images/nursery-learning.jpg",
    shape: "circle",
  },
  {
    id: "g9",
    title: "Senior Seminar & Literature Circle",
    caption: "Afternoon independent study inside the double-height Kingsbridge Library.",
    category: "Student Life",
    image: "/images/library-study.jpg",
    shape: "tall",
  },
  {
    id: "g10",
    title: "Leadership & Speech Day Honours",
    caption: "Dr. Folake Adeyemi welcoming parents and prize-winners to Founders' Day.",
    category: "Events",
    image: "/images/principal-portrait.jpg",
    shape: "oval",
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: "igcse-wassce-distinction-2026",
    title: "Kingsbridge Academy Class of 2026 Celebrates Record 98.6% Distinction & Credit Honours",
    category: "Academics",
    date: "November 18, 2026",
    readTime: "4 min read",
    author: "Academic Directorate",
    excerpt:
      "Our graduating cohort achieved landmark results across Cambridge IGCSE and WASSCE subjects, earning scholarships to leading universities across three continents.",
    featured: true,
    image: "/images/secondary-science.jpg",
    imageAlt: "Senior secondary students in the Kingsbridge Academy science laboratory",
    content: [
      "Kingsbridge Academy is proud to announce an exceptional set of examination results by the Class of 2026 across both the Cambridge IGCSE and West African Senior School Certificate Examinations (WASSCE).",
      "Across 18 examined subjects, 98.6% of all entries achieved grades A*–B (or A1–B3 equivalent), with 100% of our Mathematics, Further Mathematics, Physics, and English Literature candidates attaining Distinction-level passes.",
      "Principal Dr. Folake Adeyemi commended the students and faculty for their steady discipline: 'What moves us most is not merely the grades on paper, but the intellectual curiosity, calm resilience, and mutual support this cohort showed one another throughout the year.'",
      "Graduates from the cohort have already confirmed offers in Medicine, Aerospace Engineering, Architecture, Economics, and Law at the University of Lagos, Pan-Atlantic University, Imperial College London, University of Toronto, and Columbia University.",
    ],
  },
  {
    slug: "new-stem-robotics-wing-opens",
    title: "Opening of the New Kingsbridge Innovation & Robotics Atelier",
    category: "Campus Life",
    date: "November 4, 2026",
    readTime: "3 min read",
    author: "Communications Office",
    excerpt:
      "Designed for hands-on prototyping, coding, and sustainable engineering, our new Innovation Wing welcomes students from Year 3 through SSS 3.",
    image: "/images/primary-classroom.jpg",
    imageAlt: "Students collaborating inside the new Kingsbridge Academy Robotics and STEM classroom",
    content: [
      "This term marked the official opening of the Kingsbridge Innovation & Robotics Atelier, a purpose-built studio connecting computer science, mechanical prototyping, and environmental design.",
      "Equipped with thirty-two high-performance workstations, modular electronics benches, and 3D fabrication units, the space supports both timetabled ICT lessons and after-school Robotics Guild projects.",
      "Head of STEM, Mr. Chinedu Okafor, noted that early exposure to physical computing equips students to solve real Nigerian infrastructure and sustainability challenges with confidence.",
    ],
  },
  {
    slug: "admissions-open-2027-entrance-assessment",
    title: "2026/2027 Admissions & Entrance Assessment Dates Announced",
    category: "Admissions",
    date: "October 22, 2026",
    readTime: "3 min read",
    author: "Admissions Registry",
    excerpt:
      "Prospective families are invited to book private Lekki campus tours and register candidates for Nursery, Primary, and JSS 1 placements.",
    image: "/images/hero-campus.jpg",
    imageAlt: "Students walking through the sunlit Kingsbridge Academy courtyard",
    eventMeta: {
      dateLabel: "Saturday, January 23, 2027",
      time: "9:00 AM – 1:00 PM",
      venue: "Kingsbridge Academy Main Campus, Lekki Phase 1",
    },
    content: [
      "Applications are now open for entry into Nursery, Primary (Years 1–5), and Junior Secondary (JSS 1) for the upcoming academic session.",
      "Families are warmly encouraged to begin with a guided morning campus tour, allowing parents and children to observe classes in session, tour our laboratories and library, and meet our section heads.",
      "Entrance assessments focus on age-appropriate reasoning, literacy, numeracy, and a relaxed pastoral conversation rather than rote cramming.",
    ],
  },
  {
    slug: "inter-house-athletics-gala-highlights",
    title: "Zuma House Claims Overall Trophy at Annual Inter-House Speech & Athletics Week",
    category: "Sports & Arts",
    date: "October 10, 2026",
    readTime: "3 min read",
    author: "Directorate of Sport",
    excerpt:
      "Spirited sportsmanship, relay records, and vibrant parent cheer marked a memorable week on the Admiralty Campus Grounds.",
    image: "/images/library-study.jpg",
    imageAlt: "Kingsbridge Academy students preparing house presentations and awards",
    content: [
      "Under clear morning skies, students across Early Years, Primary, and Secondary competed in sprints, long jump, relay races, and tug-of-war at our 14th Annual Inter-House Athletics Gala.",
      "Zuma House edged out Niger, Benue, and Ogun Houses by just twelve points after an electrifying 4x100m senior mixed relay finale.",
      "Beyond the podium, the Victor Ludorum and Victrix Ludorum awards recognised athletes who exemplified encouragement, fair play, and composure throughout the heats.",
    ],
  },
  {
    slug: "early-years-literacy-morning",
    title: "Parent & Pupil Storytelling Morning in the Nursery Sanctuary",
    category: "Community",
    date: "September 28, 2026",
    readTime: "2 min read",
    author: "Early Years Department",
    excerpt:
      "Parents joined Reception and Nursery pupils beneath the courtyard shade trees for Nigerian folktales, phonics games, and sensory art.",
    image: "/images/nursery-learning.jpg",
    imageAlt: "Nursery pupils reading picture books in the Early Years classroom",
    content: [
      "Our Early Years Sanctuary came alive with laughter and animated storytelling as parents spent the morning alongside our Nursery 1, Nursery 2, and Reception classes.",
      "Families rotated through tactile phonics stations, West African folktale circles, and botanical painting tables before enjoying warm refreshments in the garden.",
    ],
  },
];

export const UPCOMING_EVENTS: SchoolEvent[] = [
  {
    id: "ev1",
    title: "Prospective Families Open Morning & Campus Tour",
    day: "16",
    month: "JAN",
    time: "9:30 AM – 12:00 PM",
    location: "Main Courtyard & Auditorium",
    category: "Admissions",
    description:
      "Guided tours led by Senior Prefects and Q&A with Dr. Adeyemi and Section Heads.",
  },
  {
    id: "ev2",
    title: "First Intake Entrance Assessment (Primary & JSS 1)",
    day: "23",
    month: "JAN",
    time: "9:00 AM – 1:00 PM",
    location: "Examination & Humanities Wing",
    category: "Admissions",
    description:
      "Age-appropriate literacy, numeracy, and reasoning assessments for 2026/2027 candidates.",
  },
  {
    id: "ev3",
    title: "Annual STEM, Robotics & Fine Arts Exhibition",
    day: "12",
    month: "FEB",
    time: "10:00 AM – 2:30 PM",
    location: "Innovation Atelier & Conservatory",
    category: "Academics",
    description:
      "Student prototypes, science demonstrations, chamber recitals, and visual art showcase.",
  },
  {
    id: "ev4",
    title: "Founders' Day Concert & Cultural Gala",
    day: "05",
    month: "MAR",
    time: "11:00 AM – 3:00 PM",
    location: "Kingsbridge Academy Auditorium",
    category: "Community",
    description:
      "Celebrating fourteen years of scholarship, Nigerian heritage, and student leadership.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Moving back to Lagos from London, we searched everywhere for a school with genuine academic rigour and warmth. Within one term at Kingsbridge Academy, our daughter flourished in both confidence and intellectual curiosity.",
    parentName: "Mrs. Oluwaseun & Engr. Bankole Martins",
    relation: "Parents of Year 4 & Year 8 Scholars",
    location: "Ikoyi, Lagos",
  },
  {
    id: "t2",
    quote:
      "What sets Kingsbridge Academy apart is the standard of character. The teachers truly know our son, hold him to high expectations in his uniform and conduct, and celebrate his quiet strengths in science and music.",
    parentName: "Dr. Chukwuemeka Nwosu",
    relation: "Parent of SSS 2 Head Prefect Candidate",
    location: "Victoria Island, Lagos",
  },
  {
    id: "t3",
    quote:
      "The Nursery team made our twins' first school experience effortless. Every morning they run happily through the gate, and we receive thoughtful weekly updates on their phonics, play, and friendships.",
    parentName: "Mrs. Zainab Abdullahi-Lawal",
    relation: "Parent of Nursery 2 Pupils",
    location: "Lekki Phase 1, Lagos",
  },
];

export const ADMISSIONS_STEPS = [
  {
    step: "01",
    title: "Online Enquiry & Prospectus",
    description:
      "Submit your family details via our enquiry form below to receive the digital prospectus and schedule preferences.",
  },
  {
    step: "02",
    title: "Private Campus Tour",
    description:
      "Visit our Lekki Phase 1 campus during school hours to observe classrooms, laboratories, and meet our admissions team.",
  },
  {
    step: "03",
    title: "Assessment & Taster Session",
    description:
      "Nursery applicants enjoy a gentle play-observation session; Primary and Secondary candidates complete age-calibrated assessments.",
  },
  {
    step: "04",
    title: "Offer & Family Onboarding",
    description:
      "Successful families receive an offer letter within five working days, followed by uniform fitting and orientation.",
  },
];

export const ADMISSIONS_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "What curriculum does Kingsbridge Academy follow?",
    answer:
      "We operate a thoughtfully integrated British-Nigerian curriculum. Nursery follows the Early Years Foundation Stage (EYFS) enriched with Montessori methods; Primary blends Cambridge Primary with Nigerian Cultural & Civic Studies; and Secondary prepares students for Checkpoint, Cambridge IGCSE, and WASSCE.",
  },
  {
    id: "faq-2",
    question: "What are the age requirements for Nursery, Primary, and JSS 1?",
    answer:
      "Children enter Creche/Playgroup from 18 months, Nursery 1 at age 3, Reception at age 4–5, Year 1 from age 5–6, and JSS 1 (Year 7) from age 10–11 by September of the entry year.",
  },
  {
    id: "faq-3",
    question: "Does the school provide transport services across Lagos?",
    answer:
      "Yes. We run air-conditioned, GPS-tracked school buses with trained chaperones along Victoria Island, Ikoyi, Lekki Phase 1, Oniru, Chevron, and Ajah routes.",
  },
  {
    id: "faq-4",
    question: "Are school uniforms and hot lunches included or arranged separately?",
    answer:
      "Official Kingsbridge Academy blazers, shirts, ties, skirts, trousers, and PE kits are fitted through the Campus Outfitters Store upon admission. Warm, nutritionist-planned lunches are available via our termly Refectory Meal Plan.",
  },
  {
    id: "faq-5",
    question: "Can mid-year transfers be accommodated?",
    answer:
      "Mid-year admissions are considered in Term 1 and Term 2 subject to seat availability in the requested year group and satisfactory academic reports from the candidate's current school.",
  },
];
