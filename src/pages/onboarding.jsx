
import { useUser } from "@clerk/clerk-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { BarLoader } from "react-spinners";


const Onboarding = () => {
  const { user, isLoaded } = useUser();
  const navigate = useNavigate();

  const navigateUser = (currRole) => {
    navigate(currRole === "recruiter" ? "/post-job" : "/jobs");
  };

  const handleRoleSelection = async (role) => {
    await user
      .update({ unsafeMetadata: { role } })
      .then(() => {
        console.log(`Role updated to: ${role}`);
        navigateUser(role);
      })
      .catch((err) => {
        console.error("Error updating role:", err);
      });
  };

  useEffect(() => {
    if (user?.unsafeMetadata?.role) {
      navigateUser(user.unsafeMetadata.role);
    }
  }, [user]);

  if (!isLoaded) {
    return <BarLoader className="mb-4" width={"100%"} color="#36d7b7" />;
  }

 return (
  <main className="min-h-[70vh] flex items-center justify-center px-4">
    <div className="w-full max-w-3xl flex flex-col items-center gap-10 sm:gap-14">
      <h2 className="gradient-title font-extrabold text-6xl sm:text-8xl tracking-tighter leading-tight text-center px-2">
        I am a...
      </h2>

      <div className="grid w-full grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <Button
          variant="blue"
          className="w-full h-28 sm:h-36 text-2xl rounded-xl"
          onClick={() => handleRoleSelection("candidate")}
        >
          Candidate
        </Button>
        <Button
          variant="destructive"
          className="w-full h-28 sm:h-36 text-2xl rounded-xl"
          onClick={() => handleRoleSelection("recruiter")}
        >
          Recruiter
        </Button>
      </div>
    </div>
  </main>
);
};

export default Onboarding;
