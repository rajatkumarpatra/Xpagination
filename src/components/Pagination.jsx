import React from 'react';

const Pagination = ({ currentPage, totalPages, onPrevious, onNext }) => {
  return (
    <div className="pagination-bar">
      <button type="button" className="pagination-bar__btn" onClick={onPrevious}>
        Previous
      </button>
      <span className="pagination-bar__info">
        Page {currentPage} of {totalPages}
      </span>
      <button type="button" className="pagination-bar__btn" onClick={onNext}>
        Next
      </button>
    </div>
  );
};

export default Pagination;
