import { Box } from "@mui/material";


import { Button } from "@mui/material";

import { useContext, useState } from "react";

import EditInfoModal from "./Edit Profile Info/EditInfoModal";
import UploadProfilePhoto from "./UploadProfilePhoto";
import { ProfileContext } from "../../../../logic/context/profileContext";
import Info from "./InfoProfile/Info";
import More_Info from "./InfoProfile/More Info";

import About_Me from "./InfoProfile/About Me";
import Experience from "./InfoProfile/Experience";
import Education from "./InfoProfile/Education";
import Social_Links from "./InfoProfile/Social Links";
import Skills from "./InfoProfile/Skills";


export default function JobSeekerProfileMobile({data}) {
  
  return (
    <>
      <Box
        sx={{
          height: "100vh",
          width: "100%",
          bgcolor: "#ffffff",
          display: "flex",
          flexDirection: "column",
        }}
      >
       

        {/* Content */}
        <Box
          sx={{
            flex: 1,
            width: "100%",
            overflow: "auto",
          }}
        >
          {/* header */}
          <Box
            sx={{
              width: "100%",
              height: "10rem",
              boxSizing: "border-box",
              mb: 2,
            }}
          >
            <Box
              sx={{
                bgcolor: "#9f55f3",
                width: "100%",
                height: "60%",
                backgroundImage:
                  "url(https://res.cloudinary.com/dzppmepd9/image/upload/v1782590346/AAYABATzAAgAAQAAAAAAAMRw-ZRQGUcDTI2otj46zINFIw_ajmzct.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            ></Box>
            <Box
              sx={{
                bgcolor: "#fff",
                width: "100%",
                height: "40%",
                position: "relative",
                display: "flex",
                alignItems: "center",
              }}
            >
             

              

             
            </Box>
          </Box>

          {/* lower */}
          <Box sx={{ width: "100%", boxSizing: "border-box", px: 2 }}>
            
            {/* Info */}
            <Info state={data} />

            {/* more info */}
            <More_Info
              state={data}
           
            />

            {/* About me */}
            <About_Me
              state={data}
             
            />

            {/* Experience */}
            <Experience
              state={data}
           
            />

            {/* Education */}
            <Education
              state={data}
              
            />

            {/* Social Links */}
            <Social_Links
              state={data}
          
            />

            {/* Skills */}
            <Skills
              state={data}
              
            />
          </Box>
        </Box>
      </Box>
    </>
  );
}
