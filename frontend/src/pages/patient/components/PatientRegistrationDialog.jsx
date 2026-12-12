import React, { useEffect, useState } from "react";

import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
  MenuItem,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import { useTheme } from "@mui/material/styles";

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

import { format, isValid, parse, parseISO } from "date-fns";

import { alertToast } from "../../../components/common/toast/alertToast";
import { APP_CONFIG } from "../../../config/appConfig";

import AppLogo from "../../../assets/eye-transparent-background.svg";

import {
  INITIAL_REGISTRATION,
  REQUIRED_REGISTRATION_FIELDS,
} from "../constants/PatientConstants";

// Parse supported patient date formats
const parsePatientDate = (value) => {
  if (!value) return null;

  if (value instanceof Date) {
    return isValid(value) ? value : null;
  }

  const raw = String(value).trim();

  for (const pattern of ["dd/MM/yyyy", "dd-MM-yyyy", "yyyy-MM-dd"]) {
    const parsed = parse(raw, pattern, new Date());

    if (isValid(parsed)) return parsed;
  }

  const iso = parseISO(raw);

  return isValid(iso) ? iso : null;
};

// Format date for saving
const formatPatientDate = (value) => {
  if (!value) return "";

  const date = parsePatientDate(value);

  return date ? format(date, "dd/MM/yyyy") : "";
};

// Get initial form values
const getInitialValues = (patient) => {
  if (!patient) {
    return { ...INITIAL_REGISTRATION };
  }

  return {
    ...INITIAL_REGISTRATION,
    ...patient,
    patientId: patient.patientId || patient.srNo || "",
    registrationDate: parsePatientDate(patient.registrationDate),
  };
};

// Check whether a field is mandatory
const isRequiredField = (field) => REQUIRED_REGISTRATION_FIELDS.includes(field);

// Reusable form field
const Field = ({
  field,
  label,
  value,
  onChange,
  multiline = false,
  rows = 1,
  type = "text",
  options,
}) => {
  const theme = useTheme();

  const required = field ? isRequiredField(field) : false;

  return (
    <TextField
      fullWidth
      size="small"
      variant="outlined"
      label={label}
      required={required}
      value={value ?? ""}
      type={type}
      multiline={multiline}
      minRows={multiline ? rows : undefined}
      select={Boolean(options)}
      onChange={(event) => onChange(event.target.value)}
      inputProps={type === "number" ? { min: 0, max: 150 } : undefined}
      sx={{
        minWidth: 0,
        "& .MuiInputBase-root": {
          fontSize: 13,
          backgroundColor: theme.palette.background.paper,
        },
        "& .MuiInputLabel-root": {
          fontSize: 13,
        },
      }}
    >
      {options?.map((option) => (
        <MenuItem key={option.value || option} value={option.value || option}>
          {option.label || option}
        </MenuItem>
      ))}
    </TextField>
  );
};

// Section heading
const SectionTitle = ({ children }) => {
  const theme = useTheme();

  return (
    <Typography
      sx={{
        fontSize: 15,
        fontWeight: 800,
        color: theme.palette.primary.main,
        mb: 1,
      }}
    >
      {children}
    </Typography>
  );
};

// Reusable clinical record table
const RecordTable = ({ columns, rows, values, onChange }) => {
  const theme = useTheme();

  const cellSx = {
    border: `1px solid ${theme.palette.divider}`,
    padding: "6px",
    fontSize: 12,
    textAlign: "center",
    minWidth: 0,
  };

  return (
    <Table
      size="small"
      sx={{
        borderCollapse: "collapse",
        tableLayout: "fixed",
        width: "100%",
      }}
    >
      <TableHead>
        <TableRow>
          {columns.map((column) => (
            <TableCell
              key={column.label}
              sx={{
                ...cellSx,
                fontWeight: 700,
                backgroundColor: theme.palette.action.hover,
              }}
            >
              {column.label}
            </TableCell>
          ))}
        </TableRow>
      </TableHead>

      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.label}>
            <TableCell
              sx={{
                ...cellSx,
                fontWeight: 600,
                textAlign: "left",
                width: "30%",
              }}
            >
              {row.label}
            </TableCell>

            {row.fields.map((field) => (
              <TableCell key={field} sx={cellSx}>
                <TextField
                  fullWidth
                  variant="standard"
                  size="small"
                  required={isRequiredField(field)}
                  value={values[field] ?? ""}
                  onChange={(event) => onChange(field, event.target.value)}
                  inputProps={{
                    "aria-label": `${row.label} ${field}`,
                    style: {
                      fontSize: 12,
                      textAlign: "center",
                      padding: "3px",
                    },
                  }}
                />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default function PatientRegistrationDialog({
  open,
  mode = "create",
  patient = null,
  onClose,
  onSave,
}) {
  const theme = useTheme();

  const [values, setValues] = useState(getInitialValues(patient));
  const [saving, setSaving] = useState(false);

  // Reset form whenever the dialog opens
  useEffect(() => {
    if (open) {
      setValues(getInitialValues(patient));
    }
  }, [open, patient, mode]);

  // Update form field
  const change = (field, value) => {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // Validate all mandatory fields
  const validate = () => {
    const hasEmptyFields = REQUIRED_REGISTRATION_FIELDS.some((field) => {
      const value = values[field];

      if (value === null || value === undefined) {
        return true;
      }

      if (typeof value === "string" && !value.trim()) {
        return true;
      }

      if (field === "registrationDate") {
        return !isValid(parsePatientDate(value));
      }

      return false;
    });

    if (hasEmptyFields) {
      alertToast.error("Fill all the details");
      return false;
    }

    // Validate age
    const age = Number(values.age);

    if (!Number.isInteger(age) || age < 0 || age > 150) {
      alertToast.error("Enter a valid age");
      return false;
    }

    return true;
  };

  // Submit patient record
  const submit = async () => {
    if (saving || !validate()) return;

    try {
      setSaving(true);

      const payload = {
        ...(patient?.srNo ? { srNo: patient.srNo } : {}),

        patientId: values.patientId.trim(),
        patientName: values.patientName.trim(),
        registrationDate: formatPatientDate(values.registrationDate),
        age: String(values.age),
        gender: values.gender,
        occupation: values.occupation,
        chiefComplaints: values.chiefComplaints,
        history: values.history,

        // Vision
        unaidedRight: values.unaidedRight,
        unaidedLeft: values.unaidedLeft,
        aidedRight: values.aidedRight,
        aidedLeft: values.aidedLeft,
        pinholeRight: values.pinholeRight,
        pinholeLeft: values.pinholeLeft,

        // Previous Glass Prescription
        previousDistanceRight: values.previousDistanceRight,
        previousDistanceLeft: values.previousDistanceLeft,
        previousNearRight: values.previousNearRight,
        previousNearLeft: values.previousNearLeft,
        typeOfGlass: values.typeOfGlass,

        // Cover Test
        coverTestDistance: values.coverTestDistance,
        coverTestNear: values.coverTestNear,

        // AR Reading
        arRightEye: values.arRightEye,
        arLeftEye: values.arLeftEye,
        ipd: values.ipd,

        // Keratometry
        keratometryK1Right: values.keratometryK1Right,
        keratometryK1Left: values.keratometryK1Left,
        keratometryK2Right: values.keratometryK2Right,
        keratometryK2Left: values.keratometryK2Left,

        // Slit Lamp Examination
        slitLampRightEye: values.slitLampRightEye,
        slitLampLeftEye: values.slitLampLeftEye,

        // Subjective Refraction
        subjectiveDistanceRight: values.subjectiveDistanceRight,
        subjectiveDistanceLeft: values.subjectiveDistanceLeft,
        subjectiveNearRight: values.subjectiveNearRight,
        subjectiveNearLeft: values.subjectiveNearLeft,
      };

      const result = await onSave(payload);

      if (result?.success === false) {
        throw new Error(result.message || "Unable to save patient.");
      }

      alertToast.success(
        mode === "edit"
          ? "Patient record updated successfully"
          : "Patient registered successfully",
      );

      onClose();
    } catch (error) {
      alertToast.error(
        error?.message || "Unable to save patient. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const eyeColumns = [
    { label: "" },
    { label: "Right Eye" },
    { label: "Left Eye" },
  ];

  const visionRows = [
    { label: "Unaided", fields: ["unaidedRight", "unaidedLeft"] },
    { label: "Aided", fields: ["aidedRight", "aidedLeft"] },
    { label: "Pinhole", fields: ["pinholeRight", "pinholeLeft"] },
  ];

  const previousPrescriptionRows = [
    {
      label: "Distance",
      fields: ["previousDistanceRight", "previousDistanceLeft"],
    },
    {
      label: "Near",
      fields: ["previousNearRight", "previousNearLeft"],
    },
  ];

  const keratometryRows = [
    { label: "K1", fields: ["keratometryK1Right", "keratometryK1Left"] },
    { label: "K2", fields: ["keratometryK2Right", "keratometryK2Left"] },
  ];

  const subjectiveRefractionRows = [
    {
      label: "Distance",
      fields: ["subjectiveDistanceRight", "subjectiveDistanceLeft"],
    },
    {
      label: "Near",
      fields: ["subjectiveNearRight", "subjectiveNearLeft"],
    },
  ];

  // Reusable two-column layout
  const twoColumnStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "16px",
    width: "100%",
    alignItems: "start",
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Dialog
        open={open}
        onClose={saving ? undefined : onClose}
        fullWidth
        maxWidth="lg"
        PaperProps={{
          sx: {
            borderRadius: 1,
            maxHeight: "95vh",
            width: "100%",
          },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            py: 1.5,
            color: theme.palette.primary.main,
          }}
        >
          <Typography fontWeight={800} fontSize={18}>
            {mode === "edit" ? "EDIT PATIENT RECORD" : "NEW PATIENT RECORD"}
          </Typography>

          <IconButton onClick={onClose} disabled={saving}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent
          dividers
          sx={{ backgroundColor: theme.palette.background.default }}
        >
          <Paper
            elevation={0}
            sx={{
              border: `2px solid ${theme.palette.primary.main}`,
              p: { xs: 1.5, md: 2.5 },
              backgroundColor: theme.palette.background.paper,
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {/* Record Sheet Header */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "1fr 1fr",
                },
                gap: 2,
                alignItems: "stretch",
                minHeight: 110,
                pb: 1.5,
              }}
            >
              {/* Left: FineVision Logo and Branding */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  justifyContent: "center",
                }}
              >
                <Box
                  component="img"
                  src={AppLogo}
                  alt={`${APP_CONFIG.app.name} Logo`}
                  sx={{
                    width: 100,
                    height: 65,
                    objectFit: "contain",
                    objectPosition: "left center",
                  }}
                />

                <Typography
                  sx={{
                    fontSize: 20,
                    fontWeight: 900,
                    letterSpacing: 5,
                    lineHeight: 1,
                    color: theme.palette.primary.main,
                  }}
                >
                  FINEVISION
                </Typography>

                <Typography
                  sx={{
                    fontSize: 9,
                    fontWeight: 600,
                    color: theme.palette.text.secondary,
                    lineHeight: 1.2,
                  }}
                >
                  OPTOMETRY AND CONTACT LENS CLINIC
                </Typography>
              </Box>

              {/* Right: ID and Doctor Details */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: { xs: "flex-start", sm: "flex-end" },
                  justifyContent: "space-between",
                  minHeight: 110,
                }}
              >
                <Box sx={{ width: { xs: "100%", sm: 230 } }}>
                  <Field
                    label="ID No."
                    value={values.patientId}
                    onChange={(value) => change("patientId", value)}
                  />
                </Box>

                {/* Doctor details at bottom right */}
                <Box sx={{ textAlign: "right", mt: 2 }}>
                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: theme.palette.text.primary,
                      lineHeight: 1.3,
                    }}
                  >
                    Mrs. Nivedita Dabir
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: theme.palette.text.primary,
                      lineHeight: 1.3,
                    }}
                  >
                    M. Optom
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Divider
              sx={{
                borderColor: theme.palette.primary.main,
                borderBottomWidth: 2,
              }}
            />

            <Typography
              textAlign="center"
              sx={{
                py: 1.2,
                fontSize: 18,
                fontWeight: 900,
                letterSpacing: 5,
                color: theme.palette.primary.main,
              }}
            >
              RECORD SHEET
            </Typography>

            <Divider sx={{ mb: 2 }} />

            {/* Patient Details */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "2.4fr 1.8fr 1.2fr 1fr 2.4fr",
                },
                gap: 1.5,
                mb: 2,
                alignItems: "start",
              }}
            >
              <Field
                field="patientName"
                label="Name"
                value={values.patientName}
                onChange={(value) => change("patientName", value)}
              />

              <DatePicker
                label="Date"
                value={values.registrationDate}
                onChange={(value) => change("registrationDate", value)}
                format="dd/MM/yyyy"
                slotProps={{
                  textField: {
                    fullWidth: true,
                    size: "small",
                    required: isRequiredField("registrationDate"),
                  },
                }}
              />

              <Field
                field="age"
                label="Age"
                value={values.age}
                onChange={(value) => change("age", value)}
                type="number"
              />

              <Field
                field="gender"
                label="Sex"
                value={values.gender}
                onChange={(value) => change("gender", value)}
                options={["Male", "Female", "Other"]}
              />

              <Field
                field="occupation"
                label="Occupation"
                value={values.occupation}
                onChange={(value) => change("occupation", value)}
              />
            </Box>

            {/* Chief Complaints and History */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, minmax(0, 1fr))",
                },
                gap: 1.5,
                mb: 2,
              }}
            >
              <Field
                label="Complaints"
                value={values.chiefComplaints}
                onChange={(value) => change("chiefComplaints", value)}
                multiline
                rows={2}
              />

              <Field
                label="History"
                value={values.history}
                onChange={(value) => change("history", value)}
                multiline
                rows={2}
              />
            </Box>

            {/* Vision and Previous Glass Prescription */}
            <Box
              sx={{
                ...twoColumnStyle,
                mb: 2,
                "@media (max-width: 700px)": {
                  gridTemplateColumns: "minmax(0, 1fr)",
                },
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <SectionTitle>Vision</SectionTitle>

                <RecordTable
                  columns={eyeColumns}
                  rows={visionRows}
                  values={values}
                  onChange={change}
                />
              </Box>

              <Box sx={{ minWidth: 0 }}>
                <SectionTitle>Previous Glass Prescription</SectionTitle>

                <RecordTable
                  columns={eyeColumns}
                  rows={previousPrescriptionRows}
                  values={values}
                  onChange={change}
                />

                <Box sx={{ mt: 1 }}>
                  <Field
                    field="typeOfGlass"
                    label="Type of Glass"
                    value={values.typeOfGlass}
                    onChange={(value) => change("typeOfGlass", value)}
                  />
                </Box>
              </Box>
            </Box>

            {/* Cover Test and AR Reading */}
            <Box
              sx={{
                ...twoColumnStyle,
                mb: 2,
                "@media (max-width: 700px)": {
                  gridTemplateColumns: "minmax(0, 1fr)",
                },
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <SectionTitle>Cover Test</SectionTitle>

                <RecordTable
                  columns={[{ label: "Test" }, { label: "Findings" }]}
                  rows={[
                    { label: "Distance", fields: ["coverTestDistance"] },
                    { label: "Near", fields: ["coverTestNear"] },
                  ]}
                  values={values}
                  onChange={change}
                />
              </Box>

              <Box sx={{ minWidth: 0 }}>
                <SectionTitle>AR Reading</SectionTitle>

                <RecordTable
                  columns={[{ label: "Test" }, { label: "Reading" }]}
                  rows={[
                    { label: "Right Eye", fields: ["arRightEye"] },
                    { label: "Left Eye", fields: ["arLeftEye"] },
                    { label: "IPD", fields: ["ipd"] },
                  ]}
                  values={values}
                  onChange={change}
                />
              </Box>
            </Box>

            {/* Keratometry and Slit Lamp */}
            <Box
              sx={{
                ...twoColumnStyle,
                mb: 2,
                "@media (max-width: 700px)": {
                  gridTemplateColumns: "minmax(0, 1fr)",
                },
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <SectionTitle>Keratometry</SectionTitle>

                <RecordTable
                  columns={eyeColumns}
                  rows={keratometryRows}
                  values={values}
                  onChange={change}
                />
              </Box>

              <Box sx={{ minWidth: 0 }}>
                <SectionTitle>Slit Lamp Examination</SectionTitle>

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 1.5,
                  }}
                >
                  <Field
                    field="slitLampRightEye"
                    label="R.E."
                    value={values.slitLampRightEye}
                    onChange={(value) => change("slitLampRightEye", value)}
                  />

                  <Field
                    field="slitLampLeftEye"
                    label="L.E."
                    value={values.slitLampLeftEye}
                    onChange={(value) => change("slitLampLeftEye", value)}
                  />
                </Box>
              </Box>
            </Box>

            {/* Subjective Refraction */}
            <Box sx={{ width: "100%", mb: 1 }}>
              <SectionTitle>Subjective Refraction</SectionTitle>

              <RecordTable
                columns={eyeColumns}
                rows={subjectiveRefractionRows}
                values={values}
                onChange={change}
              />
            </Box>
          </Paper>
        </DialogContent>

        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={onClose} disabled={saving} color="inherit">
            Cancel
          </Button>

          <Button variant="contained" onClick={submit} disabled={saving}>
            {saving
              ? "Saving..."
              : mode === "edit"
                ? "Update Record"
                : "Save Record"}
          </Button>
        </DialogActions>
      </Dialog>
    </LocalizationProvider>
  );
}
