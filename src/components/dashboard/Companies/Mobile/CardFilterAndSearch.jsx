import { Box, InputBase, Typography } from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";

export default function CompanyCard({ search, setSearch }) {
  return (
    // <Box
    //   sx={{
    //     display: "flex",
    //     flexDirection: "column",
    //     justifyContent: "center",
    //     height: "100%",
    //     alignItems: "center",
    //   }}
    // >
    //   <Box sx={{ width: "100%"}}>
    //     <Typography
    //       variant="h4"
    //       sx={{ color: "#03021bcf", fontWeight: 600, fontFamily: "monospace" }}
    //     >
    //       Companies
    //     </Typography>
    //     <Typography
    //       variant="h7"
    //       sx={{
    //         color: "#03021ba2",
    //         fontWeight: 600,
    //         fontFamily: "monospace",
    //         fontSize: "1rem",
    //       }}
    //     >
    //       Discover top companies and explore their open positions
    //     </Typography>
    //   </Box>

    //   <Box
    //     sx={{
    //       display: "flex",
    //       gap: 2,
    //       alignItems: "center",
    //       flexWrap: "wrap",
    //       justifyContent: "center",
    //     }}
    //   >
    //     {/* 🔍 Search */}
    //     <Box
    //       sx={{
    //         display: "flex",
    //         alignItems: "center",
    //         background: "white",
    //         px: 2,
    //         py: 0.5,
    //         borderRadius: "12px",
    //         minWidth: "250px",
    //         width: "50vw",
    //         ml: 1,
    //         mt: 1,
    //         border: "solid 1px #ddd",
    //         boxSizing: "border-box",
    //       }}
    //     >
    //       <SearchIcon sx={{ color: "#777" }} />

    //       <InputBase
    //       value={search}
    //         onChange={(e) => {

    //           setSearch(e.target.value);

    //         }}
    //         placeholder="Search companies..."
    //         fullWidth
    //         sx={{
    //           ml: 1,
    //         }}
    //       />
    //     </Box>
    //   </Box>
    // </Box>

    <Box
      sx={{
        height: "fit-content",
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        borderBottom: "solid 0.1px #8d8d8d3a",
        boxSizing: "border-box",
        flexDirection: "column",
        p: 1,
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
        <Typography
          sx={{
            fontSize: "1.6rem",
            fontWeight: 600,
            color: "#050713c3",
            fontFamily: "monospace",
          }}
        >
          Companies
        </Typography>
      </Box>
      <Typography
        sx={{
          fontSize: "0.9rem",
          fontWeight: 600,
          color: "#6f6e6ee7",
          fontFamily: "monospace",
        }}
      >
       Discover top companies and explore their open positions .
      </Typography>

      <Box
        sx={{
          display: "flex",
          gap: 2,
          alignItems: "center",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {/* 🔍 Search */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            background: "white",
            px: 2,
            py: 0.5,
            borderRadius: "8px",
            
            width: "100%",
            
            mt: 2,
            border: "solid 1px #ddd",
            boxSizing: "border-box",
          }}
        >
          <SearchIcon sx={{ color: "#777" }} />

          <InputBase
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
            placeholder="Search companies..."
            fullWidth
            sx={{
              ml: 1,
              fontFamily:"monospace"
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}
