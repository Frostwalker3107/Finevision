import { Typography } from "@mui/material";

const SectionTitle = ({ children, sx = {} }) => {
  return (
    <Typography
      sx={{
        fontSize: 13,
        fontWeight: 800,
        color: "primary.main",
        mb: 1,
        ...sx,
      }}
    >
      {children}
    </Typography>
  );
};

export default SectionTitle;