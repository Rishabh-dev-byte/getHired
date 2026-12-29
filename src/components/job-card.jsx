import { Heart, MapPinIcon, Trash2Icon } from "lucide-react";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Link } from "react-router-dom";
import { deleteJob, saveJobs } from "../api/apiJobs";
import useFetch from "../hooks/usefetch";
import { useUser } from "@clerk/clerk-react";
import { useState } from "react";

const JobCard = ({
  job,
  savedInit = false,
  onJobAction = () => {},
  isMyJob = false,
}) => {
  const [saved, setSaved] = useState(savedInit);
  const { user } = useUser();

  const { fn: fnSavedJobs } = useFetch(saveJobs, {
    alreadySaved: saved,
  });

  const handleSaveJob = async () => {
    await fnSavedJobs({
      user_id: user.id,
      job_id: job.id,
    });
    setSaved((prev) => !prev);
    onJobAction();
  };

  const { fn: fnDeleteJob } = useFetch(deleteJob, {
    job_id: job.id,
  });

  const handleDeleteJob = async () => {
    await fnDeleteJob();
    onJobAction();
  };

 return (
  <Card className="w-full h-full flex flex-col rounded-xl shadow-sm hover:shadow-md transition">
    <CardHeader className="flex flex-row justify-between items-start gap-3">
      <CardTitle className="text-lg font-semibold leading-snug line-clamp-2 min-h-[3.1rem]">
        {job?.title || "No title"}
      </CardTitle>

      {isMyJob && (
        <button
          type="button"
          onClick={handleDeleteJob}
          aria-label="Delete job"
          className="shrink-0 mt-1 text-red-400 hover:scale-110 transition"
        >
          <Trash2Icon size={18} />
        </button>
      )}
    </CardHeader>

    <CardContent className="flex-1 flex flex-col gap-3 text-sm">
      <div className="flex items-center justify-between gap-3 h-8">
        {job?.company?.logo_url ? (
          <img
            src={job.company.logo_url}
            className="h-6 max-w-[45%] object-contain object-left"
            alt={job.company.name || "Company logo"}
          />
        ) : (
          <span />
        )}

        <div className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
          <MapPinIcon size={16} className="shrink-0" />
          <span className="truncate">{job.location}</span>
        </div>
      </div>

      <hr />

      <p className="text-gray-700 dark:text-gray-300 line-clamp-3">
        {job.description}
      </p>
    </CardContent>

    <CardFooter className="flex gap-2">
      <Button asChild variant="secondary" className="flex-1">
        <Link to={`/job/${job.id}`}>More Details</Link>
      </Button>

      {!isMyJob && (
        <Button
          variant="outline"
          className="w-11 shrink-0"
          onClick={handleSaveJob}
          aria-label={saved ? "Unsave job" : "Save job"}
        >
          <Heart size={18} className={saved ? "fill-red-500 stroke-red-500" : ""} />
        </Button>
      )}
    </CardFooter>
  </Card>
);
};

export default JobCard;