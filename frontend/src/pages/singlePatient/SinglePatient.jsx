
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  AccountCircle,
  ArrowBack,
  Cake,
  People,
  Event,
  EditOutlined,
  Add,
  DeleteOutlined,
  Close as CloseIcon,
} from "@mui/icons-material";

import {
  Box,
  Button,
  Divider,
  IconButton,
  Paper,
  Tab,
  Tabs,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import PatientRegistrationDialog from "../patient/components/PatientRegistrationDialog";
import PatientService from "../patient/service/PatientService";

const TABS = [
  "Personal Information",
  "Medical Information",
  "History",
  "Notes",
];

const formatDate = (value) => {
  if (!value) return "—";

  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return date.toLocaleDateString("en-GB");
};

const PatientInfoItem = ({ icon: Icon, label, value }) => (
  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
    <Icon sx={{ fontSize: 30, color: "primary.main" }} />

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

const InfoSection = ({ title, fields }) => (
  <Paper
    variant="outlined"
    sx={{
      borderColor: "divider",
      borderRadius: 2,
      overflow: "hidden",
      height: "100%",
    }}
  >
    <Box
      sx={{
        px: 2,
        py: 1.5,
        backgroundColor: "action.selected",
      }}
    >
      <Typography fontWeight={700} color="primary.main">
        {title}
      </Typography>
    </Box>

    <Divider />

    <TableContainer>
      <Table size="small">
        <TableBody>
          {fields.map((field) => (
            <TableRow key={field.label}>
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
                {field.value || "—"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  </Paper>
);

export default function SinglePatient() {
  const { srNo } = useParams();
  const navigate = useNavigate();

  const [patientRecord, setPatientRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");

  const [selectedTab, setSelectedTab] = useState(0);
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  const [notes, setNotes] = useState([]);
  const [noteDialogOpen, setNoteDialogOpen] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [selectedNote, setSelectedNote] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  // Fetch selected patient
  useEffect(() => {
    let active = true;

    const fetchPatient = async () => {
      try {
        setLoading(true);
        setPageError("");

        const result = await PatientService.getPatientById(srNo);

        if (!result?.success || !result.data) {
          throw new Error(result?.message || "Patient not found.");
        }

        if (active) {
          setPatientRecord(result.data);
        }
      } catch (error) {
        console.error("Unable to fetch patient:", error);

        if (active) {
          setPatientRecord(null);
          setPageError(
            error?.message || "Unable to load patient details."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchPatient();

    return () => {
      active = false;
    };
  }, [srNo]);

  // Update patient
  const handleUpdatePatient = async (payload) => {
    const result = await PatientService.updatePatient(srNo, payload);

    if (!result?.success || !result.data) {
      throw new Error(
        result?.message || "Unable to update patient."
      );
    }

    setPatientRecord(result.data);
    setEditDialogOpen(false);

    return result;
  };

  // Save note
  const handleSaveNote = () => {
    const trimmed = noteText.trim();

    if (!trimmed) return;

    setNotes((previous) => [
      ...previous,
      {
        id: Date.now(),
        text: trimmed,
        createdAt: new Date().toLocaleString(),
      },
    ]);

    setNoteText("");
    setNoteDialogOpen(false);
  };

  // Delete note
  const handleDeleteNote = () => {
    setNotes((previous) =>
      previous.filter((note) => note.id !== selectedNote)
    );

    setSelectedNote(null);
    setDeleteDialogOpen(false);
  };

  if (loading) {
    return <Box sx={{ p: 4 }}>Loading patient...</Box>;
  }

  if (!patientRecord) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography variant="h6">
          {pageError || "Patient not found"}
        </Typography>

        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate("/patients")}
          sx={{ mt: 2 }}
        >
          Back to Patients
        </Button>
      </Box>
    );
  }

  const patientDetails = [
    {
      icon: People,
      label: "Patient Name",
      value: patientRecord.patientName,
    },
    {
      icon: Cake,
      label: "Age",
      value: patientRecord.age,
    },
    {
      icon: People,
      label: "Gender",
      value: patientRecord.gender,
    },
    {
      icon: Event,
      label: "Registration Date",
      value: formatDate(patientRecord.registrationDate),
    },
    {
      icon: People,
      label: "Occupation",
      value: patientRecord.occupation,
    },
    {
      icon: People,
      label: "Patient ID",
      value: patientRecord.patientId || patientRecord.srNo,
    },
  ];

  const medicalSections = [
    {
      title: "Vision",
      fields: [
        {
          label: "Unaided Right Eye",
          value: patientRecord.unaidedRight,
        },
        {
          label: "Unaided Left Eye",
          value: patientRecord.unaidedLeft,
        },
        {
          label: "Aided Right Eye",
          value: patientRecord.aidedRight,
        },
        {
          label: "Aided Left Eye",
          value: patientRecord.aidedLeft,
        },
        {
          label: "Pinhole Right Eye",
          value: patientRecord.pinholeRight,
        },
        {
          label: "Pinhole Left Eye",
          value: patientRecord.pinholeLeft,
        },
      ],
    },
    {
      title: "Previous Glass Prescription",
      fields: [
        {
          label: "Distance Right Eye",
          value: patientRecord.previousDistanceRight,
        },
        {
          label: "Distance Left Eye",
          value: patientRecord.previousDistanceLeft,
        },
        {
          label: "Near Right Eye",
          value: patientRecord.previousNearRight,
        },
        {
          label: "Near Left Eye",
          value: patientRecord.previousNearLeft,
        },
        {
          label: "Type of Glass",
          value: patientRecord.typeOfGlass,
        },
      ],
    },
    {
      title: "Cover Test",
      fields: [
        {
          label: "Distance",
          value: patientRecord.coverTestDistance,
        },
        {
          label: "Near",
          value: patientRecord.coverTestNear,
        },
      ],
    },
    {
      title: "AR Reading",
      fields: [
        {
          label: "Right Eye",
          value: patientRecord.arRightEye,
        },
        {
          label: "Left Eye",
          value: patientRecord.arLeftEye,
        },
        {
          label: "IPD",
          value: patientRecord.ipd,
        },
      ],
    },
    {
      title: "Keratometry",
      fields: [
        {
          label: "K1 Right Eye",
          value: patientRecord.keratometryK1Right,
        },
        {
          label: "K1 Left Eye",
          value: patientRecord.keratometryK1Left,
        },
        {
          label: "K2 Right Eye",
          value: patientRecord.keratometryK2Right,
        },
        {
          label: "K2 Left Eye",
          value: patientRecord.keratometryK2Left,
        },
      ],
    },
    {
      title: "Slit Lamp Examination",
      fields: [
        {
          label: "Right Eye",
          value: patientRecord.slitLampRightEye,
        },
        {
          label: "Left Eye",
          value: patientRecord.slitLampLeftEye,
        },
      ],
    },
    {
      title: "Subjective Refraction",
      fields: [
        {
          label: "Distance Right Eye",
          value: patientRecord.subjectiveDistanceRight,
        },
        {
          label: "Distance Left Eye",
          value: patientRecord.subjectiveDistanceLeft,
        },
        {
          label: "Near Right Eye",
          value: patientRecord.subjectiveNearRight,
        },
        {
          label: "Near Left Eye",
          value: patientRecord.subjectiveNearLeft,
        },
      ],
    },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        p: { xs: 2, sm: 3, md: 4 },
        width: "100%",
        minWidth: 0,
      }}
    >
      {/* Back Button */}
      <Box>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate("/patients")}
          sx={{
            color: "primary.main",
            textTransform: "none",
          }}
        >
          Back to Patients
        </Button>
      </Box>

      <Paper
        elevation={0}
        sx={{
          border: 1,
          borderColor: "divider",
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        {/* Patient Header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            p: 3,
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              minWidth: 0,
            }}
          >
            <AccountCircle
              sx={{
                fontSize: 60,
                color: "primary.main",
                flexShrink: 0,
              }}
            />

            <Box>
              <Typography
                fontSize={27}
                fontWeight={700}
                color="primary.main"
              >
                {patientRecord.patientName}
              </Typography>

              <Typography fontSize={13} color="text.secondary">
                Patient ID: {patientRecord.patientId || patientRecord.srNo}
              </Typography>
            </Box>
          </Box>

          <Button
            variant="outlined"
            startIcon={<EditOutlined />}
            onClick={() => setEditDialogOpen(true)}
            sx={{
              color: "primary.main",
              borderColor: "primary.main",
              textTransform: "none",
            }}
          >
            Edit Patient
          </Button>
        </Box>

        <Divider />

        {/* Patient Tabs */}
        <Tabs
          value={selectedTab}
          onChange={(_, value) => setSelectedTab(value)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            px: 2,
            "& .MuiTab-root": {
              textTransform: "none",
              fontSize: 15,
              color: "primary.main",
              minHeight: 55,
            },
            "& .Mui-selected": {
              color: "primary.main",
            },
            "& .MuiTabs-indicator": {
              backgroundColor: "primary.main",
              height: 3,
            },
          }}
        >
          {TABS.map((tab) => (
            <Tab key={tab} label={tab} />
          ))}
        </Tabs>

        <Divider />

        <Box sx={{ p: { xs: 2, md: 4 } }}>
          {/* Personal Information */}
          {selectedTab === 0 && (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2,minmax(0,1fr))",
                  md: "repeat(3,minmax(0,1fr))",
                },
                gap: { xs: 2, md: 4 },
              }}
            >
              {patientDetails.map((item) => (
                <PatientInfoItem
                  key={item.label}
                  icon={item.icon}
                  label={item.label}
                  value={item.value}
                />
              ))}
            </Box>
          )}

          {/* Medical Information */}
          {selectedTab === 1 && (
            <Box>
              <Typography fontSize={18} fontWeight={600} mb={3}>
                Clinical Examination
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    md: "repeat(2,minmax(0,1fr))",
                  },
                  gap: 2,
                }}
              >
                {medicalSections.map((section) => (
                  <InfoSection
                    key={section.title}
                    title={section.title}
                    fields={section.fields}
                  />
                ))}
              </Box>
            </Box>
          )}

          {/* History */}
          {selectedTab === 2 && (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "repeat(2,minmax(0,1fr))",
                },
                gap: 2,
              }}
            >
              <Paper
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
                  Chief Complaints
                </Typography>

                <Typography
                  fontSize={14}
                  sx={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}
                >
                  {patientRecord.chiefComplaints || "No chief complaints recorded."}
                </Typography>
              </Paper>

              <Paper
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
                  Patient History
                </Typography>

                <Typography
                  fontSize={14}
                  sx={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}
                >
                  {patientRecord.history || "No patient history recorded."}
                </Typography>
              </Paper>
            </Box>
          )}

          {/* Notes */}
          {selectedTab === 3 && (
            <Box>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 3,
                  gap: 2,
                  flexWrap: "wrap",
                }}
              >
                <Typography fontSize={18} fontWeight={600}>
                  Patient Notes
                </Typography>

                <Button
                  variant="contained"
                  startIcon={<Add />}
                  onClick={() => setNoteDialogOpen(true)}
                >
                  Add Note
                </Button>
              </Box>

              {notes.length === 0 ? (
                <Typography color="text.secondary">
                  No notes added for this patient.
                </Typography>
              ) : (
                notes.map((note) => (
                  <Paper
                    key={note.id}
                    variant="outlined"
                    sx={{
                      p: 2,
                      mb: 1.5,
                      borderColor: "divider",
                      bgcolor: "background.paper",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 2,
                      }}
                    >
                      <Box sx={{ minWidth: 0 }}>
                        <Typography sx={{ whiteSpace: "pre-wrap" }}>
                          {note.text}
                        </Typography>

                        <Typography
                          variant="caption"
                          color="text.secondary"
                        >
                          {note.createdAt}
                        </Typography>
                      </Box>

                      <IconButton
                        color="error"
                        onClick={() => {
                          setSelectedNote(note.id);
                          setDeleteDialogOpen(true);
                        }}
                      >
                        <DeleteOutlined />
                      </IconButton>
                    </Box>
                  </Paper>
                ))
              )}
            </Box>
          )}
        </Box>
      </Paper>

      {/* Edit Patient Dialog */}
      <PatientRegistrationDialog
        open={editDialogOpen}
        mode="edit"
        patient={patientRecord}
        onClose={() => setEditDialogOpen(false)}
        onSave={handleUpdatePatient}
      />

      {/* Add Note Dialog */}
      <Dialog
        open={noteDialogOpen}
        onClose={() => setNoteDialogOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          Add Patient Note

          <IconButton onClick={() => setNoteDialogOpen(false)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            multiline
            minRows={4}
            label="Note"
            value={noteText}
            onChange={(event) => setNoteText(event.target.value)}
            sx={{ mt: 1 }}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setNoteDialogOpen(false)}>
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSaveNote}
            disabled={!noteText.trim()}
          >
            Save Note
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Note Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>Delete Note</DialogTitle>

        <DialogContent>
          <Typography>
            Are you sure you want to delete this note?
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>
            Cancel
          </Button>

          <Button
            color="error"
            variant="contained"
            onClick={handleDeleteNote}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
