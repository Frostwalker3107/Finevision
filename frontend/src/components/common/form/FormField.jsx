
import { Box, MenuItem, TextField } from "@mui/material";

const FormField = ({
  field,
  value,
  onChange,
  error = false,
  helperText = "",
  ...textFieldProps
}) => {
  const isSelect = field.type === "select";
  const isNumber = field.type === "number";

  const handleChange = (event) => {
    let newValue = event.target.value;

    if (isNumber) {
      newValue =
        newValue === ""
          ? ""
          : newValue.replace(/[^0-9]/g, "");
    }

    onChange(field.name, newValue);
  };

  return (
    <Box
      sx={{
        width: field.width ? `${field.width}px` : "200px",
        maxWidth: "100%",
        minWidth: 0,
        flexShrink: 0,
      }}
    >
      <TextField
        {...textFieldProps}
        fullWidth
        size="small"
        variant="outlined"
        label={field.label}
        name={field.name}
        type={field.type === "email" ? "email" : "text"}
        value={value ?? ""}
        onChange={handleChange}
        required={Boolean(field.required)}
        error={Boolean(error)}
        helperText={helperText}
        select={isSelect}
        slotProps={{
          htmlInput: {
            ...(isNumber && {
              inputMode: "numeric",
            }),
            ...(field.maxLength && {
              maxLength: field.maxLength,
            }),
          },
        }}
        sx={{
          "& .MuiInputBase-root": {
            fontSize: 12,
          },
          "& .MuiInputLabel-root": {
            fontSize: 12,
          },
          "& .MuiFormHelperText-root": {
            fontSize: 10,
            mx: 0,
          },
          ...textFieldProps.sx,
        }}
      >
        {isSelect &&
          (field.options ?? []).map((option) => (
            <MenuItem
              key={option.value}
              value={option.value}
            >
              {option.label}
            </MenuItem>
          ))}
      </TextField>
    </Box>
  );
};

export default FormField;
