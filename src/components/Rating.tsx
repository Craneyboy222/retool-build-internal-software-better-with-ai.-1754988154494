import React, { useState } from 'react';

interface RatingProps {
  max: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ max, onRate }) => {
  const [rating, setRating] = useState(0);

  const handleRate = (rate: number) => {
    setRating(rate);
    onRate(rate);
  };

  return (
    <div className="rating" aria-label="Rating">
      {[...Array(max)].map((_, index) => (
        <span
          key={index}
          onClick={() => handleRate(index + 1)}
          className={index < rating ? 'rated' : ''}
          role="button"
          aria-pressed={index < rating}
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default Rating;
