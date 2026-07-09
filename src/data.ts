import { Trainer, FitnessClass, Testimonial, FAQItem, NutritionPlan } from "./types";

export const trainers: Trainer[] = [
  {
    id: "trainer-1",
    name: "Michael Carter",
    role: "Strength & Conditioning Coach",
    experience: "8 Years",
    specialty: "Bodybuilding & Powerlifting",
    bio: "Michael specializes in hypertrophic training, raw physical strength development, and mechanical form correction. He has trained national-level physique competitors.",
    certifications: ["NASM-PES", "CSCS *D", "USAW Level 1"],
    imageUrl: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "trainer-2",
    name: "Sophia Wilson",
    role: "Fitness & Lifestyle Expert",
    experience: "6 Years",
    specialty: "Weight Loss & Functional Fitness",
    bio: "Sophia's approach focuses on sustainable behavioral changes, conditioning, and creating a balanced relationship with fitness and nutrition.",
    certifications: ["ACE-CPT", "FMS Level 2", "Precision Nutrition L1"],
    imageUrl: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "trainer-3",
    name: "Daniel Brooks",
    role: "Head CrossFit Coach",
    experience: "10 Years",
    specialty: "CrossFit & Olympic Weightlifting",
    bio: "Daniel is a former competitive athlete who lives and breathes high-intensity functional training. He loves pushing boundaries and helping members break personal records.",
    certifications: ["CrossFit Level 3", "USAW Level 2", "NASM-CES"],
    imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "trainer-4",
    name: "Emma Johnson",
    role: "Yoga & Mobility Specialist",
    experience: "7 Years",
    specialty: "Yoga, Flexibility & Recovery",
    bio: "Emma teaches the art of control, breath-work, and deep restoration. She designs hybrid mobility routines to help heavy lifters prevent injuries and recover faster.",
    certifications: ["RYT-500", "Yoga Alliance Cert", "FST Specialist"],
    imageUrl: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=600&auto=format&fit=crop"
  }
];

export const classes: FitnessClass[] = [
  {
    id: "class-1",
    name: "HIIT Training",
    duration: "45 Mins",
    trainer: "Sophia Wilson",
    difficulty: "Advanced",
    schedule: "Mon, Wed, Fri at 7:00 AM",
    description: "High-intensity intervals designed to maximize caloric burn and boost metabolic rate.",
    imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "class-2",
    name: "CrossFit",
    duration: "60 Mins",
    trainer: "Daniel Brooks",
    difficulty: "Advanced",
    schedule: "Tue, Thu, Sat at 6:00 PM",
    description: "Constant variation, high intensity, and functional movements for ultimate athleticism.",
    imageUrl: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "class-3",
    name: "Powerlifting",
    duration: "75 Mins",
    trainer: "Michael Carter",
    difficulty: "Advanced",
    schedule: "Mon, Wed, Thu at 5:00 PM",
    description: "Master the big three lifts: Squat, Bench Press, and Deadlift under safe guidance.",
    imageUrl: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "class-4",
    name: "Yoga & Flow",
    duration: "50 Mins",
    trainer: "Emma Johnson",
    difficulty: "Beginner",
    schedule: "Tue, Thu at 8:00 AM / Sat 9:00 AM",
    description: "Increase dynamic balance, stretch deep connective tissue, and soothe your mind.",
    imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "class-5",
    name: "Zumba Dance",
    duration: "45 Mins",
    trainer: "Sophia Wilson",
    difficulty: "Beginner",
    schedule: "Wed, Fri at 6:30 PM",
    description: "High-energy rhythmic cardiovascular dance routine combined with bodyweight core moves.",
    imageUrl: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "class-6",
    name: "Power Boxing",
    duration: "50 Mins",
    trainer: "Daniel Brooks",
    difficulty: "Intermediate",
    schedule: "Mon, Wed at 8:00 PM",
    description: "Bag workouts, pad drills, and explosive upper-body conditioning sequences.",
    imageUrl: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "class-7",
    name: "Functional Training",
    duration: "55 Mins",
    trainer: "Michael Carter",
    difficulty: "Intermediate",
    schedule: "Tue, Thu at 10:00 AM",
    description: "Multi-planar movements to improve coordination, balance, and athletic longevity.",
    imageUrl: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "class-8",
    name: "Pilates Core",
    duration: "50 Mins",
    trainer: "Emma Johnson",
    difficulty: "Intermediate",
    schedule: "Fri at 9:00 AM / Sun 10:00 AM",
    description: "Controlled movements centered heavily around structural core compression and back health.",
    imageUrl: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop"
  }
];

export const galleryItems = [
  { id: "gal-1", tag: "Weight Area", title: "Free Weights & Racks", imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop" },
  { id: "gal-2", tag: "Cardio Machines", title: "Premium Connected Cardio", imageUrl: "https://images.unsplash.com/photo-1578762560072-44314e666008?q=80&w=800&auto=format&fit=crop" },
  { id: "gal-3", tag: "Functional Zone", title: "Athletic Conditioning Area", imageUrl: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=800&auto=format&fit=crop" },
  { id: "gal-4", tag: "Yoga Studio", title: "Mindfulness & Zen Room", imageUrl: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop" },
  { id: "gal-5", tag: "Personal Training", title: "Dedicated 1-on-1 Stations", imageUrl: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop" },
  { id: "gal-6", tag: "Reception", title: "Luxury Reception & Lounge", imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop" },
  { id: "gal-7", tag: "Locker Rooms", title: "Premium Dressing Rooms", imageUrl: "https://images.unsplash.com/photo-1562088287-bde35a1ea917?q=80&w=800&auto=format&fit=crop" },
  { id: "gal-8", tag: "Recovery Area", title: "Post-Workout Ice & Steam Rooms", imageUrl: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=800&auto=format&fit=crop" }
];

export const testimonials: Testimonial[] = [
  {
    id: "test-1",
    name: "Sarah Mitchell",
    role: "Senior Product Designer",
    rating: 5,
    text: "I've lost 18kg in six months thanks to the amazing trainers and supportive community. The high-end equipment makes workouts feel smooth and injury-free.",
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "test-2",
    name: "Marcus Vance",
    role: "Tech Lead & Entrepreneur",
    rating: 5,
    text: "The Elite VIP membership is worth every single dollar. Having a dedicated coach who monitors my body metrics and designs recovery sessions is a complete game changer.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "test-3",
    name: "Elena Rostova",
    role: "Professional Violinist",
    rating: 5,
    text: "Emma's yoga and recovery sessions saved my shoulders from years of repetitive strain. The luxurious steam room is my absolute favorite spot after a long day.",
    imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "test-4",
    name: "David K.",
    role: "Amateur Powerlifter",
    rating: 5,
    text: "Best coaching staff in the city. Under Michael's Strength classes, my deadlift increased from 140kg to 220kg with flawless posture. Best gym ever.",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "test-5",
    name: "Chloe Chen",
    role: "Corporate Consultant",
    rating: 5,
    text: "The 24/7 access matches my highly unpredictable schedule. Elite is immaculate, beautifully styled, and provides actual privacy unlike standard commercial gyms.",
    imageUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "test-6",
    name: "Jonathan Reyes",
    role: "Operations Manager",
    rating: 5,
    text: "The nutrition coaching combined with functional training helped me drop my body fat percentage from 28% down to 14% while retaining lean mass. Outstanding guidance.",
    imageUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=150&auto=format&fit=crop"
  }
];

export const faqs: FAQItem[] = [
  {
    id: "faq-1",
    question: "Do you offer personal trainers?",
    answer: "Yes, we have a world-class team of certified elite trainers. Personal training is included in our Premium and Elite VIP tiers, or can be booked separately as custom individual packages."
  },
  {
    id: "faq-2",
    question: "Can I cancel my membership anytime?",
    answer: "Absolutely. We pride ourselves on transparent, flexible memberships with no hidden lock-in contracts. You can cancel or pause your membership anytime through our member portal or by speaking to reception."
  },
  {
    id: "faq-3",
    question: "Do you have women's exclusive sessions or areas?",
    answer: "Yes. Elite Fitness Club has a designated Women's Exclusive Training Zone equipped with high-end resistance machines, free weights, and cardio equipment for total privacy and comfort."
  },
  {
    id: "faq-4",
    question: "Is parking free for all members?",
    answer: "Yes. All members receive complimentary free multi-level underground parking access for up to 3 hours per visit. Validation is automatically applied using your digital membership badge."
  },
  {
    id: "faq-5",
    question: "Do beginners receive initial guidance?",
    answer: "Yes! Every single new member receives a complimentary 60-minute full-body structural assessment, dynamic movement screens, and a personalized gym induction with one of our certified trainers."
  },
  {
    id: "faq-6",
    question: "Is the club really open 24/7?",
    answer: "Yes, our main facilities, locker rooms, and cardio zones are open 24 hours a day, 365 days a year. Our recovery facilities (steam, sauna, cold plunge) are available from 5:00 AM to 11:00 PM daily."
  },
  {
    id: "faq-7",
    question: "Are towel service and recovery drinks provided?",
    answer: "Yes, complimentary fresh eucalyptus chilled towels are provided to all members. Premium and VIP members also gain access to our custom high-protein shake and recovery drink bar."
  },
  {
    id: "faq-8",
    question: "Can I try out the gym before joining?",
    answer: "Certainly. You can book a Free Consultation or claim a 1-day Free Trial pass on this website, which gives you complete access to all general strength, cardio, and steam areas."
  }
];

export const nutritionPlans: NutritionPlan[] = [
  {
    id: "nut-1",
    name: "Fat Loss Meal Plan",
    description: "Highly structured, thermogenic-focused diet designed to drop body fat while keeping active muscle integrity intact.",
    calories: "1,600 - 1,800 kcal/day",
    macros: { protein: "40%", carbs: "30%", fats: "30%" },
    sampleMeal: "Grilled chicken breast, baked sweet potato wedges, and seasoned steamed asparagus.",
    benefits: ["Accelerates body fat oxidation", "Preserves lean muscle mass", "Stabilizes blood sugar and hunger cues"]
  },
  {
    id: "nut-2",
    name: "Muscle Gain Plan",
    description: "Lean muscular hypertrophy bulk plan focusing on micronutrient density and precise caloric surplus to drive progressive load.",
    calories: "2,800 - 3,200 kcal/day",
    macros: { protein: "35%", carbs: "45%", fats: "20%" },
    sampleMeal: "Premium lean flank steak, jasmine rice cooked in bone broth, and half an avocado.",
    benefits: ["Optimizes muscle protein synthesis", "Boosts raw intra-workout energy reserves", "Speeds up muscle tissue repair cycles"]
  },
  {
    id: "nut-3",
    name: "High Protein Diet",
    description: "High nitrogen-retention macronutrient diet perfect for body recomposition, active lifters, and fast metabolic repair.",
    calories: "2,000 - 2,400 kcal/day",
    macros: { protein: "45%", carbs: "25%", fats: "30%" },
    sampleMeal: "Seared wild salmon fillet, quinoa grain bowl with baby spinach, and roasted walnuts.",
    benefits: ["Boosts natural thermic effect of food", "Dramatically reduces muscle breakdown", "Suppresses sweet cravings"]
  },
  {
    id: "nut-4",
    name: "Vegan Fitness Diet",
    description: "100% plant-powered performance diet featuring comprehensive, clean amino-acid profiles for active vegan athletes.",
    calories: "1,900 - 2,200 kcal/day",
    macros: { protein: "30%", carbs: "45%", fats: "25%" },
    sampleMeal: "Tofu and tempeh stir-fry, high-protein organic lentil pasta, and broccoli florets.",
    benefits: ["Highly anti-inflammatory nutrient profile", "Reduces delayed onset muscle soreness (DOMS)", "Improves cardiovascular efficiency"]
  }
];

export const whyChooseUsFeatures = [
  { id: "why-1", title: "Certified Personal Trainers", desc: "Trainers certified with internationally recognized elite institutions like NASM, CSCS, and USAW." },
  { id: "why-2", title: "Latest Imported Equipment", desc: "Elite Italian Technogym strength stations and high-tech biometric cardiovascular treadmills." },
  { id: "why-3", title: "Nutrition Coaching", desc: "Tailored metabolic profiles, weekly progress check-ins, and realistic nutrient plans." },
  { id: "why-4", title: "Group Fitness Classes", desc: "Over 45 instructor-led sessions every week, from high-octane HIIT to restorative Yoga." },
  { id: "why-5", title: "Cardio Zone", desc: "Spacious individual training pods equipped with personal visual displays, fans, and Netflix access." },
  { id: "why-6", title: "Strength Training", desc: "Heavy-duty lifting platforms, high-grade bumper plates, and comprehensive safety barbell racks." },
  { id: "why-7", title: "Functional Training", desc: "Kettlebells, battle ropes, sled tracks, plyometric blocks, and multi-functional frame cages." },
  { id: "why-8", title: "Women's Exclusive Area", desc: "Private, beautifully curated lifting and cardio zone strictly dedicated for women's comfort." },
  { id: "why-9", title: "Locker Rooms", desc: "Spacious luxury changing booths, hair stations, premium toiletries, and security keypads." },
  { id: "why-10", title: "Steam & Sauna", desc: "High-temperature Himalayan salt brick dry saunas and humid eucalyptus-infused steam baths." },
  { id: "why-11", title: "Free Parking", desc: "Complimentary underground security-patrolled garage parking for up to 3 hours per visit." },
  { id: "why-12", title: "24/7 Access", desc: "Full round-the-clock secure entry system to support early risers and midnight grinders alike." }
];
