import RecruiterProfileDesktop from "./Desktop/RecruiterProfileDesktop";
import RecruiterProfileMobile from "./Mobile/RecruiterProfileMobile";








export default function RecruiterProfilePage({data}) {


  return (
    <>
    <RecruiterProfileMobile data={data} />
   
       
    </>
  );
}
