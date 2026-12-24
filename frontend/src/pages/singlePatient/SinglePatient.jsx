
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  AccountCircle,
  ArrowBack,
  EditOutlined,
} from "@mui/icons-material";

import {
  Box,
  Button,
  Divider,
  IconButton,
  Paper,
  Tabs,
  Tab,
  Typography,
} from "@mui/material";

import PatientRegistrationDialog from "../patient/components/PatientRegistrationDialog";
import PatientService from "../patient/service/PatientService";

import PersonalInformation from "../personalInformation/PersonalInformation";
import MedicalInformation from "../medicalInformation/MedicalInformation";
import History from "../history/History";
import Notes from "../notes/Notes";
import Forms from "../forms/Forms";

const SECTIONS = [
  {
    label: "Personal Information",
    path: "personal-info",
    component: PersonalInformation,
  },
  {
    label: "Medical Information",
    path: "medical-info",
    component: MedicalInformation,
  },
  {
    label: "Forms",
    path: "forms",
    component: Forms,
  },
  {
    label: "History",
    path: "history",
    component: History,
  },
  {
    label: "Notes",
    path: "notes",
    component: Notes,
  },
];

const PatientSummaryItem = ({ label, value }) => (
  <Box
    sx={{
      minWidth: 110,
      display: "flex",
      flexDirection: "column",
      gap: 0.5,
    }}
  >
    <Typography
      fontSize={12}
      color="text.secondary"
      fontWeight={500}
      whiteSpace="nowrap"
    >
      {label}
    </Typography>

    <Typography
      fontSize={14}
      fontWeight={600}
      whiteSpace="nowrap"
    >
      {value || "—"}
    </Typography>
  </Box>
);

export default function SinglePatient() {
  const { srNo, section } = useParams();
  const navigate = useNavigate();

  const [patientRecord, setPatientRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  const activeSectionIndex = SECTIONS.findIndex(
    (item) => item.path === section
  );

  const selectedTab = activeSectionIndex >= 0 ? activeSectionIndex : 0;

  const ActiveSectionComponent = SECTIONS[selectedTab].component;

  useEffect(() => {
    if (activeSectionIndex === -1) {
      navigate(`/patients/${srNo}/personal-info`, { replace: true });
    }
  }, [activeSectionIndex, navigate, srNo]);

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        setLoading(true);

        const response = await PatientService.getPatientById(srNo);

        if (response?.success) {
          setPatientRecord(response.data);
        } else {
          setPatientRecord(null);
        }
      } catch (error) {
        console.error("Error fetching patient:", error);
        setPatientRecord(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPatient();
  }, [srNo]);

  const handleTabChange = (event, newValue) => {
    const selectedSection = SECTIONS[newValue];

    navigate(`/patients/${srNo}/${selectedSection.path}`);
  };

  const handleUpdatePatient = async (payload) => {
    try {
      const response = await PatientService.updatePatient(srNo, payload);

      if (response?.success) {
        setPatientRecord(response.data);
        setEditDialogOpen(false);
      }
    } catch (error) {
      console.error("Error updating patient:", error);
    }
  };

  if (loading) {
    return (
      <Box sx={{ p: 2 }}>
        <Typography>Loading patient details...</Typography>
      </Box>
    );
  }

  if (!patientRecord) {
    return (
      <Box sx={{ p: 2 }}>
        <Typography fontWeight={600} mb={2}>
          Patient not found.
        </Typography>

        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate("/patients")}
        >
          Back to Patients
        </Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        p: 0,
        m: 0,
        width: "100%",
        maxWidth: "100%",
      }}
    >
      <Paper
        variant="outlined"
        sx={{
          borderRadius: 2,
          overflow: "hidden",
          boxShadow: "none",
        }}
      >
        {/* Patient Header */}
        <Box
          sx={{
            px: 2,
            py: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          {/* Back Button, Profile and Patient Information */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              minWidth: 0,
              flex: "1 1 auto",
              flexWrap: "wrap",
            }}
          >
            {/* Back to Patients */}
            <IconButton
              size="small"
              color="inherit"
              onClick={() => navigate("/patients")}
              aria-label="Back to patients"
              sx={{
                flexShrink: 0,
                mr: 0.5,
              }}
            >
              <ArrowBack />
            </IconButton>

            {/* Patient Profile */}
            <AccountCircle
              sx={{
                fontSize: 64,
                color: "primary.main",
                flexShrink: 0,
              }}
            />

            {/* Patient Name and ID */}
            <Box
              sx={{
                minWidth: 130,
                mr: 2,
              }}
            >
              <Typography fontSize={16} fontWeight={500}>
                {patientRecord.patientName}
              </Typography>

              <Typography fontSize={14} color="text.secondary">
                Patient ID: {patientRecord.patientId || patientRecord.srNo}
              </Typography>
            </Box>

            {/* Patient Summary Details */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: { xs: 2, md: 3 },
                flexWrap: "wrap",
                ml: { xs: 0, md: 1 },
              }}
            >
              <PatientSummaryItem
                label="Total Visits"
                value={patientRecord.totalVisits}
              />

              <PatientSummaryItem
                label="Last Visit Date"
                value={patientRecord.lastVisitDate}
              />

              <PatientSummaryItem
                label="Next Appointment"
                value={patientRecord.nextAppointmentDate}
              />
            </Box>
          </Box>

          {/* Edit Patient */}
          <Button
            variant="outlined"
            size="small"
            startIcon={<EditOutlined />}
            onClick={() => setEditDialogOpen(true)}
            sx={{
              textTransform: "none",
              flexShrink: 0,
              ml: "auto",
            }}
          >
            Edit Patient
          </Button>
        </Box>

        <Divider />

        {/* Patient Sections */}
        <Tabs
          value={selectedTab}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          sx={{
            px: 1,
            minHeight: 48,
            "& .MuiTab-root": {
              minHeight: 48,
              textTransform: "none",
              fontWeight: 600,
              fontSize: 14,
              px: 2,
            },
          }}
        >
          {SECTIONS.map((item) => (
            <Tab
              key={item.path}
              label={item.label}
            />
          ))}
        </Tabs>

        <Divider />

        {/* Selected Section Content */}
        <Box sx={{ p: { xs: 1.5, sm: 2, md: 2.5 } }}>
          <ActiveSectionComponent patientRecord={patientRecord} />
        </Box>
      </Paper>

      {/* Edit Patient Dialog */}
      <PatientRegistrationDialog
        open={editDialogOpen}
        onClose={() => setEditDialogOpen(false)}
        patient={patientRecord}
        onSave={handleUpdatePatient}
      />
    </Box>
  );
}
