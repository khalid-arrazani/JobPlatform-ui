import ApplicationsJsDesktop from "./Desktop/ApplicationsDesktop";
import ApplicationsJsMobile from "./Mobile/ApplicationsMobile";

 import { useMediaQuery } from "@mui/material";
 

 

export default function ApplicationsJsPage() {
 const isMobile = useMediaQuery("(max-width:600px)");
 
  return (
    <>
   
           {isMobile ? <ApplicationsJsMobile/> : <ApplicationsJsDesktop />}
     
    </>
  );
}
