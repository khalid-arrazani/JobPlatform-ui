import RecruiterProfileDesktop from "./Desktop/RecruiterProfileDesktop";
import RecruiterProfileMobile from "./Mobile/RecruiterProfileMobile";

import { useMediaQuery } from "@mui/material";






export default function RecruiterProfilePage({data}) {
const isMobile = useMediaQuery("(max-width:600px)");


  return (
    <>
    {isMobile ?<RecruiterProfileMobile  data={data}  /> : <RecruiterProfileDesktop  data={data}  />}
 
    </>
  );
}
