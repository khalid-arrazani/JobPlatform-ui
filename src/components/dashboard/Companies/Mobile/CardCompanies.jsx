import { Box , Avatar, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";


export default function CardCompanies({ companies }) {


const navigate = useNavigate();

  const openCompany = async (e) => {
    const companyId = e.currentTarget.dataset.id;
    navigate(`/Dashboard/Company/${companyId}`);
  };

  return (
    <>
      {companies?.JobsWithApply?.map((company) => (
        <Box
          key={company.name}
          sx={{
            borderRadius: "1rem",
            p: 1,
            height: "fit-content",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transition: "0.3s",
            cursor: "pointer",

            "&:hover": {
              transform: "translateY(-0.2rem)",
              boxShadow: "0 0.4rem 1rem rgba(0,0,0,0.10)",
            },
            width: "90%",
            border:"solid 1px #9e9e9e3d",mt:1,bgcolor:"#fff"
          }}
          
        >
          {/* TOP */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Avatar
              src={company.companyLogo.url}
              sx={{
                width: "3.9rem",
                height: "3.9rem",
              }}
            />

            <Box>
              <Typography fontWeight="bold" sx={{ fontSize: "1.2rem",fontFamily:"monospace",fontWeight:600,color:"#0c0213c7" }}>
                {company.name}
              </Typography>

              <Typography
                sx={{
                 
                  fontSize: ".9rem",fontFamily:"monospace",color:"#0a010194",fontWeight:600
                }}
              >
                {company.headquarters}
              </Typography>
            </Box>
          </Box>

          {/* DESCRIPTION */}
          <Typography
            sx={{
              ml: 0.6,
              
              fontSize: "0.9rem",
               fontFamily:"monospace",color:"#0a0101ad",fontWeight:600
            }}
          >
            {company.industry.slice(0,60)}
            
          </Typography>

          {/* STATS */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mt: 1,
            }}
          >
            <Typography   sx={{fontFamily:"monospace",fontWeight:600,color:"#0c0707ce"}} >
              {company.jobsCount} Jobs
            </Typography>

            <Typography   sx={{fontFamily:"monospace",fontWeight:600,color:"#0c0707ce"}}>
              {company.applicationsCount} Employees
            </Typography>
          </Box>

          {/* BUTTON */}
          <Button
            fullWidth
            variant="contained"
            data-id={company._id}
            onClick={openCompany} 
            sx={{
              mt: 1,
              borderRadius: "5px",
              textTransform: "none",
              fontSize: "1rem",
              py: 0.3,
              fontFamily:"monospace",fontWeight:600
,            }}
          >
            View Company
          </Button>
        </Box>
      ))}
      
    </>
  );
}
