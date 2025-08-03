import { DoctorCard } from "./DoctorCard";
import { useApp } from "@/context/AppContext";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export function DoctorList() {
  const { doctors, searchDoctors } = useApp();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    searchDoctors(query);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold tracking-tight">Find a Doctor</h2>
        <p className="text-muted-foreground">
          Browse our network of experienced healthcare professionals
        </p>
      </div>
      
      <div className="max-w-md">
        <Input
          placeholder="Search by name or specialization..."
          value={searchQuery}
          onChange={handleSearch}
          className="w-full"
        />
      </div>
      
      {doctors.length === 0 ? (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium">No doctors found</h3>
          <p className="text-muted-foreground">Try a different search term</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      )}
    </div>
  );
}