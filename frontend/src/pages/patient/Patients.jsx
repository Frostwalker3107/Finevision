import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormHelperText,
  IconButton,
  MenuItem,
  Radio,
  RadioGroup,
  TextField,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import {
  parse,
  parseISO,
  isValid,
  startOfDay,
  endOfDay,
  format,
} from "date-fns";

import PatientsTable from "./components/PatientTable";
import PatientFilters from "./components/PatientFilters";
import usePatient from "./hooks/usePatient";
import {
  COLORS,
  INITIAL_FILTERS,
  INITIAL_REGISTRATION,
  REQUIRED_FIELDS,
  REFERRAL_OPTIONS,
  PAYMENT_OPTIONS,
  FORM_SECTIONS,
  SIGNATURE_FIELDS,
} from "./constants/PatientConstants";

const parsePatientDate = (dateValue) => {
  if (!dateValue) return null;
  if (dateValue instanceof Date) return isValid(dateValue) ? dateValue : null;
  const value = String(dateValue).trim();
  for (const dateFormat of ["dd-MM-yyyy", "dd/MM/yyyy"]) {
    const parsed = parse(value, dateFormat, new Date());
    if (isValid(parsed)) return parsed;
  }
  const isoDate = parseISO(value);
  return isValid(isoDate) ? isoDate : null;
};

const formatFormDate = (date) => (date ? format(date, "dd/MM/yyyy") : "");
const isEmpty = (value) =>
  value === null ||
  value === undefined ||
  (typeof value === "string" && !value.trim());

const inputSx = {
  "& .MuiInputBase-root": {
    fontSize: 13,
    color: COLORS.text,
  },
  "& .MuiInputBase-input": {
    padding: "3px 2px 4px",
  },
  "& .MuiInput-underline:before": { borderBottomColor: "#AABBC2" },
  "& .MuiInput-underline:hover:not(.Mui-disabled):before": {
    borderBottomColor: COLORS.blue,
  },
  "& .MuiInput-underline:after": { borderBottomColor: COLORS.blue },
  "& .MuiFormHelperText-root": { marginLeft: 0, fontSize: 10 },
};

function FormCell({ field, value, error, onChange }) {
  const required = REQUIRED_FIELDS.includes(field.name);
  const commonTextFieldProps = {
    fullWidth: true,
    size: "small",
    variant: "standard",
    value: value ?? "",
    onChange: (event) => onChange(event.target.value),
    error: Boolean(error),
    helperText: error || "",
    sx: inputSx,
    InputProps: { disableUnderline: false },
  };

  return (
    <Box
      sx={{
        gridColumn: `span ${field.span || 3}`,
        minWidth: 0,
        minHeight: field.name === "residentialAddress" ? 58 : 48,
        border: `1px solid ${COLORS.border}`,
        px: 1,
        pt: 0.45,
        pb: 0.3,
        backgroundColor: COLORS.white,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <Typography
        sx={{
          fontSize: 11,
          lineHeight: 1.25,
          fontWeight: 700,
          color: "#455A64",
          minHeight: 14,
        }}
      >
        {field.label}
        {REQUIRED_FIELDS.includes(field.name) && (
          <Box component="span" sx={{ color: "error.main", ml: 0.3 }}>
            *
          </Box>
        )}
      </Typography>

      {field.type === "date" ? (
        <DatePicker
          value={value}
          onChange={onChange}
          format="dd/MM/yyyy"
          slotProps={{
            textField: {
              fullWidth: true,
              size: "small",
              variant: "standard",
              required,
              error: Boolean(error),
              helperText: error || "",
              sx: inputSx,
              InputProps: { disableUnderline: false },
            },
          }}
        />
      ) : field.type === "gender" ? (
        <RadioGroup
          row
          value={value || ""}
          onChange={(event) => onChange(event.target.value)}
          sx={{
            minHeight: 27,
            flexWrap: "nowrap",
            "& .MuiFormControlLabel-root": { mr: 0.7, ml: 0 },
            "& .MuiFormControlLabel-label": { fontSize: 11 },
            "& .MuiSvgIcon-root": { fontSize: 16 },
          }}
        >
          {["Male", "Female", "Other"].map((option) => (
            <FormControlLabel
              key={option}
              value={option}
              control={<Radio size="small" />}
              label={option}
            />
          ))}
        </RadioGroup>
      ) : field.type === "select" ? (
        <TextField
          {...commonTextFieldProps}
          select
          onChange={(event) => onChange(event.target.value)}
        >
          {(field.options || []).map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
      ) : (
        <TextField
          {...commonTextFieldProps}
          type={field.type || "text"}
          multiline={field.name === "residentialAddress"}
          minRows={field.name === "residentialAddress" ? 1 : undefined}
        />
      )}
    </Box>
  );
}

function FormSection({ section, values, errors, onChange, onReferralChange }) {
  return (
    <Box sx={{ mb: 1.8 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 0.6,
          backgroundColor: COLORS.lightBlue,
          borderLeft: `4px solid ${COLORS.blue}`,
          px: 0.8,
          py: 0.35,
          mb: 0.55,
          minHeight: 22,
        }}
      >
        <Typography sx={{ color: COLORS.navy, fontSize: 13, fontWeight: 800 }}>
          {section.number}.
        </Typography>
        <Typography sx={{ color: COLORS.navy, fontSize: 13, fontWeight: 800 }}>
          {section.title}
        </Typography>
        {section.subtitle && (
          <Typography sx={{ color: COLORS.muted, fontSize: 10.5 }}>
            {section.subtitle}
          </Typography>
        )}
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.55 }}>
        {section.rows.map((row, rowIndex) => (
          <Box
            key={`${section.number}-${rowIndex}`}
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
              gap: 0,
            }}
          >
            {row.map((field) => (
              <FormCell
                key={field.name}
                field={field}
                value={values[field.name]}
                error={errors[field.name]}
                onChange={(value) => onChange(field.name, value)}
              />
            ))}
          </Box>
        ))}
      </Box>

      {section.special === "referral" && (
        <Box sx={{ mt: 1.1 }}>
          <FormControl
            component="fieldset"
            error={Boolean(errors.heardAboutUs)}
            fullWidth
          >
            <Typography sx={{ fontWeight: 700, fontSize: 12.5, mb: 0.35 }}>
              How did you hear about us? *
            </Typography>
            <FormGroup
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(2, minmax(0, 1fr))",
                  sm: "repeat(4, minmax(0, 1fr))",
                },
                borderTop: `1px solid ${COLORS.border}`,
                borderLeft: `1px solid ${COLORS.border}`,
              }}
            >
              {REFERRAL_OPTIONS.map((option) => (
                <Box
                  key={option}
                  sx={{
                    borderRight: `1px solid ${COLORS.border}`,
                    borderBottom: `1px solid ${COLORS.border}`,
                    px: 0.7,
                    minHeight: 31,
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <FormControlLabel
                    sx={{
                      m: 0,
                      "& .MuiFormControlLabel-label": { fontSize: 11.5 },
                    }}
                    control={
                      <Checkbox
                        size="small"
                        checked={values.heardAboutUs.includes(option)}
                        onChange={(event) =>
                          onReferralChange(option, event.target.checked)
                        }
                        sx={{ p: 0.45 }}
                      />
                    }
                    label={
                      option === "Other" && values.referralOther
                        ? `Other: ${values.referralOther}`
                        : option
                    }
                  />
                </Box>
              ))}
            </FormGroup>
            {values.heardAboutUs.includes("Other") && (
              <TextField
                size="small"
                variant="standard"
                label="Specify other source"
                value={values.referralOther}
                onChange={(event) =>
                  onChange("referralOther", event.target.value)
                }
                error={Boolean(errors.referralOther)}
                helperText={errors.referralOther || ""}
                sx={{ maxWidth: 360, mt: 0.7 }}
              />
            )}
            {errors.heardAboutUs && (
              <FormHelperText>{errors.heardAboutUs}</FormHelperText>
            )}
          </FormControl>
        </Box>
      )}

      {section.special === "payment" && (
        <Box sx={{ mt: 1.1 }}>
          <Typography sx={{ fontSize: 12.5, fontWeight: 700, mb: 0.35 }}>
            Preferred Payment Mode:
          </Typography>
          <RadioGroup
            row
            value={values.paymentMode}
            onChange={(event) => onChange("paymentMode", event.target.value)}
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
              borderTop: `1px solid ${COLORS.border}`,
              borderLeft: `1px solid ${COLORS.border}`,
            }}
          >
            {PAYMENT_OPTIONS.map((option) => (
              <Box
                key={option}
                sx={{
                  borderRight: `1px solid ${COLORS.border}`,
                  borderBottom: `1px solid ${COLORS.border}`,
                  minHeight: 35,
                  px: 0.45,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <FormControlLabel
                  value={option}
                  control={<Radio size="small" sx={{ p: 0.5 }} />}
                  label={option}
                  sx={{
                    m: 0,
                    "& .MuiFormControlLabel-label": {
                      fontSize: 11.5,
                      lineHeight: 1.2,
                    },
                  }}
                />
              </Box>
            ))}
          </RadioGroup>
        </Box>
      )}
    </Box>
  );
}

const Patients = () => {
  const { patients, loading, error, fetchPatients, createPatient } =
    usePatient();

  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [appliedFilters, setAppliedFilters] = useState(INITIAL_FILTERS);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [patientForm, setPatientForm] = useState(INITIAL_REGISTRATION);
  const [formErrors, setFormErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  const filterOptions = useMemo(() => {
    const list = patients ?? [];
    return {
      patientNames: [
        ...new Set(list.map((patient) => patient.patientName).filter(Boolean)),
      ],
      genders: [
        ...new Set(list.map((patient) => patient.gender).filter(Boolean)),
      ],
      bloodGroups: [
        ...new Set(list.map((patient) => patient.bloodGroup).filter(Boolean)),
      ],
    };
  }, [patients]);

  const handleFilterChange = (field, value) => {
    setFilters((previous) => ({
      ...previous,
      [field]:
        value ?? (field === "fromDate" || field === "toDate" ? null : ""),
    }));
  };

  const handleSearch = () => {
    if (
      filters.fromDate &&
      filters.toDate &&
      startOfDay(filters.fromDate) > startOfDay(filters.toDate)
    )
      return;
    setAppliedFilters({ ...filters });
  };

  const handleClearFilters = () => {
    setFilters({ ...INITIAL_FILTERS });
    setAppliedFilters({ ...INITIAL_FILTERS });
  };

  const hasActiveFilters = Object.values(filters).some(
    (value) => value !== null && value !== "",
  );
  const hasAppliedFilters = Object.values(appliedFilters).some(
    (value) => value !== null && value !== "",
  );

  const filteredPatients = useMemo(
    () =>
      (patients ?? []).filter((patient) => {
        const name = (patient.patientName ?? "").toLowerCase();
        const gender = (patient.gender ?? "").toLowerCase();
        const bloodGroup = (patient.bloodGroup ?? "").toLowerCase();
        const patientDate = parsePatientDate(patient.lastVisitDate);
        const nameMatch = name.includes(
          appliedFilters.patientName.toLowerCase(),
        );
        const genderMatch = gender.includes(
          appliedFilters.gender.toLowerCase(),
        );
        const bloodGroupMatch = bloodGroup.includes(
          appliedFilters.bloodGroup.toLowerCase(),
        );
        const fromDateMatch =
          !appliedFilters.fromDate ||
          (patientDate && patientDate >= startOfDay(appliedFilters.fromDate));
        const toDateMatch =
          !appliedFilters.toDate ||
          (patientDate && patientDate <= endOfDay(appliedFilters.toDate));
        return (
          nameMatch &&
          genderMatch &&
          bloodGroupMatch &&
          fromDateMatch &&
          toDateMatch
        );
      }),
    [patients, appliedFilters],
  );

  const resetForm = () => {
    setPatientForm({ ...INITIAL_REGISTRATION, heardAboutUs: [] });
    setFormErrors({});
    setSaveError("");
  };

  const handleOpenDialog = () => {
    resetForm();
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    if (saving) return;
    setDialogOpen(false);
    resetForm();
  };

  const handleFormChange = (field, value) => {
    setPatientForm((previous) => ({ ...previous, [field]: value }));
    setFormErrors((previous) => ({ ...previous, [field]: "" }));
  };

  const handleReferralChange = (option, checked) => {
    setPatientForm((previous) => ({
      ...previous,
      heardAboutUs: checked
        ? [...previous.heardAboutUs, option]
        : previous.heardAboutUs.filter((item) => item !== option),
    }));
    setFormErrors((previous) => ({
      ...previous,
      heardAboutUs: "",
      referralOther: "",
    }));
  };

  const validateForm = () => {
    const errors = {};
    REQUIRED_FIELDS.forEach((field) => {
      if (isEmpty(patientForm[field])) errors[field] = "This field is required";
    });

    const age = Number(patientForm.age);
    if (
      patientForm.age === "" ||
      !Number.isInteger(age) ||
      age < 0 ||
      age > 150
    ) {
      errors.age = "Enter a valid age";
    }

    if (patientForm.pinCode && !/^\d{6}$/.test(patientForm.pinCode)) {
      errors.pinCode = "Enter a valid 6-digit PIN code";
    }

    [
      "patientMobile",
      "fatherMobile",
      "motherMobile",
      "accompanyingPersonContact",
    ].forEach((field) => {
      if (patientForm[field] && !/^\d{10}$/.test(patientForm[field])) {
        errors[field] = "Enter a valid 10-digit mobile number";
      }
    });

    ["emailId", "primaryContactEmail"].forEach((field) => {
      if (
        patientForm[field] &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(patientForm[field])
      ) {
        errors[field] = "Enter a valid email address";
      }
    });

    if (patientForm.heardAboutUs.length === 0) {
      errors.heardAboutUs = "Select at least one referral source";
    }
    if (
      patientForm.heardAboutUs.includes("Other") &&
      !patientForm.referralOther.trim()
    ) {
      errors.referralOther = "Please specify other source";
    }
    if (!patientForm.declarationAccepted) {
      errors.declarationAccepted = "Please accept the declaration";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCreatePatient = async () => {
    if (saving || !validateForm()) return;
    try {
      setSaving(true);
      setSaveError("");
      const payload = {
        ...patientForm,
        patientName: patientForm.patientName.trim(),
        age: String(patientForm.age),
        dateOfBirth: formatFormDate(patientForm.dateOfBirth),
        registrationDate: formatFormDate(patientForm.registrationDate),
        referralDate: formatFormDate(patientForm.referralDate),
        insuranceValidUntil: formatFormDate(patientForm.insuranceValidUntil),
        declarationDate: formatFormDate(patientForm.declarationDate),
        mobileNo: patientForm.patientMobile,
        emailId: patientForm.emailId.trim(),
        bloodGroup: "",
        lastVisitDate: "",
      };
      const response = await createPatient(payload);
      if (!response?.success)
        throw new Error(response?.message || "Unable to create patient.");
      setDialogOpen(false);
      resetForm();
      setFilters({ ...INITIAL_FILTERS });
      setAppliedFilters({ ...INITIAL_FILTERS });
    } catch (err) {
      setSaveError(
        err.message || "Unable to create patient. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const renderSignatureCell = (field) => (
    <FormCell
      key={field.name}
      field={field}
      value={patientForm[field.name]}
      error={formErrors[field.name]}
      onChange={(value) => handleFormChange(field.name, value)}
    />
  );

  if (loading && (!patients || patients.length === 0)) {
    return <Box sx={{ p: 5 }}>Loading patients...</Box>;
  }
  if (error) {
    return <Box sx={{ p: 5 }}>Unable to load patients. Please try again.</Box>;
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "25px",
          p: "40px",
        }}
      >
        <PatientFilters
          filters={filters}
          filterOptions={filterOptions}
          onFilterChange={handleFilterChange}
          onSearch={handleSearch}
          onClear={handleClearFilters}
          hasActiveFilters={hasActiveFilters}
          hasAppliedFilters={hasAppliedFilters}
          onAddPatient={handleOpenDialog}
        />
        <Box>
          Showing {filteredPatients.length} of {patients?.length ?? 0} patients
        </Box>
        <PatientsTable patients={filteredPatients} />
      </Box>

      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        fullWidth
        maxWidth="xl"
        scroll="paper"
        slotProps={{
          paper: {
            sx: {
              width: "min(1180px, calc(100vw - 40px))",
              height: "94vh",
              maxHeight: "94vh",
              borderRadius: "4px",
              display: "flex",
              flexDirection: "column",
              backgroundColor: "#FFFFFF",
            },
          },
        }}
      >
        <DialogTitle
          sx={{
            p: 0,
            flexShrink: 0,
            borderBottom: `1px solid ${COLORS.border}`,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "stretch",
              px: 2,
              py: 1.1,
              gap: 1.5,
            }}
          >
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                sx={{
                  color: COLORS.navy,
                  fontSize: 20,
                  fontWeight: 800,
                  lineHeight: 1.1,
                }}
              >
                VT CENTRE
              </Typography>
              <Typography sx={{ color: COLORS.text, fontSize: 12 }}>
                Vision Therapy &amp; Binocular Vision Rehabilitation
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: { xs: 1, md: 3 },
                  mt: 0.35,
                }}
              ></Box>
            </Box>
            <IconButton
              onClick={handleCloseDialog}
              disabled={saving}
              aria-label="Close dialog"
              size="small"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          <Box
            sx={{
              mx: 2,
              mb: 1,
              backgroundColor: COLORS.navy,
              color: "#FFFFFF",
              textAlign: "center",
              py: 0.55,
            }}
          >
            <Typography
              sx={{ fontWeight: 800, fontSize: 16, letterSpacing: 0.25 }}
            >
              PATIENT REGISTRATION FORM
            </Typography>
          </Box>
        </DialogTitle>

        <DialogContent
          dividers
          sx={{
            flex: 1,
            minHeight: 0,
            overflowY: "auto",
            px: { xs: 1.5, sm: 2 },
            py: 1.5,
            "&::-webkit-scrollbar": { width: 7 },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "#B8C5CB",
              borderRadius: 10,
            },
          }}
        >
          {FORM_SECTIONS.map((section) => (
            <FormSection
              key={section.number}
              section={section}
              values={patientForm}
              errors={formErrors}
              onChange={handleFormChange}
              onReferralChange={handleReferralChange}
            />
          ))}

          <Box sx={{ mt: 2 }}>
            <Box
              sx={{
                backgroundColor: COLORS.lightBlue,
                borderLeft: `4px solid ${COLORS.blue}`,
                px: 0.8,
                py: 0.4,
                mb: 0.6,
              }}
            >
              <Typography
                sx={{ color: COLORS.navy, fontWeight: 800, fontSize: 13 }}
              >
                DECLARATION
              </Typography>
            </Box>
            <Typography sx={{ fontSize: 12.5, lineHeight: 1.45, px: 0.5 }}>
              I confirm that the information provided above is accurate and
              complete. I consent to the storage and use of this information for
              the purpose of clinical care at VT Centre.
            </Typography>
            <FormControl
              error={Boolean(formErrors.declarationAccepted)}
              sx={{ mt: 0.5 }}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    size="small"
                    checked={patientForm.declarationAccepted}
                    onChange={(event) =>
                      handleFormChange(
                        "declarationAccepted",
                        event.target.checked,
                      )
                    }
                  />
                }
                label={
                  <Typography sx={{ fontSize: 11.5 }}>
                    I confirm and accept the declaration. *
                  </Typography>
                }
              />
              {formErrors.declarationAccepted && (
                <FormHelperText>
                  {formErrors.declarationAccepted}
                </FormHelperText>
              )}
            </FormControl>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
              mt: 1.3,
              gap: 0,
            }}
          >
            {SIGNATURE_FIELDS.map(renderSignatureCell)}
          </Box>

          {saveError && (
            <Typography color="error" sx={{ fontSize: 12, mt: 1.5 }}>
              {saveError}
            </Typography>
          )}

          <Box
            sx={{
              mt: 1.5,
              pt: 0.7,
              borderTop: `1px solid ${COLORS.border}`,
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 1,
            }}
          >
            <Typography sx={{ color: COLORS.muted, fontSize: 10.5 }}>
              VT Centre | Patient Registration Form | Version 1.0
            </Typography>
            <Typography sx={{ color: COLORS.text, fontSize: 10.5 }}>
              Patient ID: ______________ | File No.: ______________
            </Typography>
          </Box>
        </DialogContent>

        <DialogActions
          sx={{
            px: 2.5,
            py: 1.3,
            borderTop: `1px solid ${COLORS.border}`,
            flexShrink: 0,
          }}
        >
          <Button
            onClick={handleCloseDialog}
            disabled={saving}
            sx={{ color: COLORS.navy, textTransform: "none" }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleCreatePatient}
            disabled={saving}
            sx={{
              backgroundColor: COLORS.navy,
              textTransform: "none",
              px: 3,
              "&:hover": { backgroundColor: "#17465C" },
            }}
          >
            {saving ? "Saving..." : "Save Patient"}
          </Button>
        </DialogActions>
      </Dialog>
    </LocalizationProvider>
  );
};

export default Patients;
