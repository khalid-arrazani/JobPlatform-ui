import { Box } from "@mui/material";

import { Pagination } from "@mui/material";

import Header from "./header";
import { useEffect  } from "react";

import ListApply from "./ListApply";

import LoadingList from "./LoadingList";
import ProfileCard from "./ProfileCard";
import { useApply } from "../../../../../logic/context/ApplyContext";


export default function ApplicationsJsMobile() {
 
 

  const {ApplyJobs,isLoading,felterData,setFelterData,...state} = useApply()

  const handleChange = (event, value) => {
    setFelterData((prev) => ({ ...prev, page: value }));
  };

  
  useEffect(() => {
    ApplyJobs();
  }, []);



  return (
    <>
     
     
        <Box
          sx={{
            width: "100%",
            height: "92.4vh",
            bgcolor: "#ffffff",
            display: "flex",
            flexDirection: "column",
            borderRight: "solid 0.5px #6160601c",
            boxSizing: "border-box",
            px: 1,
            pb: "5rem",
          }}
        >
          <Header  />

          <Box
             sx={{
              width: "100%",
              flex: 1,
              boxSizing: "border-box",
              placeItems: "center",
              overflow: "auto",
              borderTop: "solid 0.1px #8d8d8d3a",
            
              display: "flex",
              flexDirection: "column",
              pb:1,gap:2
            }}
          >
            {isLoading ? <LoadingList/>:<ListApply/>}
           
         

          <Pagination
            onChange={handleChange}
            page={felterData.page}
            count={state?.ListApply?.totalPages}
            sx={{
              mt: "auto",
              alignSelf: "center",
              mb: 2,
            }}
          />
        </Box>

        
      </Box>
    </>
  );
}
