
import React from "react";
import {
  Box,
  Paper,
  Typography,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
} from "@mui/material";

const MEDICAL_INFORMATION_CONFIG = [
  {
    title: "Vision",
    fields: [
      { label: "Unaided Right Eye", key: "unaidedRight" },
      { label: "Unaided Left Eye", key: "unaidedLeft" },
      { label: "Aided Right Eye", key: "aidedRight" },
      { label: "Aided Left Eye", key: "aidedLeft" },
      { label: "Pinhole Right Eye", key: "pinholeRight" },
      { label: "Pinhole Left Eye", key: "pinholeLeft" },
    ],
  },
  {
    title: "Previous Glass Prescription",
    fields: [
      { label: "Distance Right Eye", key: "previousDistanceRight" },
      { label: "Distance Left Eye", key: "previousDistanceLeft" },
      { label: "Near Right Eye", key: "previousNearRight" },
      { label: "Near Left Eye", key: "previousNearLeft" },
      { label: "Type of Glass", key: "typeOfGlass" },
    ],
  },
  {
    title: "Cover Test",
    fields: [
      { label: "Distance", key: "coverTestDistance" },
      { label: "Near", key: "coverTestNear" },
    ],
  },
  {
    title: "AR Reading",
    fields: [
      { label: "Right Eye", key: "arRightEye" },
      { label: "Left Eye", key: "arLeftEye" },
      { label: "IPD", key: "ipd" },
    ],
  },
  {
    title: "Keratometry",
    fields: [
      { label: "K1 Right Eye", key: "keratometryK1Right" },
      { label: "K1 Left Eye", key: "keratometryK1Left" },
      { label: "K2 Right Eye", key: "keratometryK2Right" },
      { label: "K2 Left Eye", key: "keratometryK2Left" },
    ],
  },
  {
    title: "Slit Lamp Examination",
    fields: [
      { label: "Right Eye", key: "slitLampRightEye" },
      { label: "Left Eye", key: "slitLampLeftEye" },
    ],
  },
  {
    title: "Subjective Refraction",
    fields: [
      { label: "Distance Right Eye", key: "subjectiveDistanceRight" },
      { label: "Distance Left Eye", key: "subjectiveDistanceLeft" },
      { label: "Near Right Eye", key: "subjectiveNearRight" },
      { label: "Near Left Eye", key: "subjectiveNearLeft" },
    ],
  },
];

const InfoSection = ({ title, fields, patientRecord }) => (
  <Paper
    variant="outlined"
    sx={{
      borderColor: "divider",
      borderRadius: 2,
      overflow: "hidden",
      height: "100%",
    }}
  >
    <Box sx={{ px: 2, py: 1.5, bgcolor: "action.selected" }}>
      <Typography fontWeight={700} color="primary.main">
        {title}
      </Typography>
    </Box>

    <Divider />

    <TableContainer>
      <Table size="small">
        <TableBody>
          {fields.map((field) => (
            <TableRow key={field.key}>
              <TableCell
                sx={{
                  width: "45%",
                  fontWeight: 600,
                  color: "text.secondary",
                  borderColor: "divider",
                }}
              >
                {field.label}
              </TableCell>

              <TableCell
                sx={{
                  borderColor: "divider",
                  overflowWrap: "anywhere",
                }}
              >
                {patientRecord?.[field.key] || "—"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  </Paper>
);

export default function MedicalInformation({ patientRecord }) {
  return (
    <Box>
      <Typography fontSize={18} fontWeight={700} mb={3}>
        Clinical Examination
      </Typography>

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
        {MEDICAL_INFORMATION_CONFIG.map((section) => (
          <InfoSection
            key={section.title}
            title={section.title}
            fields={section.fields}
            patientRecord={patientRecord}
          />
        ))}
      </Box>
    </Box>
  );
}
