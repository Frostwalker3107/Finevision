
import React, { useState } from "react";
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
} from "@mui/icons-material";

import {
    Box,
    Button,
    Divider,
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

import { patientData } from "../../data/PatientData";

const NAVY = "#222151";
const BLUE = "#5cadd6";

const TABS = [
    { label: "Personal Information", section: "personal-info" },
    { label: "Medical Information", section: "medical-info" },
    { label: "History", section: "history" },
    { label: "Notes", section: "notes" },
];

const PatientInfoItem = ({ icon: Icon, label, value }) => (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <Icon sx={{ fontSize: 32, color: NAVY }} />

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

const SinglePatient = () => {
    const { srNo, section } = useParams();
    const navigate = useNavigate();

    const [noteDialogOpen, setNoteDialogOpen] = useState(false);
    const [noteText, setNoteText] = useState("");
    const [notes, setNotes] = useState([]);

    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedNote, setSelectedNote] = useState(null);

    const patient = patientData.find(
        (item) => String(item.srNo) === String(srNo)
    );

    const activeTab = TABS.findIndex(
        (tab) => tab.section === section
    );

    const selectedTab = activeTab === -1 ? 0 : activeTab;

    const handleTabChange = (_, newValue) => {
        navigate(`/patients/${srNo}/${TABS[newValue].section}`);
    };

    const handleSaveNote = () => {
        const trimmedNote = noteText.trim();

        if (!trimmedNote) return;

        setNotes((previousNotes) => [
            ...previousNotes,
            {
                id: Date.now(),
                text: trimmedNote,
                createdAt: new Date().toLocaleString(),
            },
        ]);

        setNoteText("");
        setNoteDialogOpen(false);
    };

    const handleDeleteNote = () => {
        if (selectedNote === null) return;

        setNotes((previousNotes) =>
            previousNotes.filter((note) => note.id !== selectedNote)
        );

        setSelectedNote(null);
        setDeleteDialogOpen(false);
    };

    const handleCloseDeleteDialog = () => {
        setSelectedNote(null);
        setDeleteDialogOpen(false);
    };

    if (!patient) {
        return (
            <Box sx={{ p: 4 }}>
                <Typography variant="h6">
                    Patient not found
                </Typography>

                <Button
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
                p: { xs: 2, md: 3 },
            }}
        >
            {/* Back Button */}
            <Box>
                <Button
                    startIcon={<ArrowBack />}
                    onClick={() => navigate("/patients")}
                    sx={{
                        color: NAVY,
                        textTransform: "none",
                    }}
                >
                    Back to Patients
                </Button>
            </Box>

            {/* Patient Header */}
            <Paper
                elevation={0}
                sx={{
                    border: "1px solid #D3D3D3",
                    borderRadius: "10px",
                    overflow: "hidden",
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        p: 3,
                        gap: 2,
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                        }}
                    >
                        <AccountCircle
                            sx={{ fontSize: 60, color: NAVY }}
                        />

                        <Box>
                            <Typography
                                fontSize={27}
                                fontWeight={700}
                                color={NAVY}
                            >
                                {patient.patientName}
                            </Typography>

                            <Typography fontSize={13} color="text.secondary">
                                Patient ID: {patient.srNo}
                            </Typography>
                        </Box>
                    </Box>

                    <Button
                        variant="outlined"
                        startIcon={<EditOutlined />}
                        onClick={() =>
                            navigate(`/patients/${patient.srNo}/edit`)
                        }
                        sx={{
                            color: NAVY,
                            borderColor: BLUE,
                            textTransform: "none",
                        }}
                    >
                        Edit Patient
                    </Button>
                </Box>

                <Divider />

                {/* Patient Categories */}
                <Tabs
                    value={selectedTab}
                    onChange={handleTabChange}
                    variant="scrollable"
                    scrollButtons="auto"
                    sx={{
                        px: 2,
                        "& .MuiTab-root": {
                            textTransform: "none",
                            fontSize: 15,
                            color: NAVY,
                            minHeight: 55,
                        },
                        "& .Mui-selected": {
                            color: `${BLUE} !important`,
                        },
                        "& .MuiTabs-indicator": {
                            backgroundColor: BLUE,
                            height: 3,
                        },
                    }}
                >
                    {TABS.map((tab) => (
                        <Tab key={tab.section} label={tab.label} />
                    ))}
                </Tabs>

                <Divider />

                {/* Tab Content */}
                <Box sx={{ p: { xs: 2, md: 4 } }}>
                    {/* Personal Information */}
                    {selectedTab === 0 && (
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: {
                                    xs: "1fr",
                                    sm: "repeat(2, 1fr)",
                                    md: "repeat(3, 1fr)",
                                },
                                gap: 4,
                            }}
                        >
                            <PatientInfoItem
                                icon={People}
                                label="Patient Name"
                                value={patient.patientName}
                            />

                            <PatientInfoItem
                                icon={Cake}
                                label="Age"
                                value={patient.age}
                            />

                            <PatientInfoItem
                                icon={People}
                                label="Gender"
                                value={patient.gender}
                            />

                            <PatientInfoItem
                                icon={Phone}
                                label="Mobile Number"
                                value={patient.mobileNo}
                            />

                            <PatientInfoItem
                                icon={Email}
                                label="Email Address"
                                value={patient.emailId}
                            />

                            <PatientInfoItem
                                icon={Event}
                                label="Last Visit Date"
                                value={patient.lastVisitDate}
                            />
                        </Box>
                    )}

                    {/* Medical Information */}
                    {selectedTab === 1 && (
                        <Box>
                            <Typography
                                fontSize={18}
                                fontWeight={600}
                                mb={3}
                            >
                                Medical Information
                            </Typography>

                            <TableContainer
                                component={Paper}
                                elevation={0}
                                sx={{
                                    border: "1px solid #D3D3D3",
                                    borderRadius: 2,
                                    overflowX: "auto",
                                }}
                            >
                                <Table>
                                    <TableHead>
                                        <TableRow
                                            sx={{
                                                backgroundColor: "#F5F5FA",
                                            }}
                                        >
                                            <TableCell
                                                sx={{
                                                    fontWeight: 700,
                                                    color: NAVY,
                                                    whiteSpace: "nowrap",
                                                }}
                                            >
                                                Sr. No.
                                            </TableCell>

                                            <TableCell
                                                sx={{
                                                    fontWeight: 700,
                                                    color: NAVY,
                                                    whiteSpace: "nowrap",
                                                }}
                                            >
                                                Medical Information
                                            </TableCell>

                                            <TableCell
                                                sx={{
                                                    fontWeight: 700,
                                                    color: NAVY,
                                                    whiteSpace: "nowrap",
                                                }}
                                            >
                                                Details
                                            </TableCell>

                                            <TableCell
                                                sx={{
                                                    fontWeight: 700,
                                                    color: NAVY,
                                                    whiteSpace: "nowrap",
                                                }}
                                            >
                                                Date
                                            </TableCell>

                                            <TableCell
                                                sx={{
                                                    fontWeight: 700,
                                                    color: NAVY,
                                                    whiteSpace: "nowrap",
                                                }}
                                            >
                                                Remarks
                                            </TableCell>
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
                                                    fontSize: 13,
                                                }}
                                            >
                                                No medical information
                                                available for this patient.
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
                            <Typography
                                fontSize={18}
                                fontWeight={600}
                                mb={3}
                            >
                                Visit History
                            </Typography>

                            <PatientInfoItem
                                icon={Event}
                                label="Last Visit Date"
                                value={patient.lastVisitDate}
                            />

                            <Typography
                                color="text.secondary"
                                fontSize={13}
                                mt={3}
                            >
                                Additional visit history is not available
                                in the current patient data.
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
                                <Typography
                                    fontSize={18}
                                    fontWeight={600}
                                >
                                    Patient Notes
                                </Typography>

                                <Button
                                    variant="contained"
                                    startIcon={<Add />}
                                    onClick={() => setNoteDialogOpen(true)}
                                    sx={{
                                        backgroundColor: NAVY,
                                        textTransform: "none",
                                        "&:hover": {
                                            backgroundColor: "#37356f",
                                        },
                                    }}
                                >
                                    Create Note
                                </Button>
                            </Box>

                            {notes.length === 0 ? (
                                <Typography
                                    color="text.secondary"
                                    fontSize={13}
                                >
                                    No notes available for this patient.
                                </Typography>
                            ) : (
                                <Box
                                    sx={{
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: 2,
                                    }}
                                >
                                    {notes.map((note) => (
                                        <Paper
                                            key={note.id}
                                            elevation={0}
                                            sx={{
                                                p: 2,
                                                border: "1px solid #D3D3D3",
                                                borderRadius: 2,
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    justifyContent: "space-between",
                                                    alignItems: "flex-start",
                                                    gap: 2,
                                                }}
                                            >
                                                <Box sx={{ flex: 1 }}>
                                                    <Typography fontSize={14}>
                                                        {note.text}
                                                    </Typography>

                                                    <Typography
                                                        fontSize={11}
                                                        color="text.secondary"
                                                        mt={1}
                                                    >
                                                        {note.createdAt}
                                                    </Typography>
                                                </Box>

                                                <Button
                                                    color="error"
                                                    size="small"
                                                    startIcon={<DeleteOutlined />}
                                                    onClick={() => {
                                                        setSelectedNote(note.id);
                                                        setDeleteDialogOpen(true);
                                                    }}
                                                    sx={{
                                                        textTransform: "none",
                                                        flexShrink: 0,
                                                    }}
                                                >
                                                    Delete
                                                </Button>
                                            </Box>
                                        </Paper>
                                    ))}
                                </Box>
                            )}
                        </Box>
                    )}
                </Box>
            </Paper>

            {/* Create Note Dialog */}
            <Dialog
                open={noteDialogOpen}
                onClose={() => setNoteDialogOpen(false)}
                fullWidth
                maxWidth="sm"
            >
                <DialogTitle
                    sx={{
                        color: NAVY,
                        fontWeight: 700,
                    }}
                >
                    Create Patient Note
                </DialogTitle>

                <DialogContent>
                    <TextField
                        autoFocus
                        fullWidth
                        multiline
                        minRows={4}
                        maxRows={8}
                        label="Note"
                        placeholder="Enter patient note..."
                        value={noteText}
                        onChange={(event) => setNoteText(event.target.value)}
                        sx={{ mt: 1 }}
                    />
                </DialogContent>

                <DialogActions sx={{ p: 2 }}>
                    <Button
                        onClick={() => {
                            setNoteDialogOpen(false);
                            setNoteText("");
                        }}
                        sx={{
                            color: NAVY,
                            textTransform: "none",
                        }}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="contained"
                        onClick={handleSaveNote}
                        disabled={!noteText.trim()}
                        sx={{
                            backgroundColor: NAVY,
                            textTransform: "none",
                            "&:hover": {
                                backgroundColor: "#37356f",
                            },
                        }}
                    >
                        Save Note
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Delete Note Confirmation Dialog */}
            <Dialog
                open={deleteDialogOpen}
                onClose={handleCloseDeleteDialog}
                fullWidth
                maxWidth="xs"
            >
                <DialogTitle
                    sx={{
                        color: NAVY,
                        fontWeight: 700,
                    }}
                >
                    Delete Note?
                </DialogTitle>

                <DialogContent>
                    <Typography fontSize={14} color="text.secondary">
                        Are you sure you want to delete this note?
                        This action cannot be undone.
                    </Typography>
                </DialogContent>

                <DialogActions sx={{ p: 2 }}>
                    <Button
                        onClick={handleCloseDeleteDialog}
                        sx={{
                            color: NAVY,
                            textTransform: "none",
                        }}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="contained"
                        color="error"
                        onClick={handleDeleteNote}
                        sx={{
                            textTransform: "none",
                        }}
                    >
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default SinglePatient;
