
import React, { useState } from "react";
import {
  Box,
  Button,
  Paper,
  Typography,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";
import { Add, DeleteOutlined, Close } from "@mui/icons-material";

export default function Notes({ patient }) {
  const [notes, setNotes] = useState([]);
  const [noteText, setNoteText] = useState("");
  const [noteDialogOpen, setNoteDialogOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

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

  return (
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
        <Typography fontSize={18} fontWeight={700}>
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
              <Box minWidth={0}>
                <Typography sx={{ whiteSpace: "pre-wrap" }}>
                  {note.text}
                </Typography>

                <Typography variant="caption" color="text.secondary">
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
            <Close />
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
