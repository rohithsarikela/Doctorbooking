import { Doctor } from "@/types";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface DoctorCardProps {
  doctor: Doctor;
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  // Using placeholder SVG if image path is not valid
  const imageSrc = doctor.image.startsWith("/images/doctor-") 
    ? "/images/doctor-placeholder.svg"
    : doctor.image;

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <div className="aspect-square w-full overflow-hidden">
        <img
          src={imageSrc}
          alt={`Dr. ${doctor.name}`}
          className="h-full w-full object-cover transition-all hover:scale-105"
        />
      </div>
      <CardContent className="p-4">
        <div className="space-y-2">
          <h3 className="font-semibold text-lg">{doctor.name}</h3>
          <Badge variant="secondary">{doctor.specialization}</Badge>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M12 17v.5" />
              <path d="M12 6.5V7" />
              <path d="M15 12h.5" />
              <path d="M8.5 12H9" />
              <path d="m16 16-.35-.35" />
              <path d="M8.35 8.35 8 8" />
              <path d="m16 8-.35.35" />
              <path d="M8.35 15.65 8 16" />
              <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z" />
            </svg>
            <span>Available {doctor.availability.days.join(", ")}</span>
          </div>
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
              ({doctor.reviews})
            </span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Link to={`/doctor/${doctor.id}`} className="w-full">
          <Button className="w-full">View Profile</Button>
        </Link>
      </CardFooter>
    </Card>
  );
}