import "./ProfileRecruiter.css";

import { Box, Typography, Paper, Divider } from "@mui/material";

import Header from "./header.jsx";
import AboutMeCard from "./AboutMeCard.jsx";
import HiringFocusCard from "./HiringFocusCard.jsx";

import SocialLinksCard from "./SocialLinksCard.jsx";
import Experience from "./Experience.jsx";
import Education from "./Education.jsx";
import Skills from "./Skills.jsx";

export default function RecruiterProfileDesktop({ data }) {
  return (
    <>
      <Box sx={{ height: "auto", overflow: "auto", boxSizing: "border-box" }}>
        <div style={{ height: "fit-content" }}>
          <Header data={data} />
        </div>

        <Box
          sx={{
            display: "flex",
            width: "100%",
            boxSizing: "border-box",
            mt: 2,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "end",
              width: "50%",
            }}
          >
            <AboutMeCard state={data} />
            <Experience state={data} />

            <Skills state={data} />
          </div>

          <div
            style={{
              width: "50%",
            }}
          >
            <HiringFocusCard state={data} />

            <Education data={data} />
            <SocialLinksCard state={data} />
          </div>
        </Box>
      </Box>
    </>
  );
}
