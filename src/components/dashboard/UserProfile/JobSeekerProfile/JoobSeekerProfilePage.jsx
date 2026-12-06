import JobSeekerProfileDesktop from "./Desktop/JobSeekerProfileDesktop";
import JobSeekerProfileMobile from "./Mobile/JobSeekerProfileMobile";










export default function JoobSeekerProfilePage({data}) {


  return (
    <>
    
    <JobSeekerProfileMobile  data={data}  />
    </>
  );
}
