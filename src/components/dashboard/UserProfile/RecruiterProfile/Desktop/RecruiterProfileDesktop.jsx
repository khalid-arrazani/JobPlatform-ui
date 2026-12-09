import "./ProfileRecruiter.css";

import Header from "./header.jsx";
import RecruiterStatsCard from "./RecruiterStatsCard.jsx";
import AboutMeCard from "./AboutMeCard.jsx";
import HiringFocusCard from "./HiringFocusCard.jsx";
import QuickStatsCard from "./QuickStatsCard.jsx";
import SocialLinksCard from "./SocialLinksCard.jsx";
import Experience from "./Experience.jsx";
import Education from "./Education.jsx";







export default function RecruiterProfileDesktop({data}) {


  return (
    <>
   
      <div className="par1">
        <div style={{ height: "25vh" }}>
          <Header data={data}  />
        </div>

        <div style={{ height: "maxContent", display: "flex", padding: 20 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "end",
              width: "50%",
            }}
          >
            <AboutMeCard data={data} />


            <RecruiterStatsCard data={data} />

            <Experience state={data}  />


            <SocialLinksCard state={data} />


    
          </div>

          <div
            style={{
              width: "50%",
            }}
          >
     
            
            <HiringFocusCard state={data}  />
            <QuickStatsCard data={data} />
            <Education data={data} />


          </div>
        </div>
      </div>
    </>
  );
}
