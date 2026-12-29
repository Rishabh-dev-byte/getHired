import { useEffect, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { State } from "country-state-city";
import { BarLoader } from "react-spinners";
import useFetch from "@/hooks/usefetch";

import JobCard from "@/components/job-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { getCompanies } from "@/api/apiCompanies";
import { getJobs } from "@/api/apiJobs";

const JobListing = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  const [company_id, setCompany_id] = useState("");

  const { isLoaded } = useUser();

  const { data: companies, fn: fnCompanies } = useFetch(getCompanies);

  const {
    loading: loadingJobs,
    data: jobs,
    fn: fnJobs,
  } = useFetch(getJobs, {
    location,
    company_id,
    searchQuery,
  });

  useEffect(() => {
    if (isLoaded) {
      fnCompanies();
    }
  }, [isLoaded]);

  useEffect(() => {
    if (isLoaded) fnJobs();
  }, [isLoaded, location, company_id, searchQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    let formData = new FormData(e.target);

    const query = formData.get("search-query");
    if (query) setSearchQuery(query);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setCompany_id("");
    setLocation("");
  };

  if (!isLoaded) {
    return <BarLoader className="mb-4" width={"100%"} color="#36d7b7" />;
  }

 return (
  <div className="w-full max-w-6xl mx-auto px-4 py-8">
    <h1 className="gradient-title font-extrabold text-5xl sm:text-7xl text-center pb-8">
      Latest Jobs
    </h1>

    <form onSubmit={handleSearch} className="flex gap-2 mb-2">
      <Input
        type="text"
        placeholder="Search Jobs by Title.."
        name="search-query"
        className="h-11 flex-1 px-4"
      />
      <Button type="submit" variant="blue" className="h-11 w-28">
        Search
      </Button>
    </form>

    <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_7rem] gap-2">
      <Select value={location} onValueChange={setLocation}>
        <SelectTrigger className="w-full !h-11">
          <SelectValue placeholder="Filter by Location" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {State.getStatesOfCountry("IN").map(({ name }) => (
              <SelectItem key={name} value={name}>{name}</SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>

      <Select value={company_id} onValueChange={setCompany_id}>
        <SelectTrigger className="w-full !h-11">
          <SelectValue placeholder="Filter by Company" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {companies?.map(({ name, id }) => (
              <SelectItem key={id} value={id}>{name}</SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>

      <Button variant="destructive" className="h-11 w-full" onClick={clearFilters}>
        Clear Filters
      </Button>
    </div>

    {loadingJobs && (
      <BarLoader className="mt-4" width={"100%"} color="#36d7b7" />
    )}

    {loadingJobs === false && (
      <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {jobs?.length ? (
          jobs.map((job) => (
            <JobCard key={job.id} job={job} savedInit={job?.saved?.length > 0} />
          ))
        ) : (
          <p className="col-span-full text-center py-12">No Jobs Found 😢</p>
        )}
      </div>
    )}
  </div>
);
};

export default JobListing;
