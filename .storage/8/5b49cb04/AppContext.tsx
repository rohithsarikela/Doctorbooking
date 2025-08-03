import { createContext, useContext, useState, ReactNode } from 'react';
import { Doctor, Appointment } from '@/types';
import { doctors as initialDoctors } from '@/data/doctors';

interface AppContextType {
  doctors: Doctor[];
  searchDoctors: (query: string) => void;
  getDoctor: (id: string) => Doctor | undefined;
  appointments: Appointment[];
  createAppointment: (appointment: Omit<Appointment, 'id' | 'status'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [doctors, setDoctors] = useState<Doctor[]>(initialDoctors);
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>(initialDoctors);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  const searchDoctors = (query: string) => {
    if (!query.trim()) {
      setFilteredDoctors(initialDoctors);
      return;
    }

    const lowercaseQuery = query.toLowerCase();
    const filtered = initialDoctors.filter(
      doctor => 
        doctor.name.toLowerCase().includes(lowercaseQuery) ||
        doctor.specialization.toLowerCase().includes(lowercaseQuery)
    );

    setFilteredDoctors(filtered);
  };

  const getDoctor = (id: string) => {
    return doctors.find(doctor => doctor.id === id);
  };

  const createAppointment = (appointmentData: Omit<Appointment, 'id' | 'status'>) => {
    const newAppointment: Appointment = {
      ...appointmentData,
      id: Date.now().toString(),
      status: 'confirmed'
    };

    setAppointments(prev => [...prev, newAppointment]);
  };

  return (
    <AppContext.Provider value={{ 
      doctors: filteredDoctors, 
      searchDoctors, 
      getDoctor,
      appointments,
      createAppointment
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};