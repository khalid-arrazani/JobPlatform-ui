import {
  Box,
  Typography,
  Avatar,
  Button,
  Card,
  Chip,
  Stack,
  Pagination,
  CircularProgress,
  IconButton,
} from "@mui/material";
import { formatDistanceToNow } from "date-fns";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";

import { useJob } from "../../../../logic/context/JobContext";

import TurnedInNotOutlinedIcon from "@mui/icons-material/TurnedInNotOutlined";
import TurnedInIcon from "@mui/icons-material/TurnedIn";
import { toggleSaveJob } from "../../../../logic/api/job/Job";
import { useEffect, useState } from "react";
import { useAuth } from "../../../../logic/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { millify } from "millify";

export default function JobList({ handleChange }) {
  const { ...state } = useJob();
  const { setSnackBar } = useAuth();

  console.log(state);

  const [loading, setLoadin] = useState([]);

  const [jobs, setJobs] = useState();
  const navigate = useNavigate();

  useEffect(() => {
    setJobs(state);
  }, [state?.JobInfo]);

  const saveJob = async (e) => {


    const jobId = e.currentTarget.dataset.id;




    setLoadin((prev) => (prev.includes(jobId) ? prev : [...prev, jobId]));


    try {
      const savejobs = await toggleSaveJob({
        jobId,
      });

      setJobs((prev) => ({
        ...prev,
        JobInfo: {
          ...prev.JobInfo,
          jobs: prev.JobInfo.jobs.map((job) =>
            job._id === jobId ? { ...job, isSaved: !job.isSaved } : job,
          ),
        },
      }));
      setSnackBar({
        open: true,
        message: savejobs?.message,
        severity: "success",
      });
    } catch (error) {
      setSnackBar({
        open: true,
        message: error.response?.data.message,
        severity: "error",
      });
      setJobs((prev) => ({
        ...prev,
        JobInfo: {
          ...prev.JobInfo,
          jobs: prev.JobInfo.jobs.map((job) =>
            job._id === jobId ? { ...job, isSaved: !job.isSaved } : job,
          ),
        },
      }));

      console.log(error.response?.data.message);
    }
  };

  const openJob = async (e) => {
    const jobId = e.currentTarget.dataset.id;
    navigate(`Details/${jobId}`);
  };

  return (
    <>
      <Box
        style={{
          display: "flex",
          flexDirection: "column",

          marginTop: "0.5rem",
          alignItems: "center",
          gap: 0,
          flex: 1,
        }}
        sx={{
          overflowY: "auto",
          pb: "5.5rem",
          boxSizing: "border-box",
          position: "relative",
          pt: 0.3,
          px: 1,
        }}
      >
        {jobs?.JobInfo?.jobs.map((job) => {
          return (
            <Box
              key={job._id}
              sx={{
                bgcolor: "#fff",
                height: "auto",
                width: "100%",
                border: "1px solid #ddddddb9",
                borderRadius: "10px",
                display: "flex",
                boxSizing: "border-box",
                boxShadow: "none",
                transition: "0.5s",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 8px 20px rgba(0, 0, 0, 0.06)",
                },
                my: 0.5,
                flexDirection: "column",
              }}
            >
              <Box
                sx={{
                  height: "auto",
                  borderBottom: "1px solid #ddddddb9",
                  width: "100%",
                  display: "flex",
                  boxSizing: "border-box",
                  boxShadow: "none",
                }}
              >
                {/* Avatar */}
                <Box
                  sx={{
                    height: "100%",
                    width: "6rem",
                    display: "flex",
                    justifyContent: "center",
                    boxSizing: "border-box",
                    py: "0.7rem",
                  }}
                >
                  <Avatar
                    src={job.createdBy?.companyLogo?.url}
                    sx={{
                      width: "4.5rem",
                      height: "4.5rem",
                      borderRadius: "6px",
                      border: "1px solid #ebebebca",
                    }}
                  />
                </Box>

                <Box
                  sx={{
                    height: "auto",
                    flex: 1,
                    boxSizing: "border-box",
                    py: "0.7rem",
                  }}
                >
                  <Box
                    sx={{
                      height: "fit-content",
                      width: "100%",
                      display: "flex",
                      justifyContent: "space-between",
                      boxSizing: "border-box",
                      pr: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontFamily: "monospace",
                        color: "#120328da",
                        position: "relative",
                        display: "flex",
                        justifyContent: "space-between",
                        width: "90%",
                      }}
                    >
                      {job?.title || "-----------------------"}
                    </Typography>

                    <IconButton sx={{ p: 0.1 }}  data-id={job._id} onClick={saveJob}>
                      {loading.includes(job._id) ? (
                        <CircularProgress
                          enableTrackSlot
                          size="30px"
                          aria-label="Loading…"
                        />
                      ) : job.isSaved ? (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          id="Bookmark-Remove-Fill--Streamline-Rounded-Fill-Material"
                          height="28"
                          width="28"
                        >
                          <desc>
                            Bookmark Remove Fill Streamline Icon:
                            https://streamlinehq.com
                          </desc>
                          <path
                            fill="#921f9b"
                            d="M16 6.625c-0.2125 0 -0.3906 -0.07235 -0.53425 -0.217 -0.14385 -0.1445 -0.21575 -0.32365 -0.21575 -0.5375 0 -0.21365 0.0719 -0.39135 0.21575 -0.533 0.14365 -0.14165 0.32175 -0.2125 0.53425 -0.2125h4.5c0.2125 0 0.39065 0.07235 0.5345 0.217 0.14365 0.1445 0.2155 0.32365 0.2155 0.5375 0 0.21365 -0.07185 0.39135 -0.2155 0.533 -0.14385 0.14165 -0.322 0.2125 -0.5345 0.2125h-4.5ZM12 18l-4.9 2.1c-0.5 0.21665 -0.975 0.177 -1.425 -0.119 -0.45 -0.29585 -0.675 -0.7145 -0.675 -1.256V4.375c0 -0.4125 0.1469 -0.765665 0.44075 -1.0595 0.29365 -0.293665 0.64675 -0.4405 1.05925 -0.4405h7.3c0.225 0 0.39375 0.1 0.50625 0.3 0.1125 0.2 0.1021 0.4 -0.03125 0.6 -0.18335 0.316665 -0.31665 0.65 -0.4 1 -0.08335 0.35 -0.125 0.71665 -0.125 1.1 0 1.11665 0.35835 2.09165 1.075 2.925 0.71665 0.83335 1.60835 1.34165 2.675 1.525 0.15 0.02215 0.2844 0.0361 0.40325 0.04175 0.11865 0.0055 0.23425 0.00825 0.34675 0.00825 0.2 0 0.375 0.06625 0.525 0.19875 0.15 0.13235 0.225 0.2994 0.225 0.50125v7.65c0 0.5415 -0.225 0.96015 -0.675 1.256 -0.45 0.296 -0.925 0.33565 -1.425 0.119L12 18Z"
                            stroke-width="0.5"
                          ></path>
                        </svg>
                      ) : (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          id="Bookmark-Add-Fill--Streamline-Rounded-Fill-Material"
                          height="28"
                          width="28"
                          style={{
                            background: "#800676e7",
                            borderRadius: "50%",
                            padding: "0.1rem",
                          }}
                        >
                          <desc>
                            Bookmark Add Fill Streamline Icon:
                            https://streamlinehq.com
                          </desc>
                          <path
                            fill="#fff"
                            d="M17.5 6.625h-1.5c-0.2125 0 -0.3906 -0.07235 -0.53425 -0.217 -0.14385 -0.1445 -0.21575 -0.32365 -0.21575 -0.5375 0 -0.21365 0.0719 -0.39135 0.21575 -0.533 0.14365 -0.14165 0.32175 -0.2125 0.53425 -0.2125h1.5v-1.5c0 -0.2125 0.07235 -0.390665 0.217 -0.5345 0.1445 -0.143665 0.32365 -0.2155 0.5375 -0.2155 0.21365 0 0.39135 0.071835 0.533 0.2155 0.14165 0.143835 0.2125 0.322 0.2125 0.5345v1.5h1.5c0.2125 0 0.39065 0.07235 0.5345 0.217 0.14365 0.1445 0.2155 0.32365 0.2155 0.5375 0 0.21365 -0.07185 0.39135 -0.2155 0.533 -0.14385 0.14165 -0.322 0.2125 -0.5345 0.2125h-1.5v1.5c0 0.2125 -0.07235 0.3906 -0.217 0.53425 -0.1445 0.14385 -0.32365 0.21575 -0.5375 0.21575 -0.21365 0 -0.39135 -0.0719 -0.533 -0.21575 -0.14165 -0.14365 -0.2125 -0.32175 -0.2125 -0.53425v-1.5ZM12 18l-4.9 2.1c-0.5 0.21665 -0.975 0.177 -1.425 -0.119 -0.45 -0.29585 -0.675 -0.7145 -0.675 -1.256V4.375c0 -0.4125 0.1469 -0.765665 0.44075 -1.0595 0.29365 -0.293665 0.64675 -0.4405 1.05925 -0.4405h7.3c0.225 0 0.39375 0.1 0.50625 0.3 0.1125 0.2 0.1021 0.4 -0.03125 0.6 -0.18335 0.316665 -0.31665 0.65 -0.4 1 -0.08335 0.35 -0.125 0.71665 -0.125 1.1 0 1.11665 0.35835 2.09165 1.075 2.925 0.71665 0.83335 1.60835 1.34165 2.675 1.525 0.15 0.02215 0.2844 0.0361 0.40325 0.04175 0.11865 0.0055 0.23425 0.00825 0.34675 0.00825 0.2 0 0.375 0.06625 0.525 0.19875 0.15 0.13235 0.225 0.2994 0.225 0.50125v7.65c0 0.5415 -0.225 0.96015 -0.675 1.256 -0.45 0.296 -0.925 0.33565 -1.425 0.119L12 18Z"
                            stroke-width="0.5"
                          ></path>
                        </svg>
                      )}
                    </IconButton>
                  </Box>
                  <Box sx={{ display: "flex", gap: 0.8, alignItems: "center" }}>
                    <Typography
                      sx={{
                        fontSize: "0.88rem",
                        fontWeight: 700,
                        fontFamily: "monospace",
                        color: "#02020d7a",
                      }}
                    >
                      {job?.location || "---------------"}
                    </Typography>
                  </Box>

                  <Stack direction="row" spacing={1}>
                    <Chip
                      label={job?.jobType}
                      size="small"
                      sx={{
                        fontSize: "0.88rem",
                        height: "22px",
                        bgcolor: "#d8f3ff",
                        borderRadius: "5px",
                        color: "#013578bf",
                        fontWeight: 600,
                        fontFamily: "monospace",
                      }}
                    />

                    <Chip
                      label={job?.workMode}
                      size="small"
                      sx={{
                        fontSize: "0.88rem",
                        height: "22px",
                        bgcolor: "#f6d8ff",
                        color: "#6f0779ba",
                        borderRadius: "5px",
                        fontWeight: 600,
                        fontFamily: "monospace",
                      }}
                    />
                  </Stack>

                  <Chip
                    size="small"
                    label={`${millify(job?.minSalary)} - ${millify(job?.maxSalary)} ${job?.salaryCurrency} / ${job?.salaryPeriod}`}
                    sx={{
                      fontSize: "0.8rem",
                      height: "22px",
                      bgcolor: "#d8ffded8",
                      color: "#077912ba",
                      borderRadius: "5px",
                      fontWeight: 600,
                      fontFamily: "monospace",
                      mt: 0.8,
                    }}
                  />
                </Box>
              </Box>

              {/* fotor */}

              <Box
                sx={{
                  height: "auto",

                  width: "100%",

                  display: "flex",
                  boxSizing: "border-box",
                  boxShadow: "none",
                  flexDirection: "column",
                }}
              >
                <Box
                  sx={{
                    height: "3rem",
                    width: "100%",

                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                  }}
                >
                  <Chip
                    label={
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          id="Calendar-Mark--Streamline-Solar"
                          height="18"
                          width="18"
                          style={{ marginBottom: "0.2rem" }}
                        >
                          <desc>
                            Calendar Mark Streamline Icon:
                            https://streamlinehq.com
                          </desc>
                          <g id="Line Duotone/Time/Calendar Mark">
                            <path
                              id="Vector"
                              stroke="#737373"
                              stroke-linecap="round"
                              d="M7 4V2.5"
                              stroke-width="1.5"
                            ></path>
                            <path
                              id="Vector_2"
                              stroke="#737373"
                              stroke-linecap="round"
                              d="M17 4V2.5"
                              stroke-width="1.5"
                            ></path>
                            <path
                              id="Vector_3"
                              stroke="#737373"
                              stroke-linecap="round"
                              d="M2 9h20"
                              stroke-width="1.5"
                            ></path>
                            <path
                              id="Vector_4"
                              stroke="#000000a2"
                              d="M2 12c0 -3.77124 0 -5.65685 1.17157 -6.82843C4.34315 4 6.22876 4 10 4h4c3.7712 0 5.6569 0 6.8284 1.17157C22 6.34315 22 8.22876 22 12v2c0 3.7712 0 5.6569 -1.1716 6.8284C19.6569 22 17.7712 22 14 22h-4c-3.77124 0 -5.65685 0 -6.82843 -1.1716C2 19.6569 2 17.7712 2 14v-2Z"
                              stroke-width="1.5"
                            ></path>
                            <path
                              id="Vector_5"
                              stroke="#000000b6"
                              d="M16.5 18c0.8284 0 1.5 -0.6716 1.5 -1.5s-0.6716 -1.5 -1.5 -1.5 -1.5 0.6716 -1.5 1.5 0.6716 1.5 1.5 1.5Z"
                              stroke-width="1.5"
                            ></path>
                          </g>
                        </svg>

                        {formatDistanceToNow(new Date(job.createdAt), {
                          addSuffix: true,
                        })}
                      </Box>
                    }
                    sx={{
                      fontSize: "0.9rem",
                      height: "30px",
                      width: "fit-Content",
                      bgcolor: "#e4e4e4",
                      color: "#515151",
                      fontWeight: 500,
                      borderRadius: "5px",
                      fontFamily: "monospace",
                    }}
                  />

                  <Button
                    data-id={job._id}
                    onClick={openJob}
                    sx={{
                      height: "30px",
                      color: "#5911b1",
                      display: "flex",
                      border: "1px solid #5911b1d4",
                      borderRadius: "8px",
                      alignItems: "center",
                      gap: 1.2,
                      textTransform: "none",
                      fontFamily: "monospace",
                      fontWeight: 600,
                    }}
                  >
                    View Job
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      id="Line-Arrow-Right-1--Streamline-Sharp-Remix"
                      height="24"
                      width="24"
                    >
                      <desc>
                        Line Arrow Right 1 Streamline Icon:
                        https://streamlinehq.com
                      </desc>
                      <g id="Remix/Interface Essential/line-arrow-right-1--arrow-right-keyboard">
                        <path
                          id="Union"
                          fill="#5911b1d4"
                          fill-rule="evenodd"
                          d="m23.1173 11.1162 -8 -7.99999 -1.7678 1.76777 5.8661 5.86612 -19.214623437 0 0 2.5 19.214623437 0 -5.8661 5.8661 1.7678 1.7678 8 -8 0.8839 -0.8839 -0.8839 -0.8839Z"
                          clip-rule="evenodd"
                          stroke-width="0.5"
                        ></path>
                      </g>
                    </svg>
                  </Button>
                </Box>
              </Box>
            </Box>
          );
        })}

        <Pagination
          onChange={handleChange}
          count={state.JobInfo?.totalPages}
          page={state.JobInfo?.currentPage}
          sx={{ mt: "auto" }}
        />
      </Box>
    </>
  );
}

// {jobs?.JobInfo?.jobs.map((job) => (
//           <Card
//             key={job._id}
//             sx={{
//               display: "flex",
//               flexShrink: 0,
//               gap: 0.8,
//               background: "#ffffffe3",
//               borderRadius: "10px",
//               boxShadow: "0 2px 8px rgba(0, 0, 0, 0)",
//               p: 1,
//               width: "95%",
//               boxSizing: "border-box",
//               height: "auto",
//             }}
//           >
//             {/* avatar */}
//             <Box sx={{ height: "100%", width: "4rem" }}>
//               <Avatar
//                 src={job.createdBy?.companyLogo?.url}
//                 sx={{
//                   borderRadius: "5px",
//                   width: "3.5rem",
//                   height: "3.5rem",
//                   border: "1px dashed #c5c5c5",
//                 }}
//               />
//             </Box>

//             {/* content */}
//             <Box
//               sx={{
//                 bgcolor: "#d8d8d815",
//                 flex: 1,
//                 position: "relative",
//                 height: "auto",
//               }}
//             >
//               <Box
//                 sx={{
//                   display: "flex",
//                   alignContent: "center",
//                   width: "90%",
//                   position: "relative",
//                   flexDirection: "column",
//                 }}
//               >
//                 <Box sx={{ display: "flex", height: "fit-Content", gap: 0.5 }}>
//                   <Typography
//                     sx={{
//                       fontSize: "0.8rem",
//                       fontWeight: 600,
//                       color: "#080811aa",
//                       fontFamily: "ui-sans-serif",
//                     }}
//                   >
//                     {job?.title.slice(0, 60)}{" "}
//                     {job?.title.length >= 60 ? "..." : null}
//                   </Typography>
//                   <Chip
//                     label={formatDistanceToNow(new Date(job?.createdAt), {
//                       addSuffix: true,
//                     })}
//                     size="small"
//                     variant="outlined"
//                     sx={{
//                       fontSize: "0.6rem",
//                       height: "22px",
//                       fontWeight: 500,
//                       color: "#000000ab",
//                       borderRadius: "5px",
//                       fontFamily: "",
//                     }}
//                   />
//                 </Box>

//                 <Typography
//                   sx={{
//                     fontSize: "0.7rem",
//                     fontWeight: 600,
//                     fontFamily: "monospace",
//                     color: "#02020db4",
//                   }}
//                 >
//                   {job?.createdBy?.name} • {job?.location}
//                 </Typography>

//                 <Stack
//                   direction="row"
//                   spacing={0.8}
//                   flexWrap="wrap"
//                   useFlexGap
//                   sx={{ mt: 0.5, mb: 0 }}
//                 >
//                   {job.jobType && (
//                     <Chip
//                       label={job.jobType}
//                       size="small"
//                       color="primary"
//                       sx={{
//                         fontSize: "0.7rem",
//                         height: "20px",
//                         borderRadius: "5px",
//                       }}
//                     />
//                   )}

//                   {job.workMode && (
//                     <Chip
//                       label={job.workMode}
//                       size="small"
//                       sx={{
//                         fontSize: "0.7rem",
//                         height: "20px",
//                         bgcolor: "#f6d8ff",
//                         borderRadius: "5px",
//                       }}
//                     />
//                   )}
//                 </Stack>

//                 <Stack
//                   direction="row"
//                   spacing={0.5}
//                   flexWrap="wrap"
//                   useFlexGap
//                   sx={{ mt: 0.7 }}
//                 >
//                   {job.skills?.slice(0, 3).map((skill, index) => (
//                     <Chip
//                       key={index}
//                       label={skill}
//                       size="small"
//                       sx={{
//                         fontSize: "0.7rem",
//                         height: "20px",
//                         borderRadius: "5px",
//                       }}
//                     />
//                   ))}
//                 </Stack>

//                 <Box sx={{ mt: 1.2 }}>
//                   <Chip
//                     label={` ${millify(job.maxSalary)} - ${millify(job.minSalary)} / ${job.salaryCurrency}`}
//                     size="small"
//                     sx={{
//                       fontSize: "0.7rem",
//                       height: "22px",
//                       borderRadius: "5px",
//                       bgcolor: "#c4e6d2",
//                       color: "#289e5d",
//                       fontWeight: 400,
//                     }}
//                   />
//                 </Box>
//               </Box>
//               <Button
//                 sx={{
//                   position: "absolute",
//                   top: "0.2rem",
//                   right: "0rem",
//                   textTransform: "none",
//                   borderRadius: "10px",
//                   fontWeight: 500,
//                   fontSize: "0.6rem",
//                   transition: "all 0.2s ease",
//                   "&:hover": {
//                     transform: "translateY(-2px)",
//                     boxShadow: "0 6px 16px rgba(25, 118, 210, 0.35)",
//                   },
//                   minWidth: "5px",
//                   p: 0,
//                 }}
//                 data-id={job._id}
//                 onClick={saveJob}
//               >
//                 {job.isSaved ? (
//                   <TurnedInIcon sx={{ color: "#1976d2" }} />
//                 ) : (
//                   <TurnedInNotOutlinedIcon />
//                 )}
//               </Button>

//               <Button
//                 variant="contained"
//                 data-id={job._id}
//                 onClick={openJob}
//                 endIcon={
//                   <ArrowOutwardIcon sx={{ height: "1rem", width: "1rem" }} />
//                 }
//                 sx={{
//                   position: "absolute",
//                   bottom: "0rem",
//                   right: "0rem",
//                   textTransform: "none",
//                   borderRadius: "3px",
//                   px: 0.5,
//                   py: 0.3,
//                   fontWeight: 500,
//                   fontSize: "0.7rem",
//                   transition: "all 0.2s ease",
//                   fontFamily: "monospace",
//                 }}
//               >
//                 Open position
//               </Button>
//             </Box>
//           </Card>
//         ))}
