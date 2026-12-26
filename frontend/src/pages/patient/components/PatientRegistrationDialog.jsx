import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormHelperText,
  MenuItem,
  Radio,
  RadioGroup,
  TextField,
  Typography,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useTheme } from "@mui/material/styles";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { format, isValid, parse, parseISO } from "date-fns";
import {
  INITIAL_REGISTRATION,
  REQUIRED_FIELDS,
  REFERRAL_OPTIONS,
  PAYMENT_OPTIONS,
  FORM_SECTIONS,
  SIGNATURE_FIELDS,
} from "../constants/PatientConstants";

const DATE_FIELDS = [
  "dateOfBirth",
  "registrationDate",
  "referralDate",
  "insuranceValidUntil",
  "declarationDate",
];

const parsePatientDate = (value) => {
  if (!value) return null;
  if (value instanceof Date) return isValid(value) ? value : null;
  const raw = String(value).trim();
  for (const pattern of ["dd/MM/yyyy", "dd-MM-yyyy", "yyyy-MM-dd"]) {
    const parsed = parse(raw, pattern, new Date());
    if (isValid(parsed)) return parsed;
  }
  const iso = parseISO(raw);
  return isValid(iso) ? iso : null;
};

const formatDate = (value) =>
  value && isValid(value) ? format(value, "dd/MM/yyyy") : "";

const getInitialValues = (patient) => {
  if (!patient) {
    return {
      ...INITIAL_REGISTRATION,
      heardAboutUs: [],
    };
  }

  const merged = {
    ...INITIAL_REGISTRATION,
    ...patient,
  };

  // Map the existing patient ID when the separate field is unavailable.
  merged.patientId = patient.patientId || patient.srNo || "";

  merged.patientMobile = patient.patientMobile || patient.mobileNo || "";

  merged.heardAboutUs = Array.isArray(patient.heardAboutUs)
    ? patient.heardAboutUs
    : [];

  merged.declarationAccepted = patient.declarationAccepted ?? true;

  DATE_FIELDS.forEach((field) => {
    merged[field] = parsePatientDate(patient[field]);
  });

  return merged;
};

const getInputSx = (theme) => ({
  "& .MuiInputBase-root": { fontSize: 13, color: theme.palette.text.primary },
  "& .MuiInputBase-input": { padding: "3px 2px 4px" },
  "& .MuiInput-underline:before": { borderBottomColor: theme.palette.divider },
  "& .MuiInput-underline:hover:not(.Mui-disabled):before": {
    borderBottomColor: theme.palette.primary.main,
  },
  "& .MuiInput-underline:after": {
    borderBottomColor: theme.palette.primary.main,
  },
  "& .MuiFormHelperText-root": { marginLeft: 0, fontSize: 10 },
});

function FormCell({ field, value, error, onChange }) {
  const theme = useTheme();
  const required = REQUIRED_FIELDS.includes(field.name);
  const common = {
    fullWidth: true,
    size: "small",
    variant: "standard",
    value: value ?? "",
    error: Boolean(error),
    helperText: error || "",
    sx: getInputSx(theme),
  };

  return (
    <Box
      sx={{
        gridColumn: { xs: "span 1", sm: `span ${field.span || 3}` },
        minWidth: 0,
        minHeight: field.name === "residentialAddress" ? 58 : 48,
        border: `1px solid ${theme.palette.divider}`,
        px: 1,
        pt: 0.45,
        pb: 0.3,
        backgroundColor: theme.palette.background.paper,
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
          color: theme.palette.text.secondary,
          minHeight: 14,
        }}
      >
        {field.label}
        {required && (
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
              error: Boolean(error),
              helperText: error || "",
              sx: getInputSx(theme),
            },
          }}
        />
      ) : field.type === "gender" ? (
        <RadioGroup
          row
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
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
          {...common}
          select
          onChange={(e) => onChange(e.target.value)}
        >
          {(field.options || []).map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
      ) : (
        <TextField
          {...common}
          type={field.type || "text"}
          onChange={(e) => onChange(e.target.value)}
          multiline={field.name === "residentialAddress"}
          minRows={field.name === "residentialAddress" ? 1 : undefined}
        />
      )}
    </Box>
  );
}

function FormSection({ section, values, errors, onChange, onReferralChange }) {
  const theme = useTheme();
  return (
    <Box sx={{ mb: 1.8 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 0.6,
          backgroundColor: theme.palette.action.selected,
          borderLeft: `4px solid ${theme.palette.primary.main}`,
          px: 0.8,
          py: 0.35,
          mb: 0.55,
          minHeight: 22,
        }}
      >
        <Typography
          sx={{
            color: theme.palette.primary.main,
            fontSize: 13,
            fontWeight: 800,
          }}
        >
          {section.number}.
        </Typography>
        <Typography
          sx={{
            color: theme.palette.primary.main,
            fontSize: 13,
            fontWeight: 800,
          }}
        >
          {section.title}
        </Typography>
        {section.subtitle && (
          <Typography
            sx={{ color: theme.palette.text.secondary, fontSize: 10.5 }}
          >
            {section.subtitle}
          </Typography>
        )}
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.55 }}>
        {(section.rows || []).map((row, index) => (
          <Box
            key={`${section.number}-${index}`}
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(12,minmax(0,1fr))",
              },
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
                  xs: "repeat(2,minmax(0,1fr))",
                  sm: "repeat(4,minmax(0,1fr))",
                },
                borderTop: `1px solid ${theme.palette.divider}`,
                borderLeft: `1px solid ${theme.palette.divider}`,
              }}
            >
              {REFERRAL_OPTIONS.map((option) => (
                <Box
                  key={option}
                  sx={{
                    borderRight: `1px solid ${theme.palette.divider}`,
                    borderBottom: `1px solid ${theme.palette.divider}`,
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
                        onChange={(e) =>
                          onReferralChange(option, e.target.checked)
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
                onChange={(e) => onChange("referralOther", e.target.value)}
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
            onChange={(e) => onChange("paymentMode", e.target.value)}
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(5,minmax(0,1fr))",
              borderTop: `1px solid ${theme.palette.divider}`,
              borderLeft: `1px solid ${theme.palette.divider}`,
            }}
          >
            {PAYMENT_OPTIONS.map((option) => (
              <Box
                key={option}
                sx={{
                  borderRight: `1px solid ${theme.palette.divider}`,
                  borderBottom: `1px solid ${theme.palette.divider}`,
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

export default function PatientRegistrationDialog({
  open,
  mode = "create",
  patient = null,
  onClose,
  onSave,
}) {
  const theme = useTheme();
  const [values, setValues] = useState(getInitialValues(patient));
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    if (open) {
      setValues(getInitialValues(patient));
      setErrors({});
      setSaveError("");
    }
  }, [open, patient, mode]);

  const change = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const changeReferral = (option, checked) => {
    setValues((prev) => ({
      ...prev,
      heardAboutUs: checked
        ? [...prev.heardAboutUs, option]
        : prev.heardAboutUs.filter((item) => item !== option),
    }));
    setErrors((prev) => ({ ...prev, heardAboutUs: "", referralOther: "" }));
  };

  const validate = () => {
    const next = {};
    const empty = (v) =>
      v === null || v === undefined || (typeof v === "string" && !v.trim());
    REQUIRED_FIELDS.forEach((field) => {
      if (empty(values[field])) next[field] = "This field is required";
    });

    const age = Number(values.age);
    if (values.age === "" || !Number.isInteger(age) || age < 0 || age > 150)
      next.age = "Enter a valid age";
    if (values.pinCode && !/^\d{6}$/.test(values.pinCode))
      next.pinCode = "Enter a valid 6-digit PIN code";

    [
      "patientMobile",
      "fatherMobile",
      "motherMobile",
      "accompanyingPersonContact",
    ].forEach((field) => {
      if (values[field] && !/^\d{10}$/.test(values[field]))
        next[field] = "Enter a valid 10-digit mobile number";
    });
    ["emailId", "primaryContactEmail"].forEach((field) => {
      if (values[field] && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values[field]))
        next[field] = "Enter a valid email address";
    });
    if (!values.heardAboutUs.length)
      next.heardAboutUs = "Select at least one referral source";
    if (values.heardAboutUs.includes("Other") && !values.referralOther.trim())
      next.referralOther = "Please specify other source";
    if (!values.declarationAccepted)
      next.declarationAccepted = "Please accept the declaration";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async () => {
    if (saving || !validate()) return;
    try {
      setSaving(true);
      setSaveError("");
      const payload = {
        ...patient,
        ...values,
        patientName: values.patientName.trim(),
        age: String(values.age),
        dateOfBirth: formatDate(values.dateOfBirth),
        registrationDate: formatDate(values.registrationDate),
        referralDate: formatDate(values.referralDate),
        insuranceValidUntil: formatDate(values.insuranceValidUntil),
        declarationDate: formatDate(values.declarationDate),
        mobileNo: values.patientMobile,
        emailId: (values.emailId || "").trim(),
      };
      const result = await onSave(payload);
      if (result?.success === false)
        throw new Error(result.message || "Unable to save patient.");
      onClose();
    } catch (error) {
      setSaveError(
        error?.message || "Unable to save patient. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const signatures = useMemo(() => SIGNATURE_FIELDS || [], []);
  return (
    <Dialog
      open={open}
      onClose={saving ? undefined : onClose}
      fullWidth
      maxWidth="xl"
    >
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: theme.palette.primary.main,
          fontWeight: 800,
        }}
      >
        {mode === "edit"
          ? "EDIT PATIENT REGISTRATION"
          : "VT CENTRE — PATIENT REGISTRATION"}
        <IconButton onClick={onClose} disabled={saving}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        {FORM_SECTIONS.map((section) => (
          <FormSection
            key={section.number}
            section={section}
            values={values}
            errors={errors}
            onChange={change}
            onReferralChange={changeReferral}
          />
        ))}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(12,minmax(0,1fr))" },
            gap: 0,
          }}
        >
          {signatures.map((field) => (
            <FormCell
              key={field.name}
              field={field}
              value={values[field.name]}
              error={errors[field.name]}
              onChange={(value) => change(field.name, value)}
            />
          ))}
        </Box>
        <FormControl
          error={Boolean(errors.declarationAccepted)}
          sx={{ mt: 1.5 }}
        >
          <FormControlLabel
            control={
              <Checkbox
                checked={Boolean(values.declarationAccepted)}
                onChange={(e) =>
                  change("declarationAccepted", e.target.checked)
                }
              />
            }
            label="I confirm that the information provided is accurate and complete."
          />
          {errors.declarationAccepted && (
            <FormHelperText>{errors.declarationAccepted}</FormHelperText>
          )}
        </FormControl>
        {saveError && (
          <Typography color="error" sx={{ mt: 1 }}>
            {saveError}
          </Typography>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} disabled={saving} color="inherit">
          Cancel
        </Button>
        <Button
          onClick={submit}
          variant="contained"
          disabled={saving}
          sx={{
            bgcolor: "primary.main",
            "&:hover": { bgcolor: "primary.dark" },
          }}
        >
          {saving
            ? "Saving..."
            : mode === "edit"
              ? "Update Patient"
              : "Create Patient"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
