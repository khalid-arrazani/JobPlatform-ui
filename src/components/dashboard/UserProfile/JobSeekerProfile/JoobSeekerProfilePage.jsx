import JobSeekerProfileDesktop from "./Desktop/JobSeekerProfileDesktop";
import JobSeekerProfileMobile from "./Mobile/JobSeekerProfileMobile";
import { useMediaQuery } from "@mui/material";










export default function JoobSeekerProfilePage({data}) {
const isMobile = useMediaQuery("(max-width:600px)");

  return (
    <>
    {isMobile ?<JobSeekerProfileMobile  data={data}  /> : <JobSeekerProfileDesktop  data={data}  />}
     
    </>
  );
}
