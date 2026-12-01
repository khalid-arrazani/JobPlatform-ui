import { useState } from "react";

import {
  Menu,
  MenuItem,
  IconButton,
  Divider,
  ListItemIcon,
  Typography,
} from "@mui/material";

import MoreVertIcon from "@mui/icons-material/MoreVert";

import { MdOutlineCancelScheduleSend } from "react-icons/md";

import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { useNavigate } from "react-router-dom";

import ModalWarning from "./ModalWarning";

export default function MenuApply({ JobId }) {
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState(null);

  const open = Boolean(anchorEl);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const [openCancelApply, setOpenCancelApply] = useState(false);

  return (
    <>
      <ModalWarning
        JobId={JobId}
        open={openCancelApply}
        setOpen={setOpenCancelApply}
      />

      <IconButton
        onClick={(e) => handleOpen(e, JobId)}
        style={{ padding: 2 }}
        sx={{
          ":hover": { bgcolor: "#dddddd00" },
          bgcolor: "#f5f5f5",
          borderRadius: "5px",
          height: "fit-content",
          mr:1
        }}
      >
        <MoreVertIcon />
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        slotProps={{
          paper: {
            sx: {
              mt: 1,
              borderRadius: 3,
              minWidth: 220,
              p: 1,
              boxShadow: "0 20px 40px rgba(15,23,42,.15)",
            },
          },
        }}
      >
        <MenuItem
          onClick={() => navigate(`/Dashboard/Jobs/Details/${JobId}`)}
          sx={{ display: "flex", gap: 2 }}
        >
          <svg
            id="View--Streamline-Carbon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            height="20"
            width="20"
          >
            <desc>View Streamline Icon: https://streamlinehq.com</desc>
            <defs></defs>
            <title>view</title>
            <path
              d="M15.47 7.83A8.345 8.345 0 0 0 8 2.5 8.345 8.345 0 0 0 0.53 7.83a0.5 0.5 0 0 0 0 0.34A8.345 8.345 0 0 0 8 13.5a8.345 8.345 0 0 0 7.47 -5.33 0.5 0.5 0 0 0 0 -0.34ZM8 12.5c-2.65 0 -5.45 -1.965 -6.465 -4.5C2.55 5.465 5.35 3.5 8 3.5s5.45 1.965 6.465 4.5C13.45 10.535 10.65 12.5 8 12.5Z"
              fill="#000000cb"
              stroke-width="0.5"
            ></path>
            <path
              d="M8 5a3 3 0 1 0 3 3 3 3 0 0 0 -3 -3Zm0 5a2 2 0 1 1 2 -2 2 2 0 0 1 -2 2Z"
              fill="#000000cb"
              stroke-width="0.5"
            ></path>
            <path
              id="_Transparent_Rectangle_"
              d="M0 0h16v16H0Z"
              fill="none"
              stroke-width="0.5"
            ></path>
          </svg>
          <Typography sx={{ fontFamily: "monospace" }}> View Job</Typography>
        </MenuItem>

        <Divider sx={{ my: 0.5 }} />

        <MenuItem
          onClick={() => navigate(`/Dashboard/Jobs/Details/${JobId}`)}
          sx={{ display: "flex", gap: 2 }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            id="Cancel-Schedule-Send--Streamline-Rounded-Material"
            height="24"
            width="24"
          >
            <desc>
              Cancel Schedule Send Streamline Icon: https://streamlinehq.com
            </desc>
            <path
              fill="#0000009f"
              d="m17.25 17.87505 1.425 1.425c0.08335 0.08335 0.17915 0.12085 0.2875 0.1125 0.10835 -0.0083 0.20415 -0.05415 0.2875 -0.1375 0.08335 -0.0833 0.125 -0.18125 0.125 -0.29375 0 -0.1125 -0.04165 -0.20625 -0.125 -0.28125l-1.45 -1.425 1.5 -1.5c0.08335 -0.075 0.125 -0.16875 0.125 -0.28125 0 -0.1125 -0.04165 -0.2104 -0.125 -0.29375 -0.08335 -0.0833 -0.18125 -0.125 -0.29375 -0.125 -0.1125 0 -0.20625 0.0417 -0.28125 0.125l-1.475 1.475 -1.475 -1.475c-0.08335 -0.0833 -0.175 -0.125 -0.275 -0.125 -0.1 0 -0.19165 0.0417 -0.275 0.125 -0.08335 0.08335 -0.125 0.18125 -0.125 0.29375 0 0.1125 0.04165 0.20625 0.125 0.28125l1.45 1.475 -1.45 1.45c-0.08335 0.08635 -0.125 0.1871 -0.125 0.30225 0 0.1152 0.04 0.21445 0.12 0.29775 0.08 0.08335 0.18 0.125 0.3 0.125s0.22165 -0.04165 0.305 -0.125l1.425 -1.425Zm-14.25 1v-13.75c0 -0.26882 0.1125 -0.47357 0.3375 -0.614235 0.225 -0.1405 0.4625 -0.16075 0.7125 -0.06075L16.475 9.67505c0.23335 0.1 0.37915 0.24585 0.4375 0.4375 0.05835 0.1917 0.04585 0.3792 -0.0375 0.5625 -0.08335 0.18335 -0.20835 0.3167 -0.375 0.4 -0.16665 0.08335 -0.36665 0.075 -0.6 -0.025l-11.4 -4.8v4.2l3.9 1c0.13335 0.0395 0.23335 0.11185 0.3 0.217 0.06665 0.10535 0.1 0.2182 0.1 0.3385 0 0.12035 -0.0375 0.2287 -0.1125 0.325 -0.075 0.09635 -0.17915 0.1612 -0.3125 0.1945L4.5 13.50005v4.175l5.575 -2.325c0.23335 -0.1 0.4421 -0.10255 0.62625 -0.00775 0.184 0.09485 0.3169 0.23075 0.39875 0.40775 0.08335 0.18335 0.09165 0.375 0.025 0.575 -0.06665 0.2 -0.21665 0.35 -0.45 0.45l-6.625 2.775c-0.25 0.1 -0.4875 0.07975 -0.7125 -0.06075 -0.225 -0.14065 -0.3375 -0.3454 -0.3375 -0.61425Zm14.25 3.125c-1.3 0 -2.41665 -0.46165 -3.35 -1.385 -0.93335 -0.9233 -1.4 -2.04 -1.4 -3.35s0.46665 -2.43165 1.4 -3.365c0.93335 -0.9333 2.05 -1.4 3.35 -1.4 1.3 0 2.41665 0.4656 3.35 1.39675 0.93335 0.931 1.4 2.0571 1.4 3.37825 0 1.3072 -0.46665 2.4215 -1.4 3.343 -0.93335 0.92135 -2.05 1.382 -3.35 1.382Z"
              stroke-width="0.2"
            ></path>
          </svg>
          <Typography sx={{ fontFamily: "monospace", color: "error.main" }}>
            Withdrawn
          </Typography>
        </MenuItem>

        
      </Menu>
    </>
  );
}
