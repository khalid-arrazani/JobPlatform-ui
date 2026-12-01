import { useMediaQuery } from "@mui/material";
import CompaniesDesktopPage from "./Desktop/CompaniesDesktopPage";

export default function CompaniesPage() {
 

  const isMobile = useMediaQuery("(max-width:600px)");

  return (
    <>
      {isMobile ? null : <CompaniesDesktopPage />}
    </>
  );
}
