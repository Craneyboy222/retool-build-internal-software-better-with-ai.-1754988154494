import React, { useState } from 'react';
import TimePicker from 'rc-time-picker';
import 'rc-time-picker/assets/index.css';

const CustomTimePicker: React.FC = () => {
  const [time, setTime] = useState(null);

  const handleChange = (value: any) => {
    setTime(value);
  };

  return (
    <div className="time-picker-container">
      <TimePicker
        value={time}
        onChange={handleChange}
        showSecond={false}
        aria-label="Time Picker"
      />
    </div>
  );
};

export default CustomTimePicker;