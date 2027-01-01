import React, { useEffect, useState } from "react";

import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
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
import { INITIAL_PATIENT } from "../../../data/PatientData";
import { REQUIRED_REGISTRATION_FIELDS } from "../constants/AddPatientConstants";

// --------------------------------------------------
// Date helpers
// --------------------------------------------------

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

const formatPatientDate = (value) => {
  if (!value) return "";

  const date = parsePatientDate(value);
  return date ? format(date, "yyyy-MM-dd") : "";
};

// --------------------------------------------------
// Initial values
// --------------------------------------------------

const getInitialValues = (patient) => {
  if (!patient) {
    return { ...INITIAL_PATIENT };
  }

  return {
    ...INITIAL_PATIENT,
    ...patient,
    patientId: patient.patientId || patient.srNo || "",
    registrationDate: parsePatientDate(patient.registrationDate),
  };
};

const isRequiredField = (field) =>
  REQUIRED_REGISTRATION_FIELDS.includes(field);

// --------------------------------------------------
// Reusable field
// --------------------------------------------------

const Field = ({
  field,
  label,
  value,
  onChange,
  multiline = false,
  rows = 1,
  type = "text",
  options,
  error = false,
}) => {
  const theme = useTheme();

  return (
    <TextField
      fullWidth
      size="small"
      variant="outlined"
      label={label}
      required={field ? isRequiredField(field) : false}
      error={error}
      value={value ?? ""}
      type={type}
      multiline={multiline}
      minRows={multiline ? rows : undefined}
      select={Boolean(options)}
      onChange={(event) => onChange(event.target.value)}
      inputProps={
        type === "number"
          ? {
              min: 0,
              max: 150,
              step: 1,
              onKeyDown: (event) => {
                if (["-", "+", "e", "E"].includes(event.key)) {
                  event.preventDefault();
                }
              },
            }
          : undefined
      }
      sx={{
        minWidth: 0,
        "& .MuiInputBase-root": {
          fontSize: 12,
          backgroundColor: theme.palette.background.paper,
        },
        "& .MuiInputLabel-root": {
          fontSize: 12,
        },
      }}
    >
      {options?.map((option) => (
        <MenuItem
          key={option.value || option}
          value={option.value || option}
        >
          {option.label || option}
        </MenuItem>
      ))}
    </TextField>
  );
};

// --------------------------------------------------
// Section heading
// --------------------------------------------------

const SectionTitle = ({ children }) => {
  const theme = useTheme();

  return (
    <Typography
      sx={{
        fontSize: 13,
        fontWeight: 800,
        color: theme.palette.primary.main,
        mb: 0.75,
      }}
    >
      {children}
    </Typography>
  );
};

// --------------------------------------------------
// Clinical record table
// --------------------------------------------------

const RecordTable = ({ columns, rows, values, onChange, errors }) => {
  const theme = useTheme();

  const cellSx = {
    border: `1px solid ${theme.palette.divider}`,
    padding: "3px 5px",
    fontSize: 11,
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
          {columns.map((column, index) => (
            <TableCell
              key={`${column.label}-${index}`}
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
                  error={Boolean(errors[field])}
                  value={values[field] ?? ""}
                  onChange={(event) =>
                    onChange(field, event.target.value)
                  }
                  inputProps={{
                    "aria-label": `${row.label} ${field}`,
                    style: {
                      fontSize: 11,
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

// --------------------------------------------------
// Patient registration dialog
// --------------------------------------------------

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
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (open) {
      setValues(getInitialValues(patient));
      setErrors({});
    }
  }, [open, patient, mode]);

  // --------------------------------------------------
  // Field change handler
  // --------------------------------------------------

  const change = (field, value) => {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    // Remove error indication when user starts correcting field
    setErrors((previous) => {
      if (!previous[field]) return previous;

      const updatedErrors = { ...previous };
      delete updatedErrors[field];

      return updatedErrors;
    });
  };

  // --------------------------------------------------
  // Validation
  // --------------------------------------------------

  const validate = () => {
    const validationErrors = {};

    REQUIRED_REGISTRATION_FIELDS.forEach((field) => {
      const value = values[field];

      if (value === null || value === undefined) {
        validationErrors[field] = true;
        return;
      }

      if (typeof value === "string" && !value.trim()) {
        validationErrors[field] = true;
        return;
      }

      if (
        field === "registrationDate" &&
        !isValid(parsePatientDate(value))
      ) {
        validationErrors[field] = true;
      }
    });

    // Age validation: 0 to 150
    const age = Number(values.age);

    if (
      values.age === "" ||
      values.age === null ||
      values.age === undefined ||
      !Number.isInteger(age) ||
      age < 0 ||
      age > 150
    ) {
      validationErrors.age = true;
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      alertToast.error("Fill all the mandatory details correctly");
      return false;
    }

    return true;
  };

  // --------------------------------------------------
  // DTO payload
  // --------------------------------------------------

  const buildPayload = () => ({
    fullName: values.patientName?.trim() || "",
    registrationDate: formatPatientDate(values.registrationDate),
    age: Number(values.age),
    gender: values.gender?.toUpperCase() || "",
    occupation: values.occupation || "",

    // Personal information
    bloodGroup: values.bloodGroup || "",
    mobileNo: values.mobileNo || "",
    emailId: values.emailId || "",

    chiefComplaints: values.chiefComplaints || "",
    medicalHistory: values.history || "",
    recommendations: values.recommendations || "",

    visionRecords: {
      unaidedRight: values.unaidedRight || "",
      unaidedLeft: values.unaidedLeft || "",
      aidedRight: values.aidedRight || "",
      aidedLeft: values.aidedLeft || "",
      pinholeRight: values.pinholeRight || "",
      pinholeLeft: values.pinholeLeft || "",
    },

    previousGlassPrescription: {
      distanceRight: values.previousDistanceRight || "",
      distanceLeft: values.previousDistanceLeft || "",
      nearRight: values.previousNearRight || "",
      nearLeft: values.previousNearLeft || "",
      typeOfGlass: values.typeOfGlass || "",
    },

    coverTest: {
      distance: values.coverTestDistance || "",
      near: values.coverTestNear || "",
    },

    arReadings: {
      rightEye: values.arRightEye || "",
      leftEye: values.arLeftEye || "",
      ipd: values.ipd || "",
    },

    keratometry: {
      k1Right: values.keratometryK1Right || "",
      k1Left: values.keratometryK1Left || "",
      k2Right: values.keratometryK2Right || "",
      k2Left: values.keratometryK2Left || "",
    },

    slitLampExamination: {
      rightEye: values.slitLampRightEye || "",
      leftEye: values.slitLampLeftEye || "",
    },

    subjectiveRefraction: {
      distanceRight: values.subjectiveDistanceRight || "",
      distanceLeft: values.subjectiveDistanceLeft || "",
      nearRight: values.subjectiveNearRight || "",
      nearLeft: values.subjectiveNearLeft || "",
    },
  });

  // --------------------------------------------------
  // Submit
  // --------------------------------------------------

  const submit = async () => {
    if (saving || !validate()) return;

    try {
      setSaving(true);

      const payload = buildPayload();
      const result = await onSave(payload);

      if (result?.success === false) {
        throw new Error(result.message || "Unable to save patient.");
      }

      alertToast.success(
        mode === "edit"
          ? "Patient record updated successfully"
          : "Patient registered successfully"
      );

      onClose();
    } catch (error) {
      alertToast.error(
        error?.message || "Unable to save patient. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // --------------------------------------------------
  // Table configurations
  // --------------------------------------------------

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
    {
      label: "K1",
      fields: ["keratometryK1Right", "keratometryK1Left"],
    },
    {
      label: "K2",
      fields: ["keratometryK2Right", "keratometryK2Left"],
    },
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

  const twoColumnStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: 1.5,
    width: "100%",
    alignItems: "start",
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Dialog
        open={open}
        onClose={saving ? undefined : onClose}
        fullWidth
        maxWidth="xl"
        PaperProps={{
          sx: {
            borderRadius: 1,
            maxHeight: "96vh",
            width: "100%",
          },
        }}
      >
        <DialogContent
          dividers
          sx={{
            backgroundColor: theme.palette.background.default,
            p: { xs: 1, sm: 1.25 },
          }}
        >
          <Paper
            elevation={0}
            sx={{
              border: `2px solid ${theme.palette.primary.main}`,
              p: { xs: 1, sm: 1.5 },
              backgroundColor: theme.palette.background.paper,
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {/* Header */}
            <Box
              sx={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                py: 0.25,
              }}
            >
              <Typography
                textAlign="center"
                sx={{
                  py: 0.5,
                  fontSize: 16,
                  fontWeight: 900,
                  letterSpacing: 4,
                  color: theme.palette.primary.main,
                }}
              >
                RECORD SHEET
              </Typography>

              <IconButton
                onClick={onClose}
                disabled={saving}
                aria-label="Close patient registration"
                size="small"
                sx={{
                  position: "absolute",
                  right: 0,
                  color: theme.palette.text.secondary,
                }}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </Box>

            <Divider sx={{ mb: 1.25 }} />

            {/* Patient Details */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, minmax(0, 1fr))",
                  md: "repeat(4, minmax(0, 1fr))",
                  xl: "2fr 1.2fr 0.5fr 0.9fr 1.3fr 1.2fr 1.6fr 1fr",
                },
                gap: 1,
                mb: 1.25,
                alignItems: "start",
              }}
            >
              <Box sx={{ gridColumn: { xl: "span 1" } }}>
                <Field
                  field="patientName"
                  label="Name"
                  value={values.patientName}
                  onChange={(value) => change("patientName", value)}
                  error={Boolean(errors.patientName)}
                />
              </Box>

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
                    error: Boolean(errors.registrationDate),
                    sx: {
                      "& .MuiInputBase-root": { fontSize: 12 },
                      "& .MuiInputLabel-root": { fontSize: 12 },
                    },
                  },
                }}
              />

              <Field
                field="age"
                label="Age"
                value={values.age}
                onChange={(value) => {
                  if (value === "") {
                    change("age", "");
                    return;
                  }

                  if (/^\d{1,3}$/.test(value) && Number(value) <= 150) {
                    change("age", value);
                  }
                }}
                type="text"
                error={Boolean(errors.age)}
              />

              <Field
                field="gender"
                label="Sex"
                value={values.gender}
                onChange={(value) => change("gender", value)}
                options={["Male", "Female", "Other"]}
                error={Boolean(errors.gender)}
              />

              <Field
                field="occupation"
                label="Occupation"
                value={values.occupation}
                onChange={(value) => change("occupation", value)}
                error={Boolean(errors.occupation)}
              />

              <Field
                field="mobileNo"
                label="Mobile No"
                value={values.mobileNo}
                onChange={(value) =>
                  change("mobileNo", value.replace(/\D/g, "").slice(0, 10))
                }
                error={Boolean(errors.mobileNo)}
              />

              <Field
                field="emailId"
                label="Email"
                value={values.emailId}
                onChange={(value) => change("emailId", value)}
                type="email"
                error={Boolean(errors.emailId)}
              />

              <Field
                field="bloodGroup"
                label="Blood Group"
                value={values.bloodGroup}
                onChange={(value) => change("bloodGroup", value)}
                options={[
                  "A+",
                  "A-",
                  "B+",
                  "B-",
                  "AB+",
                  "AB-",
                  "O+",
                  "O-",
                ]}
                error={Boolean(errors.bloodGroup)}
              />
            </Box>

            {/* Chief Complaints and Medical History */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, minmax(0, 1fr))",
                },
                gap: 1,
                mb: 1.5,
              }}
            >
              <Field
                field="chiefComplaints"
                label="Chief Complaints"
                value={values.chiefComplaints}
                onChange={(value) => change("chiefComplaints", value)}
                multiline
                rows={1}
                error={Boolean(errors.chiefComplaints)}
              />

              <Field
                field="history"
                label="Medical History"
                value={values.history}
                onChange={(value) => change("history", value)}
                multiline
                rows={1}
                error={Boolean(errors.history)}
              />
            </Box>

            <Divider sx={{ mb: 1.25 }} />

            {/* Vision and Previous Glass Prescription */}
            <Box
              sx={{
                ...twoColumnStyle,
                mb: 1.5,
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
                  errors={errors}
                />
              </Box>

              <Box sx={{ minWidth: 0 }}>
                <SectionTitle>Previous Glass Prescription</SectionTitle>

                <RecordTable
                  columns={eyeColumns}
                  rows={previousPrescriptionRows}
                  values={values}
                  onChange={change}
                  errors={errors}
                />

                <Box sx={{ mt: 0.75 }}>
                  <Field
                    field="typeOfGlass"
                    label="Type of Glass"
                    value={values.typeOfGlass}
                    onChange={(value) => change("typeOfGlass", value)}
                    error={Boolean(errors.typeOfGlass)}
                  />
                </Box>
              </Box>
            </Box>

            {/* Cover Test and AR Reading */}
            <Box
              sx={{
                ...twoColumnStyle,
                mb: 1.5,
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
                  errors={errors}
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
                  errors={errors}
                />
              </Box>
            </Box>

            {/* Keratometry and Slit Lamp */}
            <Box
              sx={{
                ...twoColumnStyle,
                mb: 1.5,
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
                  errors={errors}
                />
              </Box>

              <Box sx={{ minWidth: 0 }}>
                <SectionTitle>Slit Lamp Examination</SectionTitle>

                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: 1,
                  }}
                >
                  <Field
                    field="slitLampRightEye"
                    label="R.E."
                    value={values.slitLampRightEye}
                    onChange={(value) => change("slitLampRightEye", value)}
                    error={Boolean(errors.slitLampRightEye)}
                  />

                  <Field
                    field="slitLampLeftEye"
                    label="L.E."
                    value={values.slitLampLeftEye}
                    onChange={(value) => change("slitLampLeftEye", value)}
                    error={Boolean(errors.slitLampLeftEye)}
                  />
                </Box>
              </Box>
            </Box>

            {/* Subjective Refraction */}
            <Box sx={{ width: "100%", mb: 0.5 }}>
              <SectionTitle>Subjective Refraction</SectionTitle>

              <RecordTable
                columns={eyeColumns}
                rows={subjectiveRefractionRows}
                values={values}
                onChange={change}
                errors={errors}
              />
            </Box>

            {/* Recommendations - Bottom */}
            <Box sx={{ width: "100%", mt: 1.5 }}>
              <SectionTitle>Recommendations</SectionTitle>

              <Field
                field="recommendations"
                value={values.recommendations}
                onChange={(value) => change("recommendations", value)}
                multiline
                rows={3}
                error={Boolean(errors.recommendations)}
              />
            </Box>
          </Paper>
        </DialogContent>

        <DialogActions sx={{ px: 2, py: 1 }}>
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
