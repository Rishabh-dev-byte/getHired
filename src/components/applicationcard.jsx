import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

import { Boxes, BriefcaseBusiness, Download, School } from "lucide-react";

import { updateApplicationStatus } from "@/api/apiApplications";
import useFetch from "../hooks/usefetch";

export function Applicationcard({ application, isCandidate = false }) {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = application?.resume;
    link.target = "_blank";
    link.click();
  };

  const { fn: fnstatus } = useFetch(updateApplicationStatus, {
    job_id: application?.job_id,
  });

  const handleStatusChange = (status) => {
    fnstatus(status);
  };

 return (
  <Card className="w-full rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
    <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0">
      <CardTitle className="text-lg font-semibold leading-snug">
        {isCandidate
          ? `${application?.job?.title} at ${application?.job?.company?.name}`
          : application?.name}
      </CardTitle>

      <Button
        type="button"
        variant="secondary"
        size="icon"
        className="shrink-0 rounded-full"
        onClick={handleDownload}
        aria-label="Download resume"
      >
        <Download size={18} />
      </Button>
    </CardHeader>

    <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm text-gray-600 dark:text-gray-300">
      <div className="flex items-start gap-2">
        <BriefcaseBusiness size={16} className="mt-0.5 shrink-0" />
        <span>{application?.experience} years experience</span>
      </div>
      <div className="flex items-start gap-2">
        <School size={16} className="mt-0.5 shrink-0" />
        <span>{application?.education}</span>
      </div>
      <div className="flex items-start gap-2">
        <Boxes size={16} className="mt-0.5 shrink-0" />
        <span className="break-words min-w-0">{application?.skills}</span>
      </div>
    </CardContent>

    <CardFooter className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t pt-4">
      <span className="text-xs text-gray-500">
        {new Date(application?.created_at).toLocaleString()}
      </span>

      {isCandidate ? (
        <span className="capitalize font-semibold text-sm">
          Status:{" "}
          <span className="text-blue-500">{application?.status?.toLowerCase()}</span>
        </span>
      ) : (
        <Select onValueChange={handleStatusChange} defaultValue={application?.status}>
          <SelectTrigger className="w-full sm:w-52">
            <SelectValue placeholder="Application Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="APPLIED">Applied</SelectItem>
            <SelectItem value="INTERVIEWING">Interviewing</SelectItem>
            <SelectItem value="HIRED">Hired</SelectItem>
            <SelectItem value="REJECTED">Rejected</SelectItem>
          </SelectContent>
        </Select>
      )}
    </CardFooter>
  </Card>
);
}
