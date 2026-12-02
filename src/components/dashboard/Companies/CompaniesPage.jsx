import { useMediaQuery } from "@mui/material";
import CompaniesDesktopPage from "./Desktop/CompaniesDesktopPage";
import CompaniesMobilePage from "./Mobile/CompaniesMobilePage";

export default function CompaniesPage() {
 

  const isMobile = useMediaQuery("(max-width:600px)");

  return (
    <>
      {isMobile ? <CompaniesMobilePage/> : <CompaniesDesktopPage />}
    </>
  );
}
