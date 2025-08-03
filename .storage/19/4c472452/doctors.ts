import { Doctor } from "@/types";

export const doctors: Doctor[] = [
  {
    id: "1",
    name: "Dr. Arjun Sharma",
    specialization: "Cardiologist",
    image: "/images/doctor-placeholder.svg",
    availability: {
      days: ["Monday", "Tuesday", "Thursday"],
      hours: "9:00 AM - 5:00 PM"
    },
    bio: "Dr. Sharma is a board-certified cardiologist with over 10 years of experience in treating heart conditions. He specializes in preventive cardiology and heart failure management.",
    education: "MD, All India Institute of Medical Sciences (AIIMS), Delhi",
    experience: 10,
    rating: 4.8,
    reviews: 124
  },
  {
    id: "2",
    name: "Dr. Priya Patel",
    specialization: "Neurologist",
    image: "/images/doctor-placeholder.svg",
    availability: {
      days: ["Monday", "Wednesday", "Friday"],
      hours: "10:00 AM - 6:00 PM"
    },
    bio: "Dr. Patel is a specialist in neurology with particular expertise in treating headaches, epilepsy, and stroke recovery. She takes a patient-centered approach to care.",
    education: "MD, Christian Medical College (CMC), Vellore",
    experience: 8,
    rating: 4.7,
    reviews: 98
  },
  {
    id: "3",
    name: "Dr. Raj Kumar",
    specialization: "Pediatrician",
    image: "/images/doctor-placeholder.svg",
    availability: {
      days: ["Tuesday", "Thursday", "Saturday"],
      hours: "8:00 AM - 4:00 PM"
    },
    bio: "Dr. Kumar is dedicated to providing comprehensive pediatric care. He has a special interest in childhood development and preventive healthcare.",
    education: "MD, King George's Medical University (KGMU), Lucknow",
    experience: 12,
    rating: 4.9,
    reviews: 156
  },
  {
    id: "4",
    name: "Dr. Ananya Singh",
    specialization: "Orthopedic Surgeon",
    image: "/images/doctor-placeholder.svg",
    availability: {
      days: ["Monday", "Wednesday", "Friday"],
      hours: "9:00 AM - 5:00 PM"
    },
    bio: "Dr. Singh specializes in sports medicine and joint replacement surgery. She has helped many professional athletes recover from injuries.",
    education: "MS, Post Graduate Institute (PGI), Chandigarh",
    experience: 15,
    rating: 4.6,
    reviews: 87
  },
  {
    id: "5",
    name: "Dr. Vikram Reddy",
    specialization: "Dermatologist",
    image: "/images/doctor-placeholder.svg",
    availability: {
      days: ["Monday", "Tuesday", "Thursday", "Friday"],
      hours: "10:00 AM - 6:00 PM"
    },
    bio: "Dr. Reddy is an expert in medical and cosmetic dermatology. He treats a wide range of skin conditions and is known for his attentive care.",
    education: "MD, Kasturba Medical College (KMC), Manipal",
    experience: 7,
    rating: 4.8,
    reviews: 112
  },
  {
    id: "6",
    name: "Dr. Neha Gupta",
    specialization: "Psychiatrist",
    image: "/images/doctor-placeholder.svg",
    availability: {
      days: ["Tuesday", "Wednesday", "Thursday"],
      hours: "11:00 AM - 7:00 PM"
    },
    bio: "Dr. Gupta specializes in treating anxiety, depression, and PTSD. She takes a holistic approach to mental health care.",
    education: "MD, Grant Medical College, Mumbai",
    experience: 9,
    rating: 4.5,
    reviews: 76
  },
  {
    id: "7",
    name: "Dr. Sanjay Mehta",
    specialization: "Endocrinologist",
    image: "/images/doctor-placeholder.svg",
    availability: {
      days: ["Monday", "Wednesday", "Friday"],
      hours: "8:00 AM - 4:00 PM"
    },
    bio: "Dr. Mehta is an endocrinologist who specializes in diabetes management and thyroid disorders. He is committed to helping patients achieve optimal health.",
    education: "DM, Seth GS Medical College, Mumbai",
    experience: 11,
    rating: 4.7,
    reviews: 103
  },
  {
    id: "8",
    name: "Dr. Meera Iyer",
    specialization: "Gastroenterologist",
    image: "/images/doctor-placeholder.svg",
    availability: {
      days: ["Tuesday", "Thursday", "Saturday"],
      hours: "9:00 AM - 5:00 PM"
    },
    bio: "Dr. Iyer is an expert in digestive health and performs a variety of endoscopic procedures. She is known for her thoroughness and clear explanations.",
    education: "DM, Madras Medical College (MMC), Chennai",
    experience: 13,
    rating: 4.8,
    reviews: 91
  }
];