import { Autocomplete, TextField } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";

const DEFAULT_VALUE = "-";

const getOptions = (filter, filterOptions) => {
  const values = filterOptions?.[filter.optionsKey] ?? [];

  const options = values.map((value) => ({
    label: String(value),
    value,
  }));

  if (filter.all_options) {
    return [{ label: "All", value: null }, ...options];
  }

  return options;
};

const getAutocompleteValue = (options, value) => {
  return options.find((option) => option.value === value) ?? null;
};

const getFilterSx = (filter) => ({
  width: filter.size ?? 180,
  minWidth: filter.minSize ?? 150,
  maxWidth: filter.maxSize ?? "none",
});

export const getFilterComponents = ({
  config = [],
  filterOptions = {},
  filters = {},
  onFilterChange,
}) => {
  return config.map((filter) => {
    const value = filters[filter.accessorKey] ?? null;

    switch (filter.type) {
      case "autocomplete": {
        const options = getOptions(filter, filterOptions);

        return {
          key: filter.accessorKey,
          component: (
            <Autocomplete
              fullWidth
              options={options}
              value={getAutocompleteValue(options, value)}
              getOptionLabel={(option) => option.label}
              isOptionEqualToValue={(option, selected) =>
                option.value === selected.value
              }
              onChange={(_, selectedOption) =>
                onFilterChange(
                  filter.accessorKey,
                  selectedOption?.value ?? null
                )
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  label={filter.label}
                  size="small"
                />
              )}
              sx={getFilterSx(filter)}
            />
          ),
        };
      }

      case "date":
        return {
          key: filter.accessorKey,
          component: (
            <DatePicker
              label={filter.label}
              value={value}
              format={filter.format ?? "dd-MM-yyyy"}
              onChange={(newValue) =>
                onFilterChange(filter.accessorKey, newValue)
              }
              slotProps={{
                textField: {
                  size: "small",
                  fullWidth: true,
                },
              }}
              sx={getFilterSx(filter)}
            />
          ),
        };

      default:
        return null;
    }
  }).filter(Boolean);
};