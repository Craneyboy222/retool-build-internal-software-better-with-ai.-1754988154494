import React from 'react';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';

interface ReviewProps {
  rating: number; // Rating out of 5
}

const Review: React.FC<ReviewProps> = ({ rating }) => {
  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star) =>
        star <= rating ? (
          <AiFillStar key={star} className="text-yellow-500" aria-hidden="true" />
        ) : (
          <AiOutlineStar key={star} className="text-gray-400" aria-hidden="true" />
        )
      )}
    </div>
  );
};

export default Review;
