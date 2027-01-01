const DEFAULT_VALUE = "-";

const formatCellValue = (value, format) => {
  // Handle null, undefined and empty strings
  if (
    value === null ||
    value === undefined ||
    (typeof value === "string" && !value.trim())
  ) {
    return DEFAULT_VALUE;
  }

  switch (format) {
    case "date": {
      const date = new Date(value);

      if (Number.isNaN(date.getTime())) {
        return DEFAULT_VALUE;
      }

      const day = String(date.getDate()).padStart(2, "0");
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const year = date.getFullYear();

      return `${day}-${month}-${year}`;
    }

    case "number": {
      const number = Number(value);

      return Number.isNaN(number) ? DEFAULT_VALUE : number;
    }

    case "text":
    default:
      return value;
  }
};

export const getMrtColumns = (columnConfig = []) => {
  return columnConfig.map((column) => ({
    accessorKey: column.accessorKey,
    header: column.header,

    size: column.size,
    minSize: column.minSize,

    Cell: ({ cell }) =>
      formatCellValue(cell.getValue(), column.format),
  }));
};