import { Button, Stack } from "@mui/material";

import { PATIENT_FILTER_CONFIG } from "../constants/AddPatientConstants";
import { getFilterComponents } from "../../../utils/filterMapper";

const PatientFilters = ({
  filterOptions = {},
  filters = {},
  onFilterChange,
  onReset,
}) => {
  const filterComponents = getFilterComponents({
    config: PATIENT_FILTER_CONFIG,
    filterOptions,
    filters,
    onFilterChange,
  });

  return (
    <Stack
      direction="row"
      spacing={2}
      useFlexGap
      flexWrap="wrap"
      alignItems="center"
    >
      {filterComponents.map((filter) => (
        <Stack key={filter.key} sx={{ width: "fit-content" }}>
          {filter.component}
        </Stack>
      ))}

      <Button
        variant="outlined"
        color="inherit"
        onClick={onReset}
      >
        Reset
      </Button>
    </Stack>
  );
};

export default PatientFilters;