import * as React from "react";
import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import Typography from "@mui/material/Typography"; // ✅ Added this

// Marks for the slider
const marks = [
  { value: 0, label: "0°C" },
  { value: 20, label: "20°C" },
  { value: 37, label: "37°C" },
  { value: 100, label: "100°C" },
];

// Function to show value text
function valuetext(value) {
  return `${value}°C`;
}

export default function DiscreteSliderMarks() {
  return (
    <Box sx={{ width: "100%", textAlign: "center", my: 4 }}>
      <Typography variant="h6" gutterBottom>
        3. Slider
      </Typography>

      <Box sx={{ width: 300, margin: "0 auto" }}>
        <Slider
          aria-label="Custom marks"
          defaultValue={20}
          getAriaValueText={valuetext}
          step={10}
          valueLabelDisplay="auto"
          marks={marks}
        />
      </Box>
    </Box>
  );
}
