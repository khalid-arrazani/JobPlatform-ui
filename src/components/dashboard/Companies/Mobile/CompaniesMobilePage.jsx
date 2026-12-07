import "./CompaniesPage.css";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

import CardCompanies from "./CardCompanies";
import CardFilterAndSearch from "./CardFilterAndSearch";

import { GetAllCompanies } from "../../../../logic/api/company/Company";
import { useEffect, useState } from "react";

import { Box, Button } from "@mui/material";
import LoadingList from "./LoadingList";

import { useNavigate  } from "react-router-dom";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
export default function CompaniesMobilePage() {
  const [companies, setCompanies] = useState(null);
  const [loading, setLoading] = useState(false);

  const [filter, setFilter] = useState({
    search: "",
    page: "",
  });
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const FetchCompanies = async () => {
    setLoading(true);
    try {
      const data = await GetAllCompanies(filter);
      setCompanies(data);
    } catch (error) {
      console.log(error.response.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    FetchCompanies();
  }, []);

  useEffect(() => {
    FetchCompanies();
  }, [filter]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setFilter((prev) => {
        if (prev.search === search) return prev;

        return {
          ...prev,
          search,
          page: 1,
        };
      });
    }, 500);

    return () => clearTimeout(timeout);
  }, [search]);

  return (
    <>
      <Box
        sx={{
        flex:1,
          width: "100%",
          bgcolor: "#fafdff",
          boxSizing: "border-box",
          display:"flex",
          minHeight: 0,flexDirection:"column"
        }}
      >
         
         
        <Box
          sx={{
            height: "auto",
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          <CardFilterAndSearch setSearch={setSearch} search={search} />
        </Box>


        <Box
          sx={{
            width: "100%",
            flex: 1,
            boxSizing: "border-box",
            placeItems: "center",
            overflow: "auto",
            display: "flex",
            flexDirection: "column",
           
            pb:"6rem",   minHeight: 0,
            gap:2
          }}
        >
          
          {loading ? <LoadingList /> : <CardCompanies companies={companies} />}


            <Pagination
             sx={{
              alignSelf: "center",
              mt:"auto"
            }}
              count={companies?.totalPages || 0}
              onChange={(event, page) => {
                setFilter((prev) => ({
                  ...prev,
                  page: page,
                }));
              }}
            />
   




        </Box>

      

      </Box>
    </>
  );
}
