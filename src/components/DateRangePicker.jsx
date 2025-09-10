import { DateRange } from "react-date-range";
import { Box,Typography } from "@mui/material";
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';

const DateRangePicker = ({dateRange,setDateRange}) => {
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle1" sx={{ mb: 1 }}>Select Date Range:</Typography>
      <DateRange
        editableDateInputs={true}
        onChange={item => setDateRange([item.selection])}
        moveRangeOnFirstSelection={false}
        ranges={dateRange}
        minDate={new Date('2025-09-10')}
        sx={{ border: 1, borderColor: 'grey.300', borderRadius: 1 }}
      />
    </Box>
  )
}

export default DateRangePicker

