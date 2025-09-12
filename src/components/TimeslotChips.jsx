import React from "react";
import { Chip, Box } from "@mui/material";
import { format } from "date-fns";

const TimeslotChips = ({ selectedSlots, setSelectedSlots }) => {
  const handleDelete = (key) => {
    setSelectedSlots((prev) => prev.filter((slot) => slot.key !== key));
  };

  return (
    <Box sx={{ mt: 2, display: "flex", flexWrap: "wrap", gap: 1 }}>
      {selectedSlots.map((slot) => (
        <Chip
          key={slot.key}
          label={`${format(new Date(slot.date), "EEE dd MMM")} | ${format(
            slot.start,
            "HH:mm"
          )}-${format(slot.end, "HH:mm")}`}
          onDelete={() => handleDelete(slot.key)}
          color="primary"
          variant="outlined"
        />
      ))}
    </Box>
  );
};

export default TimeslotChips;
