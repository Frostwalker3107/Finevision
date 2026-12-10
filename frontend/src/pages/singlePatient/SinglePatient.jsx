
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  AccountCircle,
  ArrowBack,
  Phone,
  Email,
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

const PatientInfoItem = ({ icon: Icon, label, value }) => (
  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
    <Icon sx={{ fontSize: 30, color: "primary.main" }} />

    <Box>
      <Typography fontSize={12} color="text.secondary">
        {label}
      </Typography>

      <Typography fontSize={14} fontWeight={600}>
        {value || "—"}
      </Typography>
    </Box>
  </Box>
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

  // Fetch the selected patient's latest available record.
  useEffect(() => {
    let active = true;

    const fetchPatient = async () => {
      try {
        setLoading(true);
        setPageError("");

        const result = await PatientService.getPatientById(srNo);

        if (!result?.success || !result.data) {
          throw new Error(
            result?.message || "Patient not found."
          );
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

  // Update the existing patient.
  const handleUpdatePatient = async (payload) => {
    const result = await PatientService.updatePatient(
      srNo,
      payload
    );

    if (!result?.success || !result.data) {
      throw new Error(
        result?.message || "Unable to update patient."
      );
    }

    setPatientRecord(result.data);
    setEditDialogOpen(false);

    return result;
  };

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
                Patient ID: {patientRecord.srNo}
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
                  sm: "repeat(2,1fr)",
                  md: "repeat(3,1fr)",
                },
                gap: { xs: 2, md: 4 },
              }}
            >
              <PatientInfoItem
                icon={People}
                label="Patient Name"
                value={patientRecord.patientName}
              />

              <PatientInfoItem
                icon={Cake}
                label="Age"
                value={patientRecord.age}
              />

              <PatientInfoItem
                icon={People}
                label="Gender"
                value={patientRecord.gender}
              />

              <PatientInfoItem
                icon={Phone}
                label="Mobile Number"
                value={
                  patientRecord.patientMobile ||
                  patientRecord.mobileNo
                }
              />

              <PatientInfoItem
                icon={Email}
                label="Email Address"
                value={patientRecord.emailId}
              />

              <PatientInfoItem
                icon={Event}
                label="Last Visit Date"
                value={patientRecord.lastVisitDate}
              />

              <PatientInfoItem
                icon={People}
                label="Residential Address"
                value={patientRecord.residentialAddress}
              />

              <PatientInfoItem
                icon={People}
                label="City"
                value={patientRecord.city}
              />

              <PatientInfoItem
                icon={People}
                label="Blood Group"
                value={patientRecord.bloodGroup}
              />
            </Box>
          )}

          {/* Medical Information */}
          {selectedTab === 1 && (
            <Box>
              <Typography fontSize={18} fontWeight={600} mb={3}>
                Medical Information
              </Typography>

              <TableContainer
                component={Paper}
                elevation={0}
                sx={{
                  border: 1,
                  borderColor: "divider",
                  borderRadius: 2,
                }}
              >
                <Table>
                  <TableHead>
                    <TableRow
                      sx={{ backgroundColor: "action.selected" }}
                    >
                      {[
                        "Sr. No.",
                        "Medical Information",
                        "Details",
                        "Date",
                        "Remarks",
                      ].map((heading) => (
                        <TableCell
                          key={heading}
                          sx={{
                            fontWeight: 700,
                            color: "primary.main",
                          }}
                        >
                          {heading}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    <TableRow>
                      <TableCell
                        colSpan={5}
                        align="center"
                        sx={{
                          py: 5,
                          color: "text.secondary",
                        }}
                      >
                        No medical information available for this patient.
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}

          {/* History */}
          {selectedTab === 2 && (
            <Box>
              <Typography fontSize={18} fontWeight={600} mb={3}>
                Visit History
              </Typography>

              <PatientInfoItem
                icon={Event}
                label="Last Visit Date"
                value={patientRecord.lastVisitDate}
              />

              <Typography color="text.secondary" fontSize={13} mt={3}>
                Additional visit history is not available in the current
                patient data.
              </Typography>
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
                      <Box>
                        <Typography>{note.text}</Typography>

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
