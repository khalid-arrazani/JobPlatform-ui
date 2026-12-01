import { Card, Typography, Box, Avatar, Chip,Stack } from "@mui/material";

import { formatDistanceToNow, format } from "date-fns";
import MenuApply from "./Menu";
import NoApplyFound from "./EmptyList/NoApplyFound";
import { useApply } from "../../../../../logic/context/ApplyContext";
import { millify } from "millify";
export default function ListApply() {
  const { ...state } = useApply();

  return (
    <>
      <Box
        sx={{
          width: "100%",
          height: "100%",
          boxSizing: "border-box",
          placeItems: "center",
          overflow: "auto",
        }}
      >
        {state?.ListApply?.hasApply ? (
          state?.ListApply?.applications?.map((app) => (
            <Card
              sx={{
                height: "auto",
                width: "95%",
                my: 1,
                border: "1px solid #cfcececa",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                boxShadow: "0 2px 8px rgba(15, 23, 42, 0.06)",
                transition: "all 0.25s ease",

                "&:hover": {
                  transform: "translateY(-3px)",
                  boxShadow: "0 10px 25px rgba(15, 23, 42, 0.12)",
                  borderColor: "#b8b8b8",
                  cursor: "pointer",
                },
                borderRadius: "10px",
              }}
              key={app._id}
            >
              {/* top content */}
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  height: "fit-content",
                  borderBottom: "1px dashed #ddd",
                  boxSizing:"border-box",py:1
                }}
              >
                {/* company avatar */}
                <Box
                  sx={{
                    height: "100%",
                    minWidth: "5rem",
                    boxSizing: "border-box",
                    p: 1,

                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <Avatar
                    src={app?.company?.companyLogo?.url}
                    sx={{
                      width: "4.5rem",
                      height: "4.5rem",
                      borderRadius: "10px",
                      bgcolor: "#ddddddc1",
                      p: 1,
                      boxSizing: "border-box",
                    }}
                  />
                </Box>


                {/* job info */}

                <Box sx={{ height: "auto", flex: 1, display: "flex" }}>

                  <Box
                    sx={{
                      height: "100%",
                      width: "90%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                    }}
                  >
                    {/* titel */}
                    <Typography
                      sx={{
                        fontSize: "0.98rem",
                        fontWeight: 600,
                        fontFamily: "monospace",
                      }}
                    >
                      {app?.job?.title.slice(0, 28)}

                      {app?.job?.title.length > 28 ? "..." : null}
                    </Typography>


                    {/* location */}
                    <Typography
                      sx={{
                        fontSize: "0.88rem",
                        fontWeight: 600,
                        fontFamily: "monospace",
                        color: "#02020db4",
                      }}
                    >
                      {app?.company?.name}
                    </Typography>

                    {/* location */}
                    <Typography
                      sx={{
                        fontSize: "0.88rem",
                        fontWeight: 600,
                        fontFamily: "monospace",
                        color: "#02020db4",
                      }}
                    >
                      {app?.job?.location}
                    </Typography>


                     <Stack direction="row" spacing={1}>
                  <Chip
                    label={app?.job?.jobType}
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
                    label={app?.job?.workMode}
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
                  label={`${millify(app?.job?.minSalary)} - ${millify(app?.job?.maxSalary)} ${app?.job?.salaryCurrency} / ${app?.job?.salaryPeriod}`}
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

                  {/* <Box
                sx={{
                  height: "100%",
                  width: "50%",

                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Chip
                  label={`• ${app?.status}`}
                  sx={{
                    fontSize: "0.9rem",
                    borderRadius: "8px",
                    fontFamily: "system-ui",
                    color:
                      app?.status == "Pending"
                        ? "#F59E0B"
                        : app?.status == "Accepted"
                          ? "#10B981"
                          : app?.status == "Interview"
                            ? "#8B5CF6"
                            : app?.status == "Rejected"
                              ? "#EF4444"
                              : app?.status == "Under review"
                                ? "#3B82F6"
                                : null,

                    bgcolor:
                      app?.status == "Pending"
                        ? "#FEF3C7"
                        : app?.status == "Accepted"
                          ? "#D1FAE5"
                          : app?.status == "Interview"
                            ? "#EDE9FE"
                            : app?.status == "Rejected"
                              ? "#FEE2E2"
                              : app?.status == "Under review"
                                ? "#DBEAFE"
                                : null,
                    fontWeight: 600,
                  }}
                />

                <Box
                  sx={{
                    display: "flex",
                    width: "40%",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      fontFamily: "monospace",
                      color: "#02020db4",
                      mb: 0.5,
                    }}
                  >
                    {format(new Date(app?.createdAt), "MMM dd, yyyy")}
                  </Typography>

                  <MenuApply JobId={app?.job?._id} />
                </Box>
              </Box> */}



                </Box>
              </Box>




               {/* bottom content */}
              <Box sx={{ width: "100%", height: "3.5rem", display: "flex",boxSizing:"border-box"}}>

                <Box
                  sx={{
                    width: "50%",
                    height: "100%",
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "monospace",
                      fontSize: "0.8rem",
                      color: "#6c6c6c",
                      fontWeight: 600,
                    }}
                  >
                    Applied on
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "monospace",
                      fontSize: "0.88rem",
                      fontWeight: 600,
                      color: "#02031fb6",
                    }}
                  >
                    {" "}
                    about 23 hours ago
                  </Typography>
                </Box>

                <Box
                  sx={{
                    width: "50%",
                    height: "100%",
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Chip
                    label={`• ${app?.status}`}
                    sx={{
                      fontSize: "1rem",
                      borderRadius: "5px",
                      fontFamily: "monospace",
                      color:
                        app?.status == "Pending"
                          ? "#F59E0B"
                          : app?.status == "Accepted"
                            ? "#10B981"
                            : app?.status == "Interview"
                              ? "#8B5CF6"
                              : app?.status == "Rejected"
                                ? "#EF4444"
                                : app?.status == "Under review"
                                  ? "#3B82F6"
                                  : null,

                      bgcolor:
                        app?.status == "Pending"
                          ? "#FEF3C7"
                          : app?.status == "Accepted"
                            ? "#D1FAE5"
                            : app?.status == "Interview"
                              ? "#EDE9FE"
                              : app?.status == "Rejected"
                                ? "#FEE2E2"
                                : app?.status == "Under review"
                                  ? "#DBEAFE"
                                  : null,
                      fontWeight: 600,
                    }}
                  />
                </Box>

              </Box>
            </Card>
          ))
        ) : (
          <NoApplyFound />
        )}
      </Box>
    </>
  );
}
