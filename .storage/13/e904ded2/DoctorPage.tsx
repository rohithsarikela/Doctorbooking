import { useParams, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useState } from "react";

const formSchema = z.object({
  patientName: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  patientEmail: z.string().email({
    message: "Please enter a valid email.",
  }),
  date: z.string().min(1, {
    message: "Please select a date.",
  }),
  time: z.string().min(1, {
    message: "Please select a time.",
  }),
});

export default function DoctorPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getDoctor, createAppointment } = useApp();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const doctor = getDoctor(id || "");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      patientName: "",
      patientEmail: "",
      date: "",
      time: "",
    },
  });

  if (!doctor) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold">Doctor not found</h1>
            <p className="text-muted-foreground mt-2">The doctor you are looking for does not exist.</p>
            <Button onClick={() => navigate("/")} className="mt-4">
              Go back to Home
            </Button>
          </div>
        </main>
      </div>
    );
  }

  // Using placeholder SVG if image path is not valid
  const imageSrc = doctor.image.startsWith("/images/doctor-") 
    ? "/images/doctor-placeholder.svg"
    : doctor.image;

  const handleAppointmentSubmit = (values: z.infer<typeof formSchema>) => {
    if (!id) return;

    createAppointment({
      doctorId: id,
      patientName: values.patientName,
      patientEmail: values.patientEmail,
      date: values.date,
      time: values.time,
    });

    setIsSuccess(true);

    // Reset form after submission
    setTimeout(() => {
      form.reset();
      setIsDialogOpen(false);
      setIsSuccess(false);
    }, 3000);
  };

  // Generate available time slots based on doctor's hours
  const generateTimeSlots = () => {
    const startHour = 9; // Assuming 9 AM start
    const endHour = 17; // Assuming 5 PM end
    const slots = [];

    for (let hour = startHour; hour < endHour; hour++) {
      slots.push(`${hour}:00`);
      slots.push(`${hour}:30`);
    }

    return slots;
  };

  const timeSlots = generateTimeSlots();

  // Get today's date for the min attribute of the date input
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <div className="sticky top-24 space-y-4">
                <div className="aspect-square overflow-hidden rounded-lg">
                  <img
                    src={imageSrc}
                    alt={`Dr. ${doctor.name}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <h1 className="text-2xl font-bold">{doctor.name}</h1>
                <Badge className="mb-2">{doctor.specialization}</Badge>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill={i < Math.floor(doctor.rating) ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`h-4 w-4 ${i < Math.floor(doctor.rating) ? "text-yellow-400" : "text-gray-300"}`}
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                  <span className="ml-1 text-sm text-muted-foreground">
                    {doctor.rating} ({doctor.reviews} reviews)
                  </span>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full">Book Appointment</Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Book an Appointment</DialogTitle>
                    </DialogHeader>
                    {isSuccess ? (
                      <div className="flex flex-col items-center justify-center py-4 text-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-16 w-16 text-green-500 mb-4"
                        >
                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                          <polyline points="22 4 12 14.01 9 11.01" />
                        </svg>
                        <h3 className="text-lg font-medium">Appointment Booked!</h3>
                        <p className="text-muted-foreground">
                          Your appointment has been successfully scheduled.
                        </p>
                      </div>
                    ) : (
                      <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleAppointmentSubmit)} className="space-y-4">
                          <FormField
                            control={form.control}
                            name="patientName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Name</FormLabel>
                                <FormControl>
                                  <Input placeholder="Enter your full name" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="patientEmail"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                  <Input placeholder="Enter your email" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="date"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Date</FormLabel>
                                <FormControl>
                                  <Input type="date" min={today} {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="time"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Time</FormLabel>
                                <FormControl>
                                  <select
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    {...field}
                                    defaultValue=""
                                  >
                                    <option value="" disabled>Select a time</option>
                                    {timeSlots.map((time) => (
                                      <option key={time} value={time}>
                                        {time}
                                      </option>
                                    ))}
                                  </select>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <Button type="submit" className="w-full">
                            Confirm Booking
                          </Button>
                        </form>
                      </Form>
                    )}
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            <div className="md:col-span-2">
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold mb-2">About</h2>
                  <p className="text-gray-600">{doctor.bio}</p>
                </div>
                <Separator />
                <div>
                  <h2 className="text-xl font-semibold mb-2">Education</h2>
                  <p className="text-gray-600">{doctor.education}</p>
                </div>
                <Separator />
                <div>
                  <h2 className="text-xl font-semibold mb-2">Experience</h2>
                  <p className="text-gray-600">{doctor.experience} years</p>
                </div>
                <Separator />
                <div>
                  <h2 className="text-xl font-semibold mb-2">Availability</h2>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="font-medium">Days:</span>
                          <span>{doctor.availability.days.join(", ")}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium">Hours:</span>
                          <span>{doctor.availability.hours}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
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