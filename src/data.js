// Sanara demo content. All clinic, doctor, patient, stats and price data is
// fictional placeholder data - swap it per client when rebranding the template.

export const STATS = [
  { value: 15, suffix: "+", label: "Specialties" },
  { value: 40, suffix: "+", label: "Expert doctors" },
  { value: 98, suffix: "%", label: "Patient satisfaction" },
  { value: 2400, suffix: "+", label: "Verified reviews" },
];

export const INSURANCE = ["Aetna", "Cigna", "Blue Cross", "UnitedHealthcare", "Humana", "Kaiser"];

export const DOCTORS = [
  {
    slug: "amara-khan", name: "Dr. Amara Khan", designation: "Consultant Physician",
    specialty: "Family Medicine", serviceSlug: "family-medicine",
    image: "/images/doctor-female-1.jpg", experience: 14, rating: 4.9, reviewsCount: 412,
    fee: 65, availability: "Available today", languages: ["English", "Urdu", "Hindi"],
    qualifications: ["MBBS, King's College London", "MRCGP, Royal College of GPs", "Diploma in Diabetes Care"],
    specializations: ["Preventive care", "Diabetes management", "Women's wellness", "Chronic care plans"],
    times: ["Mon to Fri, 9 AM - 5 PM", "Sat, 10 AM - 2 PM", "Online, Tue and Thu evenings"],
    bio: "Dr. Khan leads our family medicine practice with a calm, prevention-first approach. She believes great care starts with listening, clear explanations and a plan you actually understand.",
    reviews: [
      { name: "Sarah M.", rating: 5, text: "Dr. Khan explained everything so clearly. I never felt rushed, and my follow-up plan was in the app the same evening." },
      { name: "Imran R.", rating: 5, text: "Booked in the morning, seen the same day. The whole visit felt premium from reception to checkout." },
    ],
  },
  {
    slug: "david-okafor", name: "Dr. David Okafor", designation: "Consultant Cardiologist",
    specialty: "Cardiology", serviceSlug: "cardiology",
    image: "/images/doctor-male-1.jpg", experience: 12, rating: 4.9, reviewsCount: 358,
    fee: 95, availability: "Available tomorrow", languages: ["English", "French"],
    qualifications: ["MBBS, University of Ibadan", "MRCP Cardiology", "Fellowship in Preventive Cardiology"],
    specializations: ["Heart screening", "Hypertension", "ECG and stress testing", "Cholesterol management"],
    times: ["Mon, Wed, Fri, 10 AM - 6 PM", "Online, Wed afternoons"],
    bio: "Dr. Okafor focuses on early detection and practical heart-health plans. His screening programs combine modern diagnostics with lifestyle coaching that fits real life.",
    reviews: [
      { name: "Michael T.", rating: 5, text: "Thorough ECG review and a clear plan for my blood pressure. Best cardiology visit I have had." },
      { name: "Grace A.", rating: 5, text: "Calm, precise and kind. My reports were explained line by line." },
    ],
  },
  {
    slug: "mei-lin-chen", name: "Dr. Mei-Lin Chen", designation: "Consultant Dermatologist",
    specialty: "Dermatology", serviceSlug: "dermatology",
    image: "/images/doctor-female-2.jpg", experience: 10, rating: 5.0, reviewsCount: 486,
    fee: 85, availability: "Available today", languages: ["English", "Mandarin", "Cantonese"],
    qualifications: ["MD Dermatology, National University of Singapore", "Board Certified, Dermatology", "Advanced Aesthetics Diploma"],
    specializations: ["Medical dermatology", "Acne and pigmentation", "Skin screening", "Aesthetic treatments"],
    times: ["Tue to Sat, 10 AM - 7 PM", "Online skin reviews, Fri"],
    bio: "Dr. Chen blends medical dermatology with a gentle aesthetic eye. Every treatment plan starts with skin health first, then visible, natural results.",
    reviews: [
      { name: "Lena K.", rating: 5, text: "My skin transformed in eight weeks. Honest advice, no upselling, beautiful clinic." },
      { name: "Omar S.", rating: 5, text: "Booked a skin screening online and had my results explained the same week." },
    ],
  },
  {
    slug: "sofia-ramirez", name: "Dr. Sofia Ramirez", designation: "Consultant Pediatrician",
    specialty: "Pediatrics", serviceSlug: "pediatrics",
    image: "/images/doctor-female-3.jpg", experience: 11, rating: 4.9, reviewsCount: 529,
    fee: 60, availability: "Available today", languages: ["English", "Spanish"],
    qualifications: ["MD Pediatrics, University of Barcelona", "Fellowship in Child Development", "Certified Lactation Consultant"],
    specializations: ["Newborn care", "Vaccinations", "Child development", "Allergy management"],
    times: ["Mon to Sat, 9 AM - 6 PM", "Online parent consults, daily"],
    bio: "Dr. Ramirez makes clinic visits feel like play. Parents get clear guidance, children get patience, and every milestone is tracked in your portal.",
    reviews: [
      { name: "Elena V.", rating: 5, text: "My daughter actually asks to visit Dr. Sofia. Vaccination days are calm now." },
      { name: "James P.", rating: 5, text: "Same-day appointment for a fever, clear plan, follow-up message next morning." },
    ],
  },
  {
    slug: "liam-carter", name: "Dr. Liam Carter", designation: "Lead Physiotherapist",
    specialty: "Physiotherapy", serviceSlug: "physiotherapy",
    image: "/images/doctor-male-2.jpg", experience: 9, rating: 4.8, reviewsCount: 274,
    fee: 55, availability: "Available tomorrow", languages: ["English"],
    qualifications: ["BSc Physiotherapy, University of Sydney", "MSc Sports Rehabilitation", "Certified Strength Coach"],
    specializations: ["Sports injuries", "Post-surgery rehab", "Back and neck pain", "Movement screening"],
    times: ["Mon to Fri, 8 AM - 8 PM", "Sat, 9 AM - 3 PM"],
    bio: "Liam builds rehab programs around your goals, whether that is returning to sport or simply moving without pain. Progress is measured, not guessed.",
    reviews: [
      { name: "Noah B.", rating: 5, text: "Back to running in six weeks after my knee injury. Structured, motivating, honest." },
      { name: "Aisha D.", rating: 5, text: "My chronic back pain finally has a plan that works." },
    ],
  },
  {
    slug: "hana-yusuf", name: "Dr. Hana Yusuf", designation: "Cosmetic Dentist",
    specialty: "Dental Care", serviceSlug: "dental-care",
    image: "/images/doctor-female-4.jpg", experience: 13, rating: 4.9, reviewsCount: 601,
    fee: 70, availability: "Available today", languages: ["English", "Arabic"],
    qualifications: ["BDS, University of Jordan", "MSc Prosthodontics", "Invisalign Certified Provider"],
    specializations: ["Smile design", "Implants", "Clear aligners", "Painless dentistry"],
    times: ["Mon to Sat, 10 AM - 8 PM", "Online smile consults, Sun"],
    bio: "Dr. Yusuf designs smiles that still look like you, only healthier. Gentle techniques, transparent pricing and digital previews before treatment begins.",
    reviews: [
      { name: "Mariam H.", rating: 5, text: "I saw my new smile on screen before we started. The result matched the preview." },
      { name: "Tom W.", rating: 5, text: "Completely painless implant process. Worth every penny." },
    ],
  },
];

const svc = (o) => ({ process: [
  { title: "Consultation", text: "We listen first, review your history and agree clear goals together." },
  { title: "Diagnosis", text: "Modern diagnostics and honest findings, explained in plain language." },
  { title: "Treatment", text: "A personalised plan delivered by specialists with premium equipment." },
  { title: "Follow-up", text: "Progress tracked in your patient portal with reminders and reviews." },
], ...o });

export const SERVICES = [
  svc({ slug: "family-medicine", name: "Family Medicine", icon: "Stethoscope", image: "/images/service-family.jpg",
    tagline: "Everyday care for the whole family", price: 65, duration: "30 min",
    description: "Your first call for everyday health. Same-day appointments, preventive screening, chronic care management and clear referrals when you need a specialist.",
    benefits: ["Same-day appointments", "Annual health screening", "Diabetes and blood pressure care", "Vaccinations for all ages", "Digital prescriptions in your portal"],
    doctorSlugs: ["amara-khan"],
    faqs: [
      { q: "Can I see a doctor today?", a: "Yes. We hold same-day slots every morning for family medicine, in person or online." },
      { q: "Do you manage long-term conditions?", a: "Yes. Diabetes, hypertension, asthma and thyroid care plans include scheduled reviews and lab tracking in your portal." },
    ] }),
  svc({ slug: "dental-care", name: "Dental Care", icon: "Sparkles", image: "/images/service-dental.jpg",
    tagline: "Gentle dentistry and smile design", price: 70, duration: "45 min",
    description: "From check-ups and hygiene to implants, aligners and full smile design, with digital previews and transparent pricing before treatment begins.",
    benefits: ["Digital smile preview", "Painless techniques", "Implants and clear aligners", "Same-week appointments", "Transparent written estimates"],
    doctorSlugs: ["hana-yusuf"],
    faqs: [
      { q: "Is treatment really painless?", a: "We use gentle anaesthesia, sedation options and a stop-anytime signal so you stay in control." },
      { q: "Can I see my result first?", a: "Yes. Smile design cases include a digital preview before any treatment starts." },
    ] }),
  svc({ slug: "dermatology", name: "Dermatology", icon: "Sun", image: "/images/service-dermatology.jpg",
    tagline: "Medical and aesthetic skin health", price: 85, duration: "40 min",
    description: "Board-certified dermatology for acne, pigmentation, skin screening and aesthetic treatments that keep results natural and skin healthy.",
    benefits: ["Full skin screening", "Acne and pigmentation programs", "Medical-grade facials", "Mole mapping and monitoring", "Honest, no-upsell advice"],
    doctorSlugs: ["mei-lin-chen"],
    faqs: [
      { q: "How often should I screen my skin?", a: "Once a year for most adults, sooner if a mole changes in size, shape or colour." },
      { q: "Do treatments need downtime?", a: "Most have little to no downtime. Your doctor will plan around your schedule." },
    ] }),
  svc({ slug: "pediatrics", name: "Pediatrics", icon: "Baby", image: "/images/service-pediatrics.jpg",
    tagline: "Calm, playful care for children", price: 60, duration: "30 min",
    description: "Newborn care, vaccinations, development checks and same-day sick visits in a space designed to keep children relaxed and parents informed.",
    benefits: ["Same-day sick visits", "Vaccination schedules tracked", "Development milestones", "Parent guidance in your portal", "Playful, fear-free rooms"],
    doctorSlugs: ["sofia-ramirez"],
    faqs: [
      { q: "What if my child is ill today?", a: "Book a same-day sick visit or start with an online parent consult and we will guide you." },
      { q: "Are vaccinations tracked?", a: "Yes. Every vaccine and milestone appears in your patient portal with reminders." },
    ] }),
  svc({ slug: "cardiology", name: "Cardiology", icon: "HeartPulse", image: "/images/service-cardiology.jpg",
    tagline: "Heart screening and prevention", price: 95, duration: "45 min",
    description: "Comprehensive heart screening, ECG and stress testing, blood pressure and cholesterol programs led by consultant cardiologists.",
    benefits: ["ECG and stress testing", "Blood pressure programs", "Cholesterol management", "Family-risk screening", "Clear written heart plan"],
    doctorSlugs: ["david-okafor"],
    faqs: [
      { q: "Who should get a heart screening?", a: "Adults over 40, anyone with family history, or if you have chest discomfort, breathlessness or palpitations." },
      { q: "How fast are results?", a: "Most results are explained at your visit, with the full report in your portal within 48 hours." },
    ] }),
  svc({ slug: "physiotherapy", name: "Physiotherapy", icon: "Activity", image: "/images/service-physio.jpg",
    tagline: "Move better, recover faster", price: 55, duration: "50 min",
    description: "Sports injury rehab, post-surgery recovery and chronic pain programs with measured progress and home exercise plans in your portal.",
    benefits: ["Movement screening", "Sports injury rehab", "Post-surgery programs", "Home exercise videos", "Progress measured every visit"],
    doctorSlugs: ["liam-carter"],
    faqs: [
      { q: "How many sessions will I need?", a: "Your first visit includes an assessment and a realistic session plan with milestones." },
      { q: "Do you treat back pain?", a: "Yes, back and neck pain are among our most common and successful programs." },
    ] }),
  svc({ slug: "womens-health", name: "Women's Health", icon: "Flower2", image: "/images/service-womens-health.jpg",
    tagline: "Private, specialist women's care", price: 75, duration: "40 min",
    description: "Gynaecology, screening, fertility guidance and menopause care in a private, unhurried setting with female specialists.",
    benefits: ["Annual screening and smears", "Fertility guidance", "Menopause care", "Private consultation rooms", "Female specialists"],
    doctorSlugs: ["amara-khan"],
    faqs: [
      { q: "Can I request a female doctor?", a: "Yes. Our women's health team is led by female specialists and you can choose at booking." },
      { q: "Are results confidential?", a: "Completely. Results go only to your secure patient portal." },
    ] }),
  svc({ slug: "eye-care", name: "Eye Care", icon: "Eye", image: "/images/service-eye-care.jpg",
    tagline: "Vision checks and eye health", price: 50, duration: "30 min",
    description: "Comprehensive eye exams, prescription updates, contact lens fitting and screening for glaucoma, cataracts and diabetic eye disease.",
    benefits: ["Full eye health exam", "Same-day prescriptions", "Contact lens fitting", "Glaucoma screening", "Children's vision checks"],
    doctorSlugs: ["mei-lin-chen"],
    faqs: [
      { q: "How often should I test my eyes?", a: "Every two years for most adults, yearly if you wear lenses or have diabetes." },
      { q: "Do you fit contact lenses?", a: "Yes, including trial lenses and aftercare checks." },
    ] }),
  svc({ slug: "mental-health", name: "Mental Health", icon: "Brain", image: "/images/service-mental-health.jpg",
    tagline: "Therapy and emotional wellbeing", price: 80, duration: "50 min",
    description: "Confidential therapy for anxiety, stress, sleep and life transitions, in person or by secure video, with psychologists who listen first.",
    benefits: ["In-person or video therapy", "Anxiety and stress programs", "Sleep improvement plans", "Fully confidential", "Evening appointments"],
    doctorSlugs: ["sofia-ramirez"],
    faqs: [
      { q: "Is therapy confidential?", a: "Yes. Session notes are private and never shared without your consent." },
      { q: "Can I start online?", a: "Yes. Many patients begin with secure video sessions from home." },
    ] }),
  svc({ slug: "orthopedics", name: "Orthopedics", icon: "Bone", image: "/images/service-orthopedics.jpg",
    tagline: "Bones, joints and sports medicine", price: 90, duration: "40 min",
    description: "Joint pain, sports injuries and fracture follow-up with on-site imaging, honest surgical advice and rehab under one roof.",
    benefits: ["On-site X-ray imaging", "Joint pain assessment", "Sports injury care", "Fracture follow-up", "Rehab under one roof"],
    doctorSlugs: ["liam-carter", "david-okafor"],
    faqs: [
      { q: "Do I need a referral?", a: "No. You can book directly and we will arrange imaging if needed." },
      { q: "Will I need surgery?", a: "Most patients do not. We exhaust conservative treatment first and explain every option." },
    ] }),
];

export const TESTIMONIALS = [
  { name: "Sarah Mitchell", service: "Family Medicine", image: "/images/patient-1.jpg", rating: 5,
    text: "Booking took two minutes and I was seen the same day. The clinic feels like a boutique hotel, and my results were in the app before dinner." },
  { name: "Daniel Brooks", service: "Cardiology", image: "/images/patient-2.jpg", rating: 5,
    text: "A heart screening that actually explained my numbers. Clear plan, zero scare tactics, and reminders that keep me on track." },
  { name: "Margaret Ellis", service: "Physiotherapy", image: "/images/patient-3.jpg", rating: 5,
    text: "At 68 I am gardening again without pain. The team measured my progress every visit and celebrated every small win with me." },
  { name: "Yusuf Ali", service: "Dental Care", image: "/images/patient-4.jpg", rating: 5,
    text: "I saw my new smile on screen before treatment began. Painless, transparent pricing, and the result matched the preview exactly." },
];

export const FAQS = [
  { q: "How do I book my first appointment?", a: "Choose a service and doctor, pick a date and time, and confirm. It takes about two minutes, and you can reschedule or cancel free of charge up to 4 hours before your visit." },
  { q: "Which insurance plans do you accept?", a: "We work with Aetna, Cigna, Blue Cross, UnitedHealthcare, Humana and Kaiser, and we verify your cover before your visit so there are no surprises." },
  { q: "Do you offer online consultations?", a: "Yes. Most follow-ups and many first visits can happen by secure video, with prescriptions and lab orders sent straight to your portal." },
  { q: "What should I bring to my visit?", a: "Bring your ID, insurance card and any recent reports. You can also upload documents to your patient portal before you arrive." },
  { q: "Can I reschedule or cancel?", a: "Anytime from your patient portal, free of charge up to 4 hours before your appointment." },
  { q: "Is my health data private?", a: "Yes. Your records are encrypted, access is role-based, and nothing is shared without your consent." },
];

export const FACILITIES = [
  { title: "Reception and Lounge", text: "A calm arrival with concierge check-in and no queues.", image: "/images/clinic-interior.jpg" },
  { title: "Treatment Rooms", text: "Bright, private rooms designed for comfort and dignity.", image: "/images/facility-treatment.jpg" },
  { title: "Diagnostics Suite", text: "Modern imaging and lab equipment for same-day answers.", image: "/images/facility-equipment.jpg" },
  { title: "Patient Lounge", text: "Rest, recover and wait in a space that feels like a hotel.", image: "/images/facility-lounge.jpg" },
  { title: "Consultation Suites", text: "Unhurried conversations in elegant, private offices.", image: "/images/facility-consult-room.jpg" },
  { title: "City Center Location", text: "Easy to reach, with parking and step-free access.", image: "/images/facility-exterior.jpg" },
];

export const VARIANTS = [
  { title: "Dental Clinics", image: "/images/variant-dental.jpg" },
  { title: "Veterinary Hospitals", image: "/images/variant-vet.jpg" },
  { title: "Cosmetic and Med Spa", image: "/images/variant-cosmetic.jpg" },
  { title: "Cardiology Practices", image: "/images/variant-cardiology.jpg" },
  { title: "Children's Clinics", image: "/images/variant-pediatrics.jpg" },
  { title: "Physiotherapy Centers", image: "/images/variant-physio.jpg" },
];

export const GALLERY = [
  { title: "Wellness Studio", image: "/images/gallery-wellness.jpg" },
  { title: "On-site Laboratory", image: "/images/gallery-lab.jpg" },
  { title: "Children's Corner", image: "/images/gallery-kids.jpg" },
  { title: "Clinic Cafe", image: "/images/gallery-cafe.jpg" },
];

export const TIME_SLOTS = ["9:00 AM", "9:40 AM", "10:20 AM", "11:00 AM", "11:40 AM", "1:00 PM", "1:40 PM", "2:20 PM", "3:00 PM", "3:40 PM", "4:30 PM", "5:10 PM", "6:00 PM", "6:40 PM"];
