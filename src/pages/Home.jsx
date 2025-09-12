import { useState, useEffect, useCallback } from 'react';
import TimeslotChips from '../components/TimeslotChips';
import TimeslotGrid from '../components/TimeslotGrid';
import DateRangePicker from '../components/DateRangePicker';
import { Box, TextField, Typography } from '@mui/material';

const Home = () => {
  const [userCount, setUserCount] = useState(1);
  const [dateRange, setDateRange] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: 'selection',
    },
  ]);
  const [selectedSlots, setSelectedSlotsState] = useState([]);
  const [maxSlots, setMaxSlots] = useState(10);

  
  const setSelectedSlots = useCallback((slots) => {
    setSelectedSlotsState(slots);
    
  }, []);

  useEffect(() => {
    setMaxSlots(userCount * 10);
    setSelectedSlots([]); 
  }, [userCount, setSelectedSlots]);

  const handleUserCountChange = (e) => {
    const count = Math.min(Math.max(1, parseInt(e.target.value) || 1), 40);
    setUserCount(count);
  };

  return (
    <Box sx={{ p: 3, maxWidth: '1200px', mx: 'auto', bgcolor: 'background.default' }}>
      <Typography variant="h4" fontWeight="bold" sx={{ mb: 3 }}>
        Timeslot Selector
      </Typography>

      <Box sx={{ mb: 2 }}>
        <Typography variant="subtitle1" sx={{ mb: 1 }}>
          Number of Users (1-40):
        </Typography>
        <TextField
          type="number"
          value={userCount}
          onChange={handleUserCountChange}
          inputProps={{ min: 1, max: 40 }}
          size="small"
          sx={{ width: '100px' }}
        />
        <Typography variant="caption" sx={{ mt: 1, display: 'block' }}>
          Maximum slots: {maxSlots}
        </Typography>
      </Box>

      <DateRangePicker dateRange={dateRange} setDateRange={setDateRange} />
      <TimeslotGrid
        dateRange={dateRange}
        selectedSlots={selectedSlots}
        setSelectedSlots={setSelectedSlots}
        maxSlots={maxSlots}
      />
      <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
        Selected: {selectedSlots.length}/{maxSlots}
      </Typography>
      <TimeslotChips selectedSlots={selectedSlots} setSelectedSlots={setSelectedSlots} />
    </Box>
  );
};

export default Home;