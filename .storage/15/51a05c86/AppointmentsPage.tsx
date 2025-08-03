import { Navbar } from "@/components/layout/Navbar";
import { useApp } from "@/context/AppContext";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function AppointmentsPage() {
  const { appointments, doctors } = useApp();
  const [filter, setFilter] = useState<'all' | 'confirmed' | 'pending' | 'cancelled'>('all');

  const filteredAppointments = appointments.filter(appointment => {
    if (filter === 'all') return true;
    return appointment.status === filter;
  });

  const getDoctorName = (doctorId: string) => {
    const doctor = doctors.find(d => d.id === doctorId);
    return doctor ? doctor.name : "Unknown Doctor";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container py-10">
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">My Appointments</h1>
              <p className="text-muted-foreground mt-2">
                Manage all your scheduled appointments
              </p>
            </div>

            <div className="flex gap-2">
              <Button 
                variant={filter === 'all' ? "default" : "outline"} 
                onClick={() => setFilter('all')}
              >
                All
              </Button>
              <Button 
                variant={filter === 'confirmed' ? "default" : "outline"} 
                onClick={() => setFilter('confirmed')}
              >
                Confirmed
              </Button>
              <Button 
                variant={filter === 'pending' ? "default" : "outline"} 
                onClick={() => setFilter('pending')}
              >
                Pending
              </Button>
              <Button 
                variant={filter === 'cancelled' ? "default" : "outline"} 
                onClick={() => setFilter('cancelled')}
              >
                Cancelled
              </Button>
            </div>

            {filteredAppointments.length === 0 ? (
              <div className="text-center py-12 border rounded-lg">
                <h2 className="text-xl font-semibold">No appointments found</h2>
                <p className="text-muted-foreground mt-2">
                  You don't have any {filter !== 'all' ? filter : ''} appointments yet
                </p>
                <Link to="/">
                  <Button className="mt-4">Find a Doctor</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredAppointments.map((appointment) => (
                  <Card key={appointment.id} className="overflow-hidden">
                    <CardContent className="p-6">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                        <div>
                          <h3 className="font-semibold">
                            {getDoctorName(appointment.doctorId)}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            Doctor ID: {appointment.doctorId}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Appointment Date:</p>
                          <p className="text-sm">{appointment.date}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Appointment Time:</p>
                          <p className="text-sm">{appointment.time}</p>
                        </div>
                        <div className="flex justify-end">
                          <Badge className={getStatusColor(appointment.status)}>
                            {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <footer className="border-t py-6">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-12 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © 2025 HealthBooker. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}