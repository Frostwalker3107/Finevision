
import React from "react";

import {
  Box,
  Typography,
} from "@mui/material";

import {
  Cake,
  Event,
  People,
  Bloodtype,
  Phone,
} from "@mui/icons-material";

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return date.toLocaleDateString("en-GB");
};

const PatientInfoItem = ({ icon: Icon, label, value }) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      gap: 1.5,
      minWidth: 0,
    }}
  >
    <Icon
      sx={{
        fontSize: 30,
        color: "primary.main",
        flexShrink: 0,
      }}
    />

    <Box sx={{ minWidth: 0 }}>
      <Typography fontSize={12} color="text.secondary">
        {label}
      </Typography>

      <Typography
        fontSize={14}
        fontWeight={600}
        sx={{ overflowWrap: "anywhere" }}
      >
        {value || "—"}
      </Typography>
    </Box>
  </Box>
);

export default function PersonalInformation({ patientRecord }) {
  const patientInfo = [
    {
      icon: Event,
      label: "Registration Date",
      value: formatDate(patientRecord?.registrationDate),
    },
    {
      icon: Cake,
      label: "Age",
      value: patientRecord?.age,
    },
    {
      icon: People,
      label: "Gender",
      value: patientRecord?.gender,
    },
    {
      icon: Bloodtype,
      label: "Blood Group",
      value: patientRecord?.bloodGroup,
    },
    {
      icon: People,
      label: "Occupation",
      value: patientRecord?.occupation,
    },
    {
      icon: Phone,
      label: "Mobile Number",
      value: patientRecord?.mobileNo,
    },
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          md: "repeat(3, minmax(0, 1fr))",
        },
        gap: { xs: 2, md: 4 },
      }}
    >
      {patientInfo.map((item) => (
        <PatientInfoItem
          key={item.label}
          icon={item.icon}
          label={item.label}
          value={item.value}
        />
      ))}
    </Box>
  );
}
