import { Box,Button } from "@mui/material";

import spinner from "../../../../assets/spinner.json";
import { Player } from "@lottiefiles/react-lottie-player";

import { useCompany } from "../../../../logic/context/CompanyContext";
import CompanyHeader from "./CompanyHeader";
import AboutCompany from "./AboutCompany";
import CompanyInfo from "./CompanyInfo";
import SocialContact from "./SocialContact";
import CompanyBenefits from "./CompanyBenefits ";
import CompanyStatistics from "./CompanyStatistics";
import OpenPositionsCard from "./OpenPositionsCard ";
import Owner from "./Owner";

import { useNavigate  } from "react-router-dom";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";

export default function CompanyDetailsMobile() {
  const { ...state } = useCompany();
    const navigate = useNavigate();

  return (
    <>
      {state.isLoading ? (
        <Box
          sx={{
            height: "93%",
            width: "100vw",
            bgcolor: "#f2f2f5",
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Player
            autoplay
            loop
            src={spinner}
            style={{
              width: "140px",
              height: "140px",
            }}
          />
        </Box>
      ) : (
        <Box
          sx={{
            height: "auto",
            width: "100vw",
            bgcolor: "#dfd0e296",
            boxSizing: "border-box",
            overflow: "auto",
            minHeight: "100dvh",
            px: "6px",
          }}
        >
           <Box
              sx={{

                width: "100%",
                 
                display:"flex",
                height:"fit-content",boxSizing:"border-box"
               
              }}
            >
              <Button
                startIcon={<KeyboardBackspaceIcon sx={{width:"0.8rem"}} />}
                onClick={() => navigate(-1)}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  color: "#ae2eb0ec",
                  borderRadius: "5px",
                 
                  ml: 1.5,
                  transition: "all 0.2s ease",

                  "&:hover": {
                    backgroundColor: "rgba(139, 92, 246, 0.08)",
                    color: "#f02bf3dc",
                    transform: "translateX(-3px)",
                  },
                  display: "flex",
                  alignContent: "center",
                  fontSize:"0.98rem",my:0.8,bgcolor:"#ffffffad",fontFamily:"monospace",
                  px:2
                }}
              >
                Go Back
              </Button>

            </Box>


          {/* top side or Company Card or  Header   */}
          <CompanyHeader CompanyInfo={state.CompanyDetails?.company} />

          {/* Content about Company or bottom side  */}
          <Box
            sx={{
              width: "100%",
              height: "fit-Content",
              my: 1,
              borderRadius: "15px",
              display: "flex",
              boxSizing: "border-box",
              pb: "10rem",
              flexDirection: "column",
              gap: 1,
            }}
          >
            {/* About Company Card  */}
            <AboutCompany CompanyInfo={state.CompanyDetails?.company} />

            {/* Company SocialContact Card  */}
            <SocialContact CompanyInfo={state.CompanyDetails?.company} />

            {/* Company Benefits Card  */}
            <CompanyBenefits CompanyInfo={state.CompanyDetails?.company} />

            {/* Company Statistics  */}
            <CompanyStatistics CompanyInfo={state?.CompanyDetails} />

            {/* Company Info Card  */}
            <CompanyInfo CompanyInfo={state.CompanyDetails?.company} />

            {/* Open Positions Card  */}
            <OpenPositionsCard
              CompanyInfo={state?.CompanyDetails}
              CompanyactiveJobs={state?.CompanyDetails?.activeJobs}
            />
            {/* company owner */}
            <Owner CompanyInfo={state.CompanyDetails?.company} />
          </Box>
        </Box>
      )}
    </>
  );
}
