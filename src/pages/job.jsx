import React from "react";
import { useParams } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import MDEditor from "@uiw/react-md-editor";
import useFetch from "../hooks/usefetch.js";
import { getSinglejobs } from "@/api/apiJobs";
import { useEffect } from "react";
import { Briefcase, DoorClosed, DoorOpen, MapPinIcon } from "lucide-react";
import { updateHiringStatus } from "@/api/apiJobs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ApplyJobDrawer } from "@/components/apply-jobs.jsx";
import { Applicationcard } from "@/components/applicationcard.jsx";

const JobPage = () => {
  const { id } = useParams();
  const { user, isLoaded } = useUser();

  const { data: job, fn: fnJobs } = useFetch(getSinglejobs, {
    job_id: id,
  });
  useEffect(() => {
    fnJobs();
  }, [isLoaded]);

  const { data: hiring, fn: fnstatus } = useFetch(updateHiringStatus, {
    job_id: id,
  });

  const handleStatusChange = (value) => {
    const isOpen = value === "open";
    fnstatus(isOpen).then(() => {
      fnJobs();
    });
  };

  return (
  <div className="w-full max-w-4xl mx-auto px-4 py-6 flex flex-col gap-6">
    {/* Title + logo */}
    <div className="flex flex-col-reverse sm:flex-row items-start sm:items-center justify-between gap-4">
      <h1 className="gradient-title text-3xl sm:text-5xl font-extrabold leading-tight">
        {job?.title}
      </h1>
      {job?.company?.logo_url && (
        <img
          src={job.company.logo_url}
          className="h-10 sm:h-12 shrink-0 object-contain"
          alt={job.company.name || "Company logo"}
        />
      )}
    </div>

    {/* Meta row */}
    <div className="flex flex-wrap items-center justify-between gap-3 border-y py-3 text-sm sm:text-base">
      <div className="flex items-center gap-2">
        <MapPinIcon size={18} /> {job?.location}
      </div>
      <div className="flex items-center gap-2">
        <Briefcase size={18} /> {job?.applications?.length ?? 0} Applicants
      </div>
      <div className="flex items-center gap-2">
        {job?.isOpen ? <DoorOpen size={18} /> : <DoorClosed size={18} />}
        {job?.isOpen ? "Open" : "Closed"}
      </div>
    </div>

    {job?.recruiter_id === user?.id && (
      <Select onValueChange={handleStatusChange}>
        <SelectTrigger
          className={`w-full ${job?.isOpen ? "bg-green-950" : "bg-red-950"} text-white`}
        >
          <SelectValue
            placeholder={`Hiring Status (${job?.isOpen ? "Open" : "Closed"})`}
          />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="open">Open</SelectItem>
          <SelectItem value="closed">Closed</SelectItem>
        </SelectContent>
      </Select>
    )}

    <section className="space-y-2">
      <h2 className="text-2xl font-bold">About the job</h2>
      <p className="sm:text-lg whitespace-pre-line">{job?.description}</p>
    </section>

    <section className="space-y-2">
      <h2 className="text-2xl font-bold">What we are looking for</h2>
      <MDEditor.Markdown
        source={job?.requirements}
        style={{ backgroundColor: "transparent" }}
        className="sm:text-lg"
      />
    </section>

    {job && user && job.recruiter_id !== user.id && (
      <ApplyJobDrawer
        job={job}
        user={user}
        fetchJob={fnJobs}
        applied={job.applications?.find((ap) => ap.candidate_id === user.id)}
      />
    )}

    {job?.applications?.length > 0 && job.recruiter_id === user?.id && (
      <section className="flex flex-col gap-3">
        <h2 className="text-2xl font-bold">Applications</h2>
        {job.applications.map((application) => (
          <Applicationcard key={application.id} application={application} />
        ))}
      </section>
    )}
  </div>
);
};

export default JobPage;
