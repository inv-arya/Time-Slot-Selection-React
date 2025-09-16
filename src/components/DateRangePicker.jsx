import { DateRange } from "react-date-range";
import { Box,Typography } from "@mui/material";
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';

const DateRangePicker = ({dateRange,setDateRange}) => {

  const handleChange = (item) => {
    const today = new Date();
    const newRange = item.selection;
    
    if (newRange.startDate < today) {
      newRange.startDate = today;
    }
    
    if (newRange.endDate < today) {
      newRange.endDate = today;
    }

    if (newRange.endDate) {
      newRange.endDate.setHours(23, 59, 59, 999);
    }

    setDateRange([newRange]);
  };
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle1" sx={{ mb: 1 }}>Select Date Range:</Typography>
      <DateRange
        editableDateInputs={true}
        onChange={handleChange}
        moveRangeOnFirstSelection={false}
        ranges={dateRange}
        minDate={new Date()}
        sx={{ border: 1, borderColor: 'grey.300', borderRadius: 1 }}
      />
    </Box>
  )
}

export default DateRangePicker

