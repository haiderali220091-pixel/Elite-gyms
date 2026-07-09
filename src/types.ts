export interface Trainer {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  bio: string;
  certifications: string[];
  imageUrl: string;
}

export interface FitnessClass {
  id: string;
  name: string;
  duration: string;
  trainer: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  schedule: string;
  description: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  imageUrl: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Booking {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  age: number;
  gender: string;
  fitnessGoal: string;
  preferredTrainer: string;
  membershipPlan: string;
  preferredDate: string;
  preferredTime: string;
  additionalNotes: string;
  status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
  createdAt: string;
}

export interface NutritionPlan {
  id: string;
  name: string;
  description: string;
  calories: string;
  macros: {
    protein: string;
    carbs: string;
    fats: string;
  };
  sampleMeal: string;
  benefits: string[];
}
