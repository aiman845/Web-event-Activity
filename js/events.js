/**
 * SMIU Events Portal - Events Management & Dynamic Rendering (events.js)
 * Sindh Madressatul Islam University
 * Handles event data, category filtering, search, schedules, detail view & countdown timer.
 */

// 12 Comprehensive University Events
const smiuEventsData = [
  {
    id: 1,
    title: "SMIU CodeStorm Hackathon 2026",
    category: "Technology",
    badgeClass: "badge-tech",
    date: "Dec 18, 2026",
    time: "09:00 AM - 06:00 PM (2-Day Event)",
    venue: "Main IT Labs & Software Engineering Block",
    organizer: "SMIU Computing Society (SCS)",
    fee: "Free (All SMIU Students)",
    countdownDate: "2026-12-18T09:00:00",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
    shortDescription: "A 48-hour competitive software hackathon where students build AI and web solutions for real-world civic challenges.",
    longDescription: "SMIU CodeStorm Hackathon 2026 brings together the brightest creative minds in computer science, software engineering, and artificial intelligence. Teams of 2 to 4 students will tackle pressing real-world challenges in healthcare, education, smart urban mobility, and sustainable green technology. Mentors from top Karachi tech firms will provide hands-on architectural and code reviews.",
    speakers: [
      { name: "Dr. Asim Farooq", role: "Chairperson, Computer Science Dept", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80" },
      { name: "Sarah Siddiqui", role: "Senior Cloud Architect, Systems Ltd", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80" },
      { name: "Bilal Mansoor", role: "Founder, DevKarachi Community", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80" }
    ],
    schedule: [
      { time: "09:00 AM - 10:00 AM", title: "Registration & Opening Keynote", desc: "Badge collection, opening remarks, and problem statement reveal." },
      { time: "10:00 AM - 01:00 PM", title: "Sprint 1: Architecture & Prototyping", desc: "Design wireframes, database schemas, and initial repository setup." },
      { time: "01:00 PM - 02:00 PM", title: "Networking Lunch & Mentor Check-in", desc: "Complimentary lunch and direct mentor evaluation rounds." },
      { time: "02:00 PM - 05:00 PM", title: "Sprint 2: Core Feature Implementation", desc: "Intensive coding sprint with live leaderboard scoring." },
      { time: "05:00 PM - 06:00 PM", title: "Project Pitches & Award Ceremony", desc: "Final 3-minute pitch to jury panel and cash prize distribution." }
    ],
    rules: [
      "Teams must comprise between 2 and 4 registered SMIU students.",
      "All code must be authored during the hackathon hours; pre-built templates are strictly forbidden.",
      "Teams must push version-controlled progress to an approved GitHub repository.",
      "Fair play and adherence to the SMIU Student Code of Conduct is mandatory."
    ]
  },
  {
    id: 2,
    title: "AI & Generative Deep Learning Summit",
    category: "Technology",
    badgeClass: "badge-tech",
    date: "Dec 22, 2026",
    time: "10:00 AM - 03:30 PM",
    venue: "Sir Shahnawaz Bhutto Auditorium",
    organizer: "Department of Computer Science",
    fee: "Free",
    countdownDate: "2026-12-22T10:00:00",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Explore large language models, agentic workflows, and ethical AI architectures with industry pioneers.",
    longDescription: "The AI & Generative Deep Learning Summit at Sindh Madressatul Islam University is dedicated to understanding frontier artificial intelligence advancements. This one-day symposium features keynote presentations on neural transformers, fine-tuning open-source LLMs, AI agents, and practical enterprise deployments across Pakistan's burgeoning tech ecosystem.",
    speakers: [
      { name: "Dr. Tariq Rahim", role: "Lead AI Researcher, NED & SMIU Adjunct", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80" },
      { name: "Zainab Shah", role: "Data Science Director, Afiniti", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80" }
    ],
    schedule: [
      { time: "10:00 AM - 11:15 AM", title: "Keynote: The Age of Intelligent Agents", desc: "Foundational transformer models and autonomous tool usage." },
      { time: "11:30 AM - 01:00 PM", title: "Technical Workshop: Fine-tuning Open LLMs", desc: "Live coding demonstration using PyTorch and HuggingFace." },
      { time: "02:00 PM - 03:30 PM", title: "Panel: AI Ethics & Workforce Evolution", desc: "Interactive Q&A discussing future careers for software engineers." }
    ],
    rules: [
      "Open to all enrolled undergraduate and graduate students with university ID cards.",
      "Attendees must bring laptops with Python 3.10+ pre-installed for the hands-on lab.",
      "Digital certificates of participation will be issued to registered attendees."
    ]
  },
  {
    id: 3,
    title: "Annual Inter-Department Futsal Tournament",
    category: "Sports",
    badgeClass: "badge-sports",
    date: "Dec 28, 2026",
    time: "02:00 PM - 07:00 PM (3-Day Gala)",
    venue: "SMIU Sports Complex Ground",
    organizer: "SMIU Sports & Athletics Club",
    fee: "Free Entry",
    countdownDate: "2026-12-28T14:00:00",
    image: "https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=800&q=80",
    shortDescription: "A fast-paced inter-department futsal league promoting athletic fitness, sportsmanship, and campus camaraderie.",
    longDescription: "The annual SMIU Futsal Championship brings 16 departmental teams into competition. Featuring five-a-side matches with rolling substitutions under floodlights, this tournament honors physical stamina, strategic teamwork, and university pride.",
    speakers: [
      { name: "Coach Kamran Akram", role: "Director of Physical Education, SMIU", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80" },
      { name: "Capt. Rehan Sheikh", role: "National Futsal Federation Referee", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80" }
    ],
    schedule: [
      { time: "02:00 PM", title: "Opening March & Group Stage Fixtures", desc: "Department flag ceremony followed by 8 group stage clashes." },
      { time: "05:00 PM", title: "Quarter-Finals & Semi-Finals", desc: "Knockout rounds leading up to the grand championship." },
      { time: "06:30 PM", title: "Final Match & Trophy Presentation", desc: "Gold medal and championship trophy presentation by Dean Student Affairs." }
    ],
    rules: [
      "Each team must have 5 on-field players and up to 3 substitutes.",
      "Standard FIFA Futsal rules and yellow/red card regulations apply.",
      "All squad members must belong strictly to the represented department."
    ]
  },
  {
    id: 4,
    title: "All-Pakistan Bilingual Declamation Contest",
    category: "Academic",
    badgeClass: "badge-academic",
    date: "Jan 05, 2027",
    time: "10:30 AM - 04:00 PM",
    venue: "Main Auditorium, SMIU",
    organizer: "SMIU Debating & Literary Society",
    fee: "Free",
    countdownDate: "2027-01-05T10:30:00",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Orators from universities across Sindh debate contemporary socioeconomic policies and youth empowerment.",
    longDescription: "Upholding the storied parliamentary traditions of Sindh Madressatul Islam University, this declamation contest welcomes student debaters to speak on Urdu and English topics touching civic responsibility, education reforms, and ethical governance.",
    speakers: [
      { name: "Prof. Dr. Naeem Akhtar", role: "Dean, Faculty of Social Sciences", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80" },
      { name: "Mahnoor Baloch", role: "National Debate Champion & Alumna", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80" }
    ],
    schedule: [
      { time: "10:30 AM", title: "Opening Session & English Declamations", desc: "First round of prepared persuasive speeches." },
      { time: "01:00 PM", title: "Lunch & Prayer Break", desc: "Catered luncheon in university courtyard." },
      { time: "02:00 PM", title: "Urdu Declamation & Extempore Round", desc: "Humorous and serious Urdu speeches followed by adjudication." }
    ],
    rules: [
      "Speeches must be between 4 and 6 minutes in length.",
      "Adjudication is based on content, voice modulation, diction, and rebuttal strength.",
      "Paper reading during delivery will incur negative scoring."
    ]
  },
  {
    id: 5,
    title: "SMIU Spring Cultural & Heritage Festival",
    category: "Cultural",
    badgeClass: "badge-cultural",
    date: "Jan 12, 2027",
    time: "11:00 AM - 08:00 PM",
    venue: "Historic Quaid Lawn & Courtyard",
    organizer: "Student Affairs Office",
    fee: "Free for SMIU Community",
    countdownDate: "2027-01-12T11:00:00",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    shortDescription: "A vibrant carnival celebrating Pakistan's rich regional heritage, folk music, cuisine, and artisanal crafts.",
    longDescription: "The SMIU Spring Cultural & Heritage Festival celebrates the deep historical legacy of Sindh Madressatul Islam. Featuring student-run regional pavilion stalls (Sindhi, Balochi, Pashto, Punjabi, Gilgiti), traditional musical showcases, and artisanal exhibitions, the campus turns into a tapestry of cultural pride.",
    speakers: [
      { name: "Ustad Khadim Hussain", role: "Renowned Folk Instrumentalist", img: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=300&q=80" },
      { name: "Dr. Huma Baqai", role: "Academician & Cultural Commentator", img: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=300&q=80" }
    ],
    schedule: [
      { time: "11:00 AM", title: "Festival Inauguration & Pavilion Walkthrough", desc: "Ribbon cutting ceremony followed by regional exhibition tours." },
      { time: "02:30 PM", title: "Traditional Folk Music & Sufi Rhythms", desc: "Live instrumental performances by celebrated cultural artists." },
      { time: "06:00 PM", title: "Gala Dinner & Artisan Recognition", desc: "Presentation of best pavilion award and cultural mementos." }
    ],
    rules: [
      "Stall allotments are granted exclusively to registered university societies.",
      "Strict maintenance of cleanliness and eco-friendly packaging required.",
      "Family-friendly environment; university code of decorum strictly observed."
    ]
  },
  {
    id: 6,
    title: "CyberShield CTF: Digital Forensics Challenge",
    category: "Technology",
    badgeClass: "badge-tech",
    date: "Jan 18, 2027",
    time: "09:30 AM - 05:00 PM",
    venue: "Advanced Cyber Security Lab",
    organizer: "CyberShield Security Club & IT Dept",
    fee: "Rs. 200 / Team",
    countdownDate: "2027-01-18T09:30:00",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Hands-on jeopardy-style cybersecurity competition testing cryptography, web exploits, and packet inspection.",
    longDescription: "Join the premier collegiate cybersecurity tournament in Sindh. Teams will crack encryption ciphers, analyze network pcap captures, exploit vulnerable binary services, and secure vulnerable web apps to earn points and claim first place.",
    speakers: [
      { name: "Engr. Faraz Memon", role: "Lead SOC Analyst, Jazz Digital", img: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=300&q=80" },
      { name: "Hassan Raza", role: "Offensive Security Certified Professional", img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=300&q=80" }
    ],
    schedule: [
      { time: "09:30 AM", title: "Rules Briefing & VPN Credential Issuance", desc: "Environment connection setup and sanity check." },
      { time: "10:00 AM", title: "CTF Live Arena Opens", desc: "Challenges unlocked across Web, Crypto, Reverse, and Forensics." },
      { time: "04:30 PM", title: "Flag Submissions Close & Walkthroughs", desc: "Top scoring team presents their winning exploit path." }
    ],
    rules: [
      "Maximum of 3 students per team.",
      "Attacking CTF platform infrastructure or scoreboard yields immediate disqualification.",
      "Sharing flags or solution keys between competing teams is prohibited."
    ]
  },
  {
    id: 7,
    title: "Young Entrepreneurs Seed Pitch Gala",
    category: "Academic",
    badgeClass: "badge-academic",
    date: "Jan 24, 2027",
    time: "10:00 AM - 04:30 PM",
    venue: "Executive Seminar Hall, SMIU",
    organizer: "SMIU Business & Incubation Center (ORIC)",
    fee: "Free",
    countdownDate: "2027-01-24T10:00:00",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Student founders pitch innovative enterprise ideas to venture capitalists, angel investors, and startup mentors.",
    longDescription: "The Young Entrepreneurs Seed Pitch Gala bridges the gap between university innovation and commercial capital. Student startups will present viable minimum viable products (MVPs) in fintech, e-commerce, and edtech for seed grants and mentorship.",
    speakers: [
      { name: "Adeel Hashmi", role: "General Partner, Indus Valley Ventures", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80" },
      { name: "Dr. Amber Gul", role: "Head of ORIC & Entrepreneurship", img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=300&q=80" }
    ],
    schedule: [
      { time: "10:00 AM", title: "Investor Keynote: The Pakistani Startup Landscape", desc: "Venture investment trends and scalable metrics." },
      { time: "11:30 AM", title: "Startup Pitch Pit: Cohort 1", desc: "5-minute pitches with 3-minute investor grilling." },
      { time: "03:30 PM", title: "Seed Grant Announcements", desc: "Rs. 500,000 prototype funding awarded to top 3 startups." }
    ],
    rules: [
      "Teams must include at least one currently enrolled SMIU student.",
      "Pitch decks must follow the standardized 10-slide template.",
      "Ideas must exhibit functional prototypes or validated user research."
    ]
  },
  {
    id: 8,
    title: "RoboWars: Autonomous Robotics Challenge",
    category: "Technology",
    badgeClass: "badge-tech",
    date: "Jan 30, 2027",
    time: "09:00 AM - 05:00 PM",
    venue: "Sports Complex Indoor Arena",
    organizer: "Robotics & Embedded Systems Society",
    fee: "Rs. 300 / Bot",
    countdownDate: "2027-01-30T09:00:00",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Battle robots, line-tracking bots, and autonomous drones engineered by engineering students compete for supremacy.",
    longDescription: "An electrifying engineering showdown featuring dual arenas: a high-precision autonomous line-follower obstacle track and a heavy-duty mechanical combat ring with pneumatic weapons and spinners.",
    speakers: [
      { name: "Dr. Naveed Shah", role: "Associate Professor of Mechatronics", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80" }
    ],
    schedule: [
      { time: "09:00 AM", title: "Safety Inspection & Weigh-In", desc: "Weight verification, battery check, and fail-safe testing." },
      { time: "11:00 AM", title: "Autonomous Speed Run Rounds", desc: "Robots navigate complex maze pathways and obstacle courses." },
      { time: "02:30 PM", title: "Combat Elimination Matches", desc: "Head-to-head tactical robot battles in the enclosed battle-cage." }
    ],
    rules: [
      "Combat bots must weigh under 5.0 kg and operate on approved 2.4 GHz radio controls.",
      "All batteries must be securely housed inside protective polycarbonate chassis.",
      "Emergency kill switches must be externally accessible."
    ]
  },
  {
    id: 9,
    title: "Table Tennis & Badminton Open Championship",
    category: "Sports",
    badgeClass: "badge-sports",
    date: "Feb 05, 2027",
    time: "11:00 AM - 06:00 PM",
    venue: "Indoor Gymnasium, SMIU",
    organizer: "SMIU Athletics Club",
    fee: "Free",
    countdownDate: "2027-02-05T11:00:00",
    image: "https://images.unsplash.com/photo-1534158914592-062992fbe900?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Fast-paced indoor racquet tournament featuring boys' and girls' singles and mixed doubles championships.",
    longDescription: "Test your lightning-fast reflexes and court agility. The SMIU Indoor Championship welcomes recreational and varsity racquet athletes to compete under official badminton and table tennis federations rules.",
    speakers: [
      { name: "Ms. Shabana Kausar", role: "Head Coach, Sindh Table Tennis Association", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80" }
    ],
    schedule: [
      { time: "11:00 AM", title: "Preliminary Singles Fixtures", desc: "Best-of-three sets knockout qualification." },
      { time: "03:00 PM", title: "Doubles & Mixed Pairs Finals", desc: "Championship matches on center courts." }
    ],
    rules: [
      "Standard BWF and ITTF tournament rules apply.",
      "Non-marking rubber-soled court shoes are strictly mandatory in the gym.",
      "Participants must register at least 30 minutes before their scheduled game."
    ]
  },
  {
    id: 10,
    title: "Visual Arts & Photography Annual Showcase",
    category: "Cultural",
    badgeClass: "badge-cultural",
    date: "Feb 10, 2027",
    time: "10:00 AM - 05:00 PM",
    venue: "Art Gallery & Hasanally Hall",
    organizer: "SMIU Media & Photography Club",
    fee: "Free Entry",
    countdownDate: "2027-02-10T10:00:00",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=800&q=80",
    shortDescription: "An inspiring exhibition of oil paintings, architectural photography, digital illustrations, and short films.",
    longDescription: "Showcasing over 120 student art submissions curated around the theme 'Karachi: Shadows & Illumination'. Visitors can enjoy guided gallery walks, vote in the People's Choice Award, and interact with featured student painters and photographers.",
    speakers: [
      { name: "Aftab Zaki", role: "Award-winning Documentary Photographer", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80" }
    ],
    schedule: [
      { time: "10:00 AM", title: "Gallery Opening & Curator Speech", desc: "First public viewing of all displayed artwork categories." },
      { time: "02:00 PM", title: "Hands-on Masterclass: Composition in Urban Light", desc: "Live studio lighting and portraiture demonstration." },
      { time: "04:30 PM", title: "Best in Show Awards", desc: "Framed certificates and photography equipment grants awarded." }
    ],
    rules: [
      "All submissions must be original work created within the past 12 months.",
      "Framing and mounting standards will be provided upon acceptance.",
      "Touching gallery pieces without permission is strictly prohibited."
    ]
  },
  {
    id: 11,
    title: "Cloud Computing & DevOps Industry Workshop",
    category: "Workshops",
    badgeClass: "badge-workshop",
    date: "Feb 16, 2027",
    time: "01:30 PM - 05:30 PM",
    venue: "Software Engineering Computing Lab 2",
    organizer: "Department of Software Engineering",
    fee: "Free (Registration Required)",
    countdownDate: "2027-02-16T13:30:00",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    shortDescription: "A hands-on intensive masterclass on Docker containers, Kubernetes clusters, and automated GitHub CI/CD pipelines.",
    longDescription: "Modern software engineering demands robust deployment automations. In this practical industry-led workshop, students will containerize a full-stack microservices application, write Dockerfiles, configure Kubernetes pods, and build continuous deployment workflows.",
    speakers: [
      { name: "Muhammad Usman", role: "Senior DevOps Engineer, Careem / Uber", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80" }
    ],
    schedule: [
      { time: "01:30 PM", title: "Container Fundamentals with Docker", desc: "Images, volumes, layers, and networking in production." },
      { time: "03:15 PM", title: "Kubernetes Orchestration & Helm Charts", desc: "Deploying microservices and managing auto-scaling pods." },
      { time: "04:45 PM", title: "GitHub Actions CI/CD Pipeline Lab", desc: "Automating unit tests, container builds, and cloud deployment." }
    ],
    rules: [
      "Participants must possess basic familiarity with Linux command-line terminals.",
      "Laptop with Docker Desktop and Git pre-configured is required.",
      "Seats are limited to 45 participants on a first-come, first-served basis."
    ]
  },
  {
    id: 12,
    title: "Annual Career Fair & Corporate Connect 2027",
    category: "Academic",
    badgeClass: "badge-academic",
    date: "Feb 25, 2027",
    time: "09:30 AM - 04:30 PM",
    venue: "SMIU Convocation Grounds & Exhibition Halls",
    organizer: "Student Affairs Office & Placement Cell",
    fee: "Free for All Graduating Batches",
    countdownDate: "2027-02-25T09:30:00",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Over 50 multinational software houses, banks, and telecom conglomerates interviewing graduating students for jobs & internships.",
    longDescription: "The flagship corporate recruitment drive of Sindh Madressatul Islam University. Graduating seniors and alumni can submit resumes directly to hiring managers, take on-the-spot technical interviews, and attend career counseling seminars.",
    speakers: [
      { name: "Dr. Mujeeb Sahrai", role: "Vice Chancellor, SMIU", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80" },
      { name: "Rashid Latif", role: "Head of Talent Acquisition, HBL Technology", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80" }
    ],
    schedule: [
      { time: "09:30 AM", title: "Corporate Inauguration & Welcome Address", desc: "Welcome address to CEO delegations and corporate partners." },
      { time: "10:30 AM - 03:30 PM", title: "Recruitment Stalls & Walk-in Interviews", desc: "Direct interviews and resume submissions across 50+ corporate booths." },
      { time: "03:45 PM", title: "Offer Letter Presentations & Concluding Session", desc: "On-the-spot job offer announcements." }
    ],
    rules: [
      "Professional formal attire is strictly required for entry.",
      "Students must bring at least 10 printed copies of their updated resume.",
      "Valid SMIU student identification card is mandatory at the security desk."
    ]
  }
];

// -----------------------------------------------------------------------------
// DOM INITIALIZATION FOR EVENTS & DETAIL PAGES
// -----------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  // Check if we are on the Events page (events.html)
  const eventsContainer = document.getElementById('eventsGridContainer');
  if (eventsContainer) {
    initEventsPage();
  }

  // Check if we are on the Homepage (index.html)
  const featuredEventsContainer = document.getElementById('featuredEventsContainer');
  if (featuredEventsContainer) {
    renderFeaturedEvents(featuredEventsContainer);
  }

  // Check if we are on Event Detail page (event-detail.html)
  const eventDetailContainer = document.getElementById('eventDetailMain');
  if (eventDetailContainer) {
    initEventDetailPage();
  }
});

/**
 * Initializes events page filters, live search, and schedule table
 */
function initEventsPage() {
  const container = document.getElementById('eventsGridContainer');
  const searchInput = document.getElementById('eventSearchInput');
  const filterButtons = document.querySelectorAll('.category-filter-btn');
  const noResultsAlert = document.getElementById('noResultsMessage');
  const scheduleTableBody = document.getElementById('scheduleTableBody');

  let currentCategory = 'all';
  let searchQuery = '';

  // Function to filter and render cards
  function filterAndDisplayEvents() {
    const filtered = smiuEventsData.filter(event => {
      const matchesCategory = (currentCategory === 'all' || event.category.toLowerCase() === currentCategory.toLowerCase());
      const matchesSearch = (
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.venue.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return matchesCategory && matchesSearch;
    });

    // Render cards
    renderEventCards(filtered, container);

    // Toggle No Results Message
    if (noResultsAlert) {
      if (filtered.length === 0) {
        noResultsAlert.classList.remove('d-none');
      } else {
        noResultsAlert.classList.add('d-none');
      }
    }
  }

  // Event Listeners for Filter Buttons
  filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterButtons.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      currentCategory = e.target.getAttribute('data-category') || 'all';
      filterAndDisplayEvents();
    });
  });

  // Real-time Search Input Listener
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      filterAndDisplayEvents();
    });
  }

  // Render initial cards
  filterAndDisplayEvents();

  // Populate Schedule Table
  if (scheduleTableBody) {
    populateScheduleTable(smiuEventsData, scheduleTableBody);
  }
}

/**
 * Renders an array of event objects into responsive Bootstrap grid cards
 */
function renderEventCards(events, targetElement) {
  targetElement.innerHTML = '';

  events.forEach(event => {
    const col = document.createElement('div');
    // Responsive grid layout: Mobile 1 column (col-12), Tablet 2 columns (col-md-6), Desktop 4 columns (col-lg-4 col-xl-3)
    col.className = 'col-12 col-md-6 col-lg-4 col-xl-3 mb-4';

    col.innerHTML = `
      <article class="event-card">
        <div class="event-card-img-wrap">
          <img src="${event.image}" alt="${event.title}" loading="lazy">
          <div class="event-date-pill">
            <i class="bi bi-calendar-event"></i> ${event.date}
          </div>
          <div class="event-category-pill">
            <span class="badge-category ${event.badgeClass}">${event.category}</span>
          </div>
        </div>
        <div class="event-card-body">
          <h3 class="event-card-title">${event.title}</h3>
          <div class="event-meta">
            <div class="event-meta-item">
              <i class="bi bi-clock"></i> <span>${event.time}</span>
            </div>
            <div class="event-meta-item">
              <i class="bi bi-geo-alt"></i> <span>${event.venue}</span>
            </div>
          </div>
          <p class="event-card-desc">${event.shortDescription}</p>
          <div class="event-card-footer">
            <span class="event-fee-badge text-success"><i class="bi bi-tag-fill me-1"></i>${event.fee}</span>
            <a href="event-detail.html?id=${event.id}" class="btn btn-sm btn-primary-custom">
              View Details <i class="bi bi-arrow-right"></i>
            </a>
          </div>
        </div>
      </article>
    `;
    targetElement.appendChild(col);
  });
}

/**
 * Renders the top 4 featured events on the homepage
 */
function renderFeaturedEvents(targetElement) {
  const featured = smiuEventsData.slice(0, 4);
  targetElement.innerHTML = '';

  featured.forEach(event => {
    const col = document.createElement('div');
    col.className = 'col-12 col-md-6 col-lg-3 mb-4';

    col.innerHTML = `
      <article class="event-card">
        <div class="event-card-img-wrap">
          <img src="${event.image}" alt="${event.title}" loading="lazy">
          <div class="event-date-pill">
            <i class="bi bi-calendar-event"></i> ${event.date}
          </div>
          <div class="event-category-pill">
            <span class="badge-category ${event.badgeClass}">${event.category}</span>
          </div>
        </div>
        <div class="event-card-body">
          <h3 class="event-card-title">${event.title}</h3>
          <div class="event-meta">
            <div class="event-meta-item">
              <i class="bi bi-clock"></i> <span>${event.time}</span>
            </div>
            <div class="event-meta-item">
              <i class="bi bi-geo-alt"></i> <span>${event.venue}</span>
            </div>
          </div>
          <p class="event-card-desc">${event.shortDescription}</p>
          <div class="event-card-footer">
            <span class="event-fee-badge text-success"><i class="bi bi-tag-fill me-1"></i>${event.fee}</span>
            <a href="event-detail.html?id=${event.id}" class="btn btn-sm btn-primary-custom">
              View Details <i class="bi bi-arrow-right"></i>
            </a>
          </div>
        </div>
      </article>
    `;
    targetElement.appendChild(col);
  });
}

/**
 * Populates the events table on events.html
 */
function populateScheduleTable(events, tbody) {
  tbody.innerHTML = '';
  events.forEach((item, index) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td class="fw-bold">${item.date}</td>
      <td><span class="badge bg-light text-dark border">${item.time}</span></td>
      <td>
        <span class="fw-semibold text-primary">${item.title}</span>
        <br><small class="text-muted"><i class="bi bi-building"></i> ${item.organizer}</small>
      </td>
      <td><span class="badge-category ${item.badgeClass}">${item.category}</span></td>
      <td><i class="bi bi-geo-alt text-danger me-1"></i>${item.venue}</td>
      <td><span class="badge bg-success-subtle text-success border border-success-subtle px-2 py-1">Open</span></td>
      <td>
        <a href="event-detail.html?id=${item.id}" class="btn btn-sm btn-outline-custom">
          Details
        </a>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

/**
 * Initializes the Event Detail page dynamically according to the URL query param "?id=X"
 */
function initEventDetailPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const eventId = parseInt(urlParams.get('id'), 10) || 1;
  const event = smiuEventsData.find(e => e.id === eventId) || smiuEventsData[0];

  // Update Page Title and Breadcrumb
  document.title = `${event.title} - SMIU Events Portal`;
  const breadcrumbEl = document.getElementById('detailBreadcrumbTitle');
  if (breadcrumbEl) breadcrumbEl.textContent = event.title;

  // Banner details
  const bannerEl = document.getElementById('detailBanner');
  if (bannerEl) {
    bannerEl.style.backgroundImage = `url('${event.image}')`;
  }

  const titleEl = document.getElementById('detailTitle');
  if (titleEl) titleEl.textContent = event.title;

  const categoryBadgeEl = document.getElementById('detailCategoryBadge');
  if (categoryBadgeEl) {
    categoryBadgeEl.className = `badge-category ${event.badgeClass}`;
    categoryBadgeEl.textContent = event.category;
  }

  // Meta facts
  const dateEl = document.getElementById('detailDate');
  if (dateEl) dateEl.textContent = event.date;

  const timeEl = document.getElementById('detailTime');
  if (timeEl) timeEl.textContent = event.time;

  const venueEl = document.getElementById('detailVenue');
  if (venueEl) venueEl.textContent = event.venue;

  const organizerEl = document.getElementById('detailOrganizer');
  if (organizerEl) organizerEl.textContent = event.organizer;

  const feeEl = document.getElementById('detailFee');
  if (feeEl) feeEl.textContent = event.fee;

  const descEl = document.getElementById('detailDescription');
  if (descEl) descEl.textContent = event.longDescription;

  // Register Now Button Link to registration.html?event=ID
  const registerBtn = document.getElementById('detailRegisterBtn');
  if (registerBtn) {
    registerBtn.href = `registration.html?event=${event.id}`;
  }

  // Populate Speakers
  const speakersContainer = document.getElementById('detailSpeakersContainer');
  if (speakersContainer) {
    speakersContainer.innerHTML = '';
    event.speakers.forEach(speaker => {
      const spCol = document.createElement('div');
      spCol.className = 'col-6 col-md-4 mb-3';
      spCol.innerHTML = `
        <div class="speaker-card">
          <img src="${speaker.img}" alt="${speaker.name}" class="speaker-img">
          <h5 class="mb-1 fs-6">${speaker.name}</h5>
          <p class="text-muted small mb-0">${speaker.role}</p>
        </div>
      `;
      speakersContainer.appendChild(spCol);
    });
  }

  // Populate Schedule Accordion
  const accordionContainer = document.getElementById('detailScheduleAccordion');
  if (accordionContainer) {
    accordionContainer.innerHTML = '';
    event.schedule.forEach((item, index) => {
      const collapseId = `collapseSchedule${index}`;
      const headingId = `headingSchedule${index}`;
      const isFirst = index === 0;

      const accItem = document.createElement('div');
      accItem.className = 'accordion-item border-0 mb-2 shadow-sm rounded overflow-hidden';
      accItem.innerHTML = `
        <h2 class="accordion-header" id="${headingId}">
          <button class="accordion-button ${isFirst ? '' : 'collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#${collapseId}" aria-expanded="${isFirst}">
            <i class="bi bi-clock-history me-2 text-warning"></i>
            <span class="fw-bold me-3 text-primary">${item.time}</span> - ${item.title}
          </button>
        </h2>
        <div id="${collapseId}" class="accordion-collapse collapse ${isFirst ? 'show' : ''}" aria-labelledby="${headingId}" data-bs-parent="#detailScheduleAccordion">
          <div class="accordion-body bg-light text-secondary">
            ${item.desc}
          </div>
        </div>
      `;
      accordionContainer.appendChild(accItem);
    });
  }

  // Populate Participation Rules
  const rulesList = document.getElementById('detailRulesList');
  if (rulesList) {
    rulesList.innerHTML = '';
    event.rules.forEach(rule => {
      const li = document.createElement('li');
      li.className = 'mb-2 d-flex align-items-start gap-2';
      li.innerHTML = `<i class="bi bi-check-circle-fill text-success mt-1"></i> <span>${rule}</span>`;
      rulesList.appendChild(li);
    });
  }

  // Start Live Countdown Timer
  startCountdown(event.countdownDate);
}

/**
 * Calculates and updates countdown timer every second
 */
function startCountdown(targetDateString) {
  const targetDate = new Date(targetDateString).getTime();

  function updateTimer() {
    const now = new Date().getTime();
    const difference = targetDate - now;

    const daysEl = document.getElementById('timerDays');
    const hoursEl = document.getElementById('timerHours');
    const minsEl = document.getElementById('timerMinutes');
    const secsEl = document.getElementById('timerSeconds');

    if (difference <= 0) {
      if (daysEl) daysEl.textContent = '00';
      if (hoursEl) hoursEl.textContent = '00';
      if (minsEl) minsEl.textContent = '00';
      if (secsEl) secsEl.textContent = '00';
      return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    if (daysEl) daysEl.textContent = days.toString().padStart(2, '0');
    if (hoursEl) hoursEl.textContent = hours.toString().padStart(2, '0');
    if (minsEl) minsEl.textContent = minutes.toString().padStart(2, '0');
    if (secsEl) secsEl.textContent = seconds.toString().padStart(2, '0');
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}
