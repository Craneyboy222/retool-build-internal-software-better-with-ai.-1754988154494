import React from 'react';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
}

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal' }) => {
  return (
    <div
      className={
        orientation === 'horizontal'
          ? 'w-full h-px bg-gray-300'
          : 'h-full w-px bg-gray-300'
      }
      role="separator"
    />
  );
};

export default Divider;
