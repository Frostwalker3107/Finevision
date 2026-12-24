
import React from "react";
import { Box, Paper, Typography } from "@mui/material";

const HISTORY_CONFIG = [
  {
    key: "chiefComplaints",
    title: "Chief Complaints",
    emptyMessage: "No chief complaints recorded.",
  },
  {
    key: "history",
    title: "Patient History",
    emptyMessage: "No patient history recorded.",
  },
];

export default function History({ patient }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          md: "repeat(2, minmax(0, 1fr))",
        },
        gap: 2,
      }}
    >
      {HISTORY_CONFIG.map((section) => (
        <Paper
          key={section.key}
          variant="outlined"
          sx={{
            p: 2.5,
            borderColor: "divider",
            borderRadius: 2,
          }}
        >
          <Typography
            fontSize={16}
            fontWeight={700}
            color="primary.main"
            mb={2}
          >
            {section.title}
          </Typography>

          <Typography
            fontSize={14}
            sx={{
              whiteSpace: "pre-wrap",
              overflowWrap: "anywhere",
            }}
          >
            {patient?.[section.key] || section.emptyMessage}
          </Typography>
        </Paper>
      ))}
    </Box>
  );
}
