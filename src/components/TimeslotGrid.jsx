import React, { useState, useEffect, useRef } from "react";
import { Box, Card, Typography, Snackbar, Alert } from "@mui/material";
import { format, addMinutes, isBefore } from "date-fns";

const TimeslotGrid = ({ dateRange, selectedSlots, setSelectedSlots, maxSlots }) => {
  const [slots, setSlots] = useState([]);
  const [timeLabels, setTimeLabels] = useState([]);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "info" });
  const [isDragging, setIsDragging] = useState(false);
  const pendingSlotChangeRef = useRef(null); 

  useEffect(() => {
    const startDate = dateRange[0]?.startDate;
    const endDate = dateRange[0]?.endDate;
    if (!startDate || !endDate) return;

    let days = [];
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      days.push(new Date(d));
    }

    const generated = days.map((day) => {
      const slotsForDay = [];
      let start = new Date(day);
      start.setHours(8, 0, 0, 0);
      let end = new Date(day);
      end.setHours(22, 0, 0, 0);

      while (isBefore(start, end)) {
        const endSlot = addMinutes(start, 30);
        slotsForDay.push({
          date: format(day, "yyyy-MM-dd"),
          start: new Date(start),
          end: endSlot,
        });
        start = endSlot;
      }
      return { day, slots: slotsForDay };
    });

    if (generated.length > 0) {
      const firstDaySlots = generated[0].slots;
      const labels = firstDaySlots.map(
        (slot) => `${format(slot.start, "HH:mm")} - ${format(slot.end, "HH:mm")}`
      );
      setTimeLabels(labels);
    }

    setSlots(generated);
  }, [dateRange]);

  const toggleSlot = (slot, forceAdd = false) => {
    
    pendingSlotChangeRef.current = { slot, forceAdd };

    
    requestAnimationFrame(() => {
      if (!pendingSlotChangeRef.current) return;

      const { slot, forceAdd } = pendingSlotChangeRef.current;
      const key = `${slot.date}_${format(slot.start, "HH:mm")}`;
      const now = new Date();
      const isToday = slot.date === format(now, "yyyy-MM-dd");
      const isPast = isToday && isBefore(slot.start, now);

      if (isPast) {
        setSnackbar({
          open: true,
          message: "This slot has already passed.",
          severity: "error",
        });
        pendingSlotChangeRef.current = null;
        return;
      }

      
      const newSlots = (() => {
        const exists = selectedSlots.some((s) => s.key === key);

        
        if (exists && !forceAdd) {
          return selectedSlots.filter((s) => s.key !== key);
        }

        
        if (!exists && selectedSlots.length >= maxSlots) {
          setSnackbar({
            open: true,
            message: `You can select up to ${maxSlots} slots only.`,
            severity: "warning",
          });
          return selectedSlots; 
        }

        
        if (!exists) {
          return [...selectedSlots, { ...slot, key }];
        }

        return selectedSlots; 
      })();

      
      setSelectedSlots(newSlots);
      pendingSlotChangeRef.current = null; 
    });
  };

  const isSelected = (slot) => {
    const key = `${slot.date}_${format(slot.start, "HH:mm")}`;
    return selectedSlots.some((s) => s.key === key);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <Box sx={{ mt: 3, overflowX: "auto" }}>
      <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
        Selected: {selectedSlots.length}/{maxSlots}
      </Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: `150px repeat(${slots.length}, 1fr)`,
          gap: 2,
          minWidth: `${slots.length * 140 + 150}px`,
        }}
      >
        <Box />
        {slots.map(({ day }) => (
          <Typography
            key={day}
            variant="subtitle1"
            align="center"
            sx={{ fontWeight: "bold" }}
          >
            {format(day, "EEE dd MMM")}
          </Typography>
        ))}

        {timeLabels.map((label, rowIdx) => (
          <React.Fragment key={rowIdx}>
            <Typography
              variant="body2"
              align="right"
              sx={{ pr: 2, fontWeight: "bold" }}
            >
              {label}
            </Typography>

            {slots.map(({ day, slots: daySlots }) => {
              const slot = daySlots[rowIdx];
              const now = new Date();
              const isToday = slot.date === format(now, "yyyy-MM-dd");
              const isPast = isToday && isBefore(slot.start, now);

              return (
                <Card
                  key={`${day}_${rowIdx}`}
                  onMouseDown={() => {
                    setIsDragging(true);
                    toggleSlot(slot);
                  }}
                  onMouseEnter={() => {
                    if (isDragging) {
                      toggleSlot(slot, true);
                    }
                  }}
                  sx={{
                    p: 1,
                    height: 40,
                    cursor:
                      (selectedSlots.length >= maxSlots && !isSelected(slot)) || isPast
                        ? "not-allowed"
                        : "pointer",
                    bgcolor: isPast
                      ? "grey.300"
                      : isSelected(slot)
                      ? "primary.light"
                      : "grey.100",
                    color: isSelected(slot) ? "white" : "text.primary",
                    "&:hover": {
                      bgcolor: isPast
                        ? "grey.300"
                        : isSelected(slot)
                        ? "primary.main"
                        : "grey.200",
                    },
                  }}
                />
              );
            })}
          </React.Fragment>
        ))}
      </Box>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={snackbar.severity === "warning" ? null : 6000} 
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snackbar.severity}
          sx={{ width: "100%" }}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default TimeslotGrid;