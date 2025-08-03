export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  image: string;
  availability: {
    days: string[];
    hours: string;
  };
  bio: string;
  education: string;
  experience: number;
  rating: number;
  reviews: number;
}

export interface Appointment {
  id: string;
  doctorId: string;
  patientName: string;
  patientEmail: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}