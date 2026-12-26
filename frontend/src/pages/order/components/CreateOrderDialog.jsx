import React, { useEffect, useState } from "react";
import {
  Autocomplete,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  Divider,
  IconButton,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";

const PRESCRIPTION_FIELDS = [
  { key: "sphere", label: "Sphere (DS)" },
  { key: "cylinder", label: "Cylinder (DC)" },
  { key: "axis", label: "Axis (°)" },
  { key: "add", label: "Add (DS)" },
  { key: "prism", label: "Prism" },
  { key: "base", label: "Base" },
  { key: "vaWithRx", label: "VA with Rx" },
  { key: "lensType", label: "Lens Type" },
];

const LENS_TYPE_OPTIONS = [
  { value: "Spectacles", label: "Spectacles" },
  { value: "Contact Lens", label: "Contact Lens (CL)" },
];

const createEmptyEye = () =>
  Object.fromEntries(PRESCRIPTION_FIELDS.map(({ key }) => [key, ""]));

const getInitialForm = (initialData) => {
  const rightEye = initialData?.prescription?.rightEye || {};
  const leftEye = initialData?.prescription?.leftEye || {};

  let orderDate = new Date().toISOString().slice(0, 10);

  if (initialData?.orderDate) {
    const dateParts = String(initialData.orderDate).split("-");

    if (dateParts.length === 3 && dateParts[0].length === 2) {
      orderDate = `${dateParts[2]}-${dateParts[1]}-${dateParts[0]}`;
    } else {
      orderDate = String(initialData.orderDate).slice(0, 10);
    }
  }

  const price =
    initialData?.price == null
      ? ""
      : String(initialData.price).replace(/[₹,\s/-]/g, "");

  return {
    patientName: initialData?.patientName || "",
    orderDate,
    lensType: initialData?.lensType || "Spectacles",
    quantity: String(initialData?.quantity ?? "1"),
    price,
    prescription: {
      rightEye: { ...createEmptyEye(), ...rightEye },
      leftEye: { ...createEmptyEye(), ...leftEye },
    },
  };
};

const CreateOrderDialog = ({
  open,
  onClose,
  onCreate,
  onUpdate,
  patientOptions = [],
  initialData = null,
}) => {
  const isEdit = Boolean(initialData);

  const [form, setForm] = useState(() => getInitialForm(initialData));
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(getInitialForm(initialData));
      setErrors({});
      setSaving(false);
    }
  }, [open, initialData]);

  const handleChange = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
      submit: "",
    }));
  };

  const handlePrescriptionChange = (eye, field, value) => {
    setForm((previous) => ({
      ...previous,
      prescription: {
        ...previous.prescription,
        [eye]: {
          ...previous.prescription[eye],
          [field]: value,
        },
      },
    }));
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!form.patientName.trim()) {
      nextErrors.patientName = "Patient name is required.";
    }

    if (!form.orderDate) {
      nextErrors.orderDate = "Order date is required.";
    }

    if (!form.lensType) {
      nextErrors.lensType = "Select a lens type.";
    }

    if (
      !form.quantity ||
      !Number.isInteger(Number(form.quantity)) ||
      Number(form.quantity) <= 0
    ) {
      nextErrors.quantity = "Enter a valid quantity.";
    }

    if (
      form.price === "" ||
      !Number.isFinite(Number(form.price)) ||
      Number(form.price) < 0
    ) {
      nextErrors.price = "Enter a valid price.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (saving || !validateForm()) return;

    try {
      setSaving(true);

      const [year, month, day] = form.orderDate.split("-");

      const payload = {
        patientName: form.patientName.trim(),
        lensType: form.lensType,
        orderDate: `${day}-${month}-${year}`,
        quantity: String(form.quantity),
        price: `${Number(form.price).toLocaleString("en-IN")}/-`,
        prescription: {
          rightEye: { ...form.prescription.rightEye },
          leftEye: { ...form.prescription.leftEye },
        },
      };

      if (isEdit) {
        if (typeof onUpdate !== "function") {
          throw new Error("Update handler is not configured.");
        }

        await onUpdate(payload);
      } else {
        if (typeof onCreate !== "function") {
          throw new Error("Create handler is not configured.");
        }

        await onCreate(payload);
      }

      onClose();
    } catch (error) {
      setErrors((previous) => ({
        ...previous,
        submit:
          error?.message || `Unable to ${isEdit ? "update" : "create"} order.`,
      }));
    } finally {
      setSaving(false);
    }
  };

  const renderEyeFields = (eye, title) => (
    <Box sx={{ mb: 3 }}>
      <Typography fontWeight={700} color="primary.main" sx={{ mb: 1.5 }}>
        {title}
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            md: "repeat(4, minmax(0, 1fr))",
          },
          gap: 2,
        }}
      >
        {PRESCRIPTION_FIELDS.map((field) => (
          <TextField
            key={field.key}
            fullWidth
            size="small"
            select={field.key === "lensType"}
            label={field.label}
            value={form.prescription[eye][field.key] ?? ""}
            onChange={(event) =>
              handlePrescriptionChange(eye, field.key, event.target.value)
            }
          >
            {field.key === "lensType" &&
              LENS_TYPE_OPTIONS.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
          </TextField>
        ))}
      </Box>
    </Box>
  );

  return (
    <Dialog
      open={open}
      onClose={saving ? undefined : onClose}
      fullWidth
      maxWidth="lg"
      scroll="paper"
    >
      <DialogContent sx={{ pt: 1.5 }}>
        {/* Order Details Heading and Close Button */}
        <Box
          sx={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            py: 0.5,
            mb: 1,
          }}
        >
          <Typography
            sx={{
              fontWeight: 800,
              fontSize: 18,
              color: "primary.main",
              letterSpacing: 0.5,
              lineHeight: 1.4,
            }}
          >
            ORDER DETAILS
          </Typography>

          <IconButton
            onClick={onClose}
            disabled={saving}
            aria-label="Close order dialog"
            size="small"
            sx={{
              position: "absolute",
              right: 0,
              color: "text.secondary",
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ mb: 2 }} />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
            },
            gap: 2,
          }}
        >
          <Autocomplete
            freeSolo
            options={patientOptions}
            value={form.patientName}
            onChange={(_, value) => handleChange("patientName", value || "")}
            onInputChange={(_, value) => handleChange("patientName", value)}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Patient Name"
                required
                size="small"
                error={Boolean(errors.patientName)}
                helperText={errors.patientName}
              />
            )}
          />

          <TextField
            label="Order Date"
            type="date"
            size="small"
            required
            value={form.orderDate}
            onChange={(event) => handleChange("orderDate", event.target.value)}
            InputLabelProps={{ shrink: true }}
            error={Boolean(errors.orderDate)}
            helperText={errors.orderDate}
          />

          <TextField
            select
            label="Lens Type"
            size="small"
            required
            value={form.lensType}
            onChange={(event) => handleChange("lensType", event.target.value)}
          >
            {LENS_TYPE_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Quantity"
            type="number"
            size="small"
            required
            value={form.quantity}
            onChange={(event) => handleChange("quantity", event.target.value)}
            inputProps={{ min: 1, step: 1 }}
            error={Boolean(errors.quantity)}
            helperText={errors.quantity}
          />

          <TextField
            label="Price"
            type="number"
            size="small"
            required
            value={form.price}
            onChange={(event) => handleChange("price", event.target.value)}
            inputProps={{ min: 0, step: "0.01" }}
            error={Boolean(errors.price)}
            helperText={errors.price || "Enter amount in INR"}
          />
        </Box>

        <Divider sx={{ my: 3 }} />

        <Typography fontWeight={700} sx={{ mb: 2 }}>
          Spectacle / Contact Lens Prescription
        </Typography>

        {renderEyeFields("rightEye", "Right Eye (OD)")}

        <Divider sx={{ mb: 3 }} />

        {renderEyeFields("leftEye", "Left Eye (OS)")}

        {errors.submit && (
          <Typography color="error" variant="body2" sx={{ mt: 2 }}>
            {errors.submit}
          </Typography>
        )}
      </DialogContent>

      <Divider />

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} color="inherit" disabled={saving}>
          Cancel
        </Button>

        <Button variant="contained" onClick={handleSubmit} disabled={saving}>
          {saving
            ? isEdit
              ? "Updating..."
              : "Creating..."
            : isEdit
              ? "Update Order"
              : "Create Order"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreateOrderDialog;
