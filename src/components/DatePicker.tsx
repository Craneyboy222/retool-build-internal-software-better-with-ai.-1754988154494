import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const CustomDatePicker: React.FC = () => {
  const [startDate, setStartDate] = useState(new Date());

  return (
    <div className="date-picker-container">
      <DatePicker
        selected={startDate}
        onChange={(date: Date) => setStartDate(date)}
        aria-label="Date Picker"
      />
    </div>
  );
};

export default CustomDatePicker;