import React from 'react';
import { usePagination, DOTS } from '../hooks/usePagination';
import 'tailwindcss/tailwind.css';

type PaginationProps = {
  totalItems: number;
  itemsPerPage: number;
  currentPage: number;
  onPageChange: (page: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({ totalItems, itemsPerPage, currentPage, onPageChange }) => {
  const paginationRange = usePagination({
    totalItems,
    itemsPerPage,
    currentPage
  });

  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  let lastPage = paginationRange[paginationRange.length - 1];
  return (
    <ul className="pagination-container">
      <li className={`pagination-item ${currentPage === 1 ? 'disabled' : ''}`} onClick={onPrevious} aria-label="Previous">
        <div className="arrow left" />
      </li>
      {paginationRange.map((pageNumber, index) => {
        if (pageNumber === DOTS) {
          return <li key={index} className="pagination-item dots">&#8230;</li>;
        }

        return (
          <li key={index} className={`pagination-item ${pageNumber === currentPage ? 'selected' : ''}`} onClick={() => onPageChange(pageNumber)} aria-current={pageNumber === currentPage ? 'page' : undefined}>
            {pageNumber}
          </li>
        );
      })}
      <li className={`pagination-item ${currentPage === lastPage ? 'disabled' : ''}`} onClick={onNext} aria-label="Next">
        <div className="arrow right" />
      </li>
    </ul>
  );
};

export default Pagination;