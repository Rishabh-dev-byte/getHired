import React from 'react'
import { getApplications } from '@/api/apiApplications';
import useFetch from '@/hooks/usefetch';
import { Applicationcard } from './applicationcard';
import { useUser } from '@clerk/clerk-react';
import { useEffect } from 'react';
import { BarLoader } from "react-spinners";

const CreatedApplications = () => {
     const { user } = useUser();

  const {
    loading: loadingApplications,
    data: applications,
    fn: fnApplications,
  } = useFetch(getApplications, {
    user_id: user.id,
  });

    useEffect(() => {
    fnApplications();
  }, []);

  if (loadingApplications) {
    return <BarLoader className="mb-4" width="100%" color="#36d7b7" />;
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4 flex flex-col gap-4">
      {applications?.length ? (
        applications.map((application) => (
          <Applicationcard
            key={application.id}
            application={application}
            isCandidate
          />
        ))
      ) : (
        <p className="text-center text-gray-500 py-12">No applications yet.</p>
      )}
    </div>
  );
};


export default CreatedApplications