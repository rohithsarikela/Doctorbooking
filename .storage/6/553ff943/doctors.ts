import { Doctor } from "@/types";

export const doctors: Doctor[] = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    specialization: "Cardiologist",
    image: "/images/doctor-1.jpg",
    availability: {
      days: ["Monday", "Tuesday", "Thursday"],
      hours: "9:00 AM - 5:00 PM"
    },
    bio: "Dr. Johnson is a board-certified cardiologist with over 10 years of experience in treating heart conditions. She specializes in preventive cardiology and heart failure management.",
    education: "MD, Harvard Medical School",
    experience: 10,
    rating: 4.8,
    reviews: 124
  },
  {
    id: "2",
    name: "Dr. Michael Chen",
    specialization: "Neurologist",
    image: "/images/doctor-2.jpg",
    availability: {
      days: ["Monday", "Wednesday", "Friday"],
      hours: "10:00 AM - 6:00 PM"
    },
    bio: "Dr. Chen is a specialist in neurology with particular expertise in treating headaches, epilepsy, and stroke recovery. He takes a patient-centered approach to care.",
    education: "MD, Johns Hopkins University",
    experience: 8,
    rating: 4.7,
    reviews: 98
  },
  {
    id: "3",
    name: "Dr. Emily Rodriguez",
    specialization: "Pediatrician",
    image: "/images/doctor-3.jpg",
    availability: {
      days: ["Tuesday", "Thursday", "Saturday"],
      hours: "8:00 AM - 4:00 PM"
    },
    bio: "Dr. Rodriguez is dedicated to providing comprehensive pediatric care. She has a special interest in childhood development and preventive healthcare.",
    education: "MD, Stanford University",
    experience: 12,
    rating: 4.9,
    reviews: 156
  },
  {
    id: "4",
    name: "Dr. James Wilson",
    specialization: "Orthopedic Surgeon",
    image: "/images/doctor-4.jpg",
    availability: {
      days: ["Monday", "Wednesday", "Friday"],
      hours: "9:00 AM - 5:00 PM"
    },
    bio: "Dr. Wilson specializes in sports medicine and joint replacement surgery. He has helped many professional athletes recover from injuries.",
    education: "MD, University of Pennsylvania",
    experience: 15,
    rating: 4.6,
    reviews: 87
  },
  {
    id: "5",
    name: "Dr. Priya Patel",
    specialization: "Dermatologist",
    image: "/images/doctor-5.jpg",
    availability: {
      days: ["Monday", "Tuesday", "Thursday", "Friday"],
      hours: "10:00 AM - 6:00 PM"
    },
    bio: "Dr. Patel is an expert in medical and cosmetic dermatology. She treats a wide range of skin conditions and is known for her attentive care.",
    education: "MD, Yale University",
    experience: 7,
    rating: 4.8,
    reviews: 112
  },
  {
    id: "6",
    name: "Dr. Robert Thompson",
    specialization: "Psychiatrist",
    image: "/images/doctor-6.jpg",
    availability: {
      days: ["Tuesday", "Wednesday", "Thursday"],
      hours: "11:00 AM - 7:00 PM"
    },
    bio: "Dr. Thompson specializes in treating anxiety, depression, and PTSD. He takes a holistic approach to mental health care.",
    education: "MD, Columbia University",
    experience: 9,
    rating: 4.5,
    reviews: 76
  },
  {
    id: "7",
    name: "Dr. Lisa Garcia",
    specialization: "Endocrinologist",
    image: "/images/doctor-7.jpg",
    availability: {
      days: ["Monday", "Wednesday", "Friday"],
      hours: "8:00 AM - 4:00 PM"
    },
    bio: "Dr. Garcia is an endocrinologist who specializes in diabetes management and thyroid disorders. She is committed to helping patients achieve optimal health.",
    education: "MD, UCLA",
    experience: 11,
    rating: 4.7,
    reviews: 103
  },
  {
    id: "8",
    name: "Dr. David Kim",
    specialization: "Gastroenterologist",
    image: "/images/doctor-8.jpg",
    availability: {
      days: ["Tuesday", "Thursday", "Saturday"],
      hours: "9:00 AM - 5:00 PM"
    },
    bio: "Dr. Kim is an expert in digestive health and performs a variety of endoscopic procedures. He is known for his thoroughness and clear explanations.",
    education: "MD, Duke University",
    experience: 13,
    rating: 4.8,
    reviews: 91
  }
];