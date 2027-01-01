
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Button,
  CircularProgress,
  Divider,
  Paper,
  TextField,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import {
  DatePicker,
  LocalizationProvider,
} from "@mui/x-date-pickers";

import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

import { format, isValid, parseISO } from "date-fns";

import {
  INITIAL_ADD_PATIENT_VALUES,
  PATIENT_FIELDS,
  CLINICAL_SECTIONS,
} from "./constants/AddPatientConstants";

import AddPatientValidation from "./validation/AddPatientValidation";
import useAddPatient from "./hooks/useAddPatient";

import SectionTitle from "../../components/common/SectionTitle";
import FormField from "../../components/common/form/FormField";
import EditableRecordTable from "../../components/common/table/EditableRecordTable";

const AddPatient = () => {
  const navigate = useNavigate();

  const { createPatient, loading } = useAddPatient();

  const [values, setValues] = useState(() => ({
    ...INITIAL_ADD_PATIENT_VALUES,
    visionRecords: {
      ...INITIAL_ADD_PATIENT_VALUES.visionRecords,
    },
    previousGlassPrescription: {
      ...INITIAL_ADD_PATIENT_VALUES.previousGlassPrescription,
    },
    coverTest: {
      ...INITIAL_ADD_PATIENT_VALUES.coverTest,
    },
    arReadings: {
      ...INITIAL_ADD_PATIENT_VALUES.arReadings,
    },
    keratometry: {
      ...INITIAL_ADD_PATIENT_VALUES.keratometry,
    },
    slitLampExamination: {
      ...INITIAL_ADD_PATIENT_VALUES.slitLampExamination,
    },
    subjectiveRefraction: {
      ...INITIAL_ADD_PATIENT_VALUES.subjectiveRefraction,
    },
  }));

  const [errors, setErrors] = useState({});

  // Handle main patient information fields.
  const handleChange = (field, value) => {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  // Handle nested clinical record fields.
  const handleNestedChange = (section, field, value) => {
    setValues((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));

    setErrors((prev) => ({
      ...prev,
      [`${section}.${field}`]: "",
    }));
  };

  // Validate the complete form.
  const validateForm = async () => {
    try {
      await AddPatientValidation.validate(values, {
        abortEarly: false,
      });

      setErrors({});
      return true;
    } catch (error) {
      const validationErrors = {};

      if (error.inner) {
        error.inner.forEach((item) => {
          if (item.path && !validationErrors[item.path]) {
            validationErrors[item.path] = item.message;
          }
        });
      }

      setErrors(validationErrors);
      return false;
    }
  };

  // Submit patient registration.
  const handleSubmit = async (event) => {
    event.preventDefault();

    const isValidForm = await validateForm();

    if (!isValidForm) {
      return;
    }

    const patientData = {
      ...values,
      age: Number(values.age),
    };

    const response = await createPatient(patientData);

    if (response) {
      navigate("/patients");
    }
  };

  // Handle registration date.
  const handleDateChange = (newValue) => {
    const dateValue =
      newValue && isValid(newValue)
        ? format(newValue, "yyyy-MM-dd")
        : "";

    handleChange("registrationDate", dateValue);
  };

  const registrationDate = values.registrationDate
    ? parseISO(values.registrationDate)
    : null;

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box
        sx={{
          width: "100%",
          px: { xs: 1, sm: 2 },
          pt: 0.5,
          pb: 2,
        }}
      >
        {/* Page Header */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            alignItems: "center",
            mb: 1,
          }}
        >
          <Box sx={{ justifySelf: "start" }}>
            <Button
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate("/patients")}
              size="small"
            >
              Back to Patients
            </Button>
          </Box>

          <Box sx={{ justifySelf: "center" }}>
            <SectionTitle>RECORD SHEET</SectionTitle>
          </Box>

          <Box />
        </Box>

        <Paper
          component="form"
          noValidate
          onSubmit={handleSubmit}
          elevation={1}
          sx={{
            width: "100%",
            p: { xs: 1, sm: 1.5 },
            borderRadius: 1,
          }}
        >
          {/* Patient Information Header */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 2,
              mb: 1,
            }}
          >
            <SectionTitle>
              Patient Information
            </SectionTitle>

            <DatePicker
              label="Registration Date"
              value={
                registrationDate && isValid(registrationDate)
                  ? registrationDate
                  : null
              }
              onChange={handleDateChange}
              slotProps={{
                textField: {
                  size: "small",
                  required: true,
                  error: Boolean(errors.registrationDate),
                  helperText: errors.registrationDate || "",
                  sx: {
                    width: 190,
                  },
                },
              }}
            />
          </Box>

          {/* Patient Information Fields */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 1,
              alignItems: "flex-start",
              width: "100%",
            }}
          >
            {PATIENT_FIELDS.map((field) => (
              <FormField
                key={field.name}
                field={field}
                value={values[field.name]}
                onChange={handleChange}
                error={Boolean(errors[field.name])}
                helperText={errors[field.name] || ""}
              />
            ))}
          </Box>

          <Divider sx={{ my: 1.5 }} />

          {/* Chief Complaints and Medical History */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(2, minmax(0, 1fr))",
              },
              gap: 1,
            }}
          >
            <TextField
              fullWidth
              size="small"
              label="Chief Complaints"
              multiline
              minRows={2}
              value={values.chiefComplaints}
              onChange={(event) =>
                handleChange(
                  "chiefComplaints",
                  event.target.value
                )
              }
            />

            <TextField
              fullWidth
              size="small"
              label="Medical History"
              multiline
              minRows={2}
              value={values.medicalHistory}
              onChange={(event) =>
                handleChange(
                  "medicalHistory",
                  event.target.value
                )
              }
            />
          </Box>

          <Divider sx={{ my: 1.5 }} />

          {/* Clinical Record Sections */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(2, minmax(0, 1fr))",
              },
              gap: 1.5,
            }}
          >
            {CLINICAL_SECTIONS.map((section) => (
              <Box
                key={section.section}
                sx={{ minWidth: 0 }}
              >
                <EditableRecordTable
                  title={section.title}
                  section={section.section}
                  columns={section.columns}
                  rows={section.rows}
                  values={values}
                  errors={errors}
                  onChange={handleNestedChange}
                />

                {section.extraField && (
                  <Box sx={{ mt: 1 }}>
                    <FormField
                      field={section.extraField}
                      value={
                        values[section.section]?.[
                          section.extraField.name
                        ]
                      }
                      onChange={(field, value) =>
                        handleNestedChange(
                          section.section,
                          field,
                          value
                        )
                      }
                      error={Boolean(
                        errors[
                          `${section.section}.${section.extraField.name}`
                        ]
                      )}
                      helperText={
                        errors[
                          `${section.section}.${section.extraField.name}`
                        ] || ""
                      }
                    />
                  </Box>
                )}
              </Box>
            ))}
          </Box>

          <Divider sx={{ my: 1.5 }} />

          {/* Recommendations */}
          <SectionTitle>
            Recommendations
          </SectionTitle>

          <TextField
            fullWidth
            size="small"
            label="Recommendations"
            multiline
            minRows={2}
            value={values.recommendations}
            onChange={(event) =>
              handleChange(
                "recommendations",
                event.target.value
              )
            }
          />

          {/* Form Actions */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 1,
              mt: 2,
            }}
          >
            <Button
              variant="outlined"
              color="inherit"
              onClick={() => navigate("/patients")}
              disabled={loading}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              startIcon={
                loading ? (
                  <CircularProgress
                    size={16}
                    color="inherit"
                  />
                ) : null
              }
            >
              {loading ? "Saving..." : "Save Patient"}
            </Button>
          </Box>
        </Paper>
      </Box>
    </LocalizationProvider>
  );
};

export default AddPatient;
