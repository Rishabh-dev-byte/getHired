import { getMyJobs } from "@/api/apiJobs";
import useFetch from "@/hooks/usefetch";
import { useUser } from "@clerk/clerk-react";
import { BarLoader } from "react-spinners";
import JobCard from "./job-card";
import { useEffect } from "react";

const CreatedJobs = () => {
  const { user, isLoaded } = useUser(); // track loading state

  const {
    loading: loadingCreatedJobs,
    data: createdJobs,
    fn: fnCreatedJobs,
  } = useFetch(getMyJobs);

  useEffect(() => {
    if (isLoaded && user) {
      fnCreatedJobs({ recruiter_id: user.id });
    }
  }, [isLoaded, user]);

   if (!isLoaded || (loadingCreatedJobs && !createdJobs)) {
    return <BarLoader className="mt-4" width="100%" color="#36d7b7" />;
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-6">
      {createdJobs?.length ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {createdJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onJobAction={() => fnCreatedJobs({ recruiter_id: user.id })}
              isMyJob
            />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 py-12">No Jobs Found 😢</p>
      )}
    </div>
  );
};

export default CreatedJobs;

